import { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';

const COLORS = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444','#ec4899','#f97316','#6366f1'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const toLocalISOTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const defaults = (selectedDate) => {
  const d = new Date(selectedDate);
  d.setHours(9, 0, 0, 0);
  const e = new Date(selectedDate);
  e.setHours(10, 0, 0, 0);
  return { title: '', description: '', startTime: toLocalISOTime(d), endTime: toLocalISOTime(e), color: '#7c3aed', category: 'General', repeat: 'none', repeatDays: [] };
};

export default function TaskDrawer({ task, onClose }) {
  const { createTask, updateTask, selectedDate } = useTasks();
  const isEdit = !!task?._id;

  const [form, setForm] = useState(defaults(selectedDate));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        startTime: toLocalISOTime(task.startTime),
        endTime: toLocalISOTime(task.endTime),
        color: task.color || '#7c3aed',
        category: task.category || 'General',
        repeat: task.repeat || 'none',
        repeatDays: task.repeatDays || [],
      });
    } else {
      setForm(defaults(selectedDate));
    }
  }, [task, selectedDate]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggleDay = (d) => setForm((f) => ({
    ...f,
    repeatDays: f.repeatDays.includes(d) ? f.repeatDays.filter((x) => x !== d) : [...f.repeatDays, d],
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim()) { setError('Title is required'); return; }
    if (new Date(form.startTime) >= new Date(form.endTime)) { setError('End time must be after start time'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        startTime: new Date(form.startTime).toISOString(),
        endTime: new Date(form.endTime).toISOString(),
      };
      if (isEdit) await updateTask(task._id, payload);
      else await createTask(payload);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-header">
          <h2 className="drawer-title">{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} title="Close">✕</button>
        </div>

        <div className="drawer-body">
          <form className="drawer-form" id="task-form" onSubmit={handleSubmit}>
            {error && <div className="auth-error">{error}</div>}

            <div className="input-group">
              <label>Title *</label>
              <input className="input" placeholder="What are you doing?" value={form.title} onChange={set('title')} required />
            </div>

            <div className="input-group">
              <label>Description</label>
              <textarea className="input" placeholder="Optional notes…" value={form.description} onChange={set('description')} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="input-group">
                <label>Start Time</label>
                <input className="input" type="datetime-local" value={form.startTime} onChange={set('startTime')} required />
              </div>
              <div className="input-group">
                <label>End Time</label>
                <input className="input" type="datetime-local" value={form.endTime} onChange={set('endTime')} required />
              </div>
            </div>

            <div className="input-group">
              <label>Category</label>
              <input className="input" placeholder="e.g. Work, Study, Health" value={form.category} onChange={set('category')} />
            </div>

            <div className="input-group">
              <label>Color</label>
              <div className="color-picker-row">
                {COLORS.map((c) => (
                  <div key={c} className={`color-swatch ${form.color === c ? 'selected' : ''}`}
                    style={{ background: c }} onClick={() => setForm((f) => ({ ...f, color: c }))} />
                ))}
              </div>
            </div>

            <div className="input-group">
              <label>Repeat</label>
              <select className="input" value={form.repeat} onChange={set('repeat')}>
                <option value="none">No repeat</option>
                <option value="daily">Every day</option>
                <option value="weekly">Every week (same day)</option>
                <option value="custom">Custom days</option>
              </select>
              {form.repeat === 'custom' && (
                <div className="repeat-days">
                  {DAYS.map((d, i) => (
                    <button key={d} type="button"
                      className={`day-btn ${form.repeatDays.includes(i) ? 'active' : ''}`}
                      onClick={() => toggleDay(i)}>
                      {d}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="drawer-footer">
          <button type="submit" form="task-form" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Task'}
          </button>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </>
  );
}
