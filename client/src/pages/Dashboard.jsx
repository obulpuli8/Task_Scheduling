import { useEffect, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import Navbar from '../components/Navbar';
import Timeline from '../components/Timeline';
import TaskDrawer from '../components/TaskDrawer';

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

const addDays = (date, n) => {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
};

const ALL_CAT = 'All';

export default function Dashboard() {
  const { tasks, selectedDate, fetchTasks, changeDate, loadingTasks } = useTasks();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [activeCategory, setActiveCategory] = useState(ALL_CAT);

  useEffect(() => { fetchTasks(); }, []);

  const isToday = new Date(selectedDate).toDateString() === new Date().toDateString();

  const categories = [ALL_CAT, ...Array.from(new Set(tasks.map((t) => t.category).filter(Boolean)))];
  const filteredTasks = activeCategory === ALL_CAT
    ? tasks
    : tasks.filter((t) => t.category === activeCategory);

  const completed = filteredTasks.filter((t) => t.completed).length;
  const pct = filteredTasks.length ? Math.round((completed / filteredTasks.length) * 100) : 0;

  const openAdd = () => { setEditTask(null); setDrawerOpen(true); };
  const openEdit = (task) => { setEditTask(task); setDrawerOpen(true); };
  const closeDrawer = () => { setDrawerOpen(false); setEditTask(null); };

  return (
    <div className="dashboard">
      <Navbar />

      <div className="dashboard-body">
        {/* Date navigation */}
        <div className="date-bar">
          <div className="date-nav">
            <button className="btn btn-ghost btn-icon" onClick={() => changeDate(addDays(selectedDate, -1))}>←</button>
            <div className="date-display">
              {fmtDate(selectedDate)}
              {isToday && <span className="date-today-badge" style={{ marginLeft: 10 }}>Today</span>}
            </div>
            <button className="btn btn-ghost btn-icon" onClick={() => changeDate(addDays(selectedDate, 1))}>→</button>
          </div>
          {!isToday && (
            <button className="btn btn-secondary btn-sm" onClick={() => changeDate(new Date())}>
              Go to Today
            </button>
          )}
        </div>

        {/* Progress bar */}
        {filteredTasks.length > 0 && (
          <div className="progress-bar-wrap">
            <span className="progress-label">Daily Progress</span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="progress-count">{completed}/{filteredTasks.length} tasks · {pct}%</span>
          </div>
        )}

        {/* Category chips */}
        {categories.length > 1 && (
          <div className="filter-chips">
            {categories.map((c) => (
              <button key={c} className={`chip ${activeCategory === c ? 'active' : ''}`}
                onClick={() => setActiveCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Timeline */}
        {loadingTasks ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
            <div className="spinner" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <div className="empty-title">No tasks scheduled</div>
            <div className="empty-sub">Click the + button to add your first task for today.</div>
          </div>
        ) : (
          <Timeline onEdit={openEdit} />
        )}
      </div>

      {/* FAB */}
      <button className="fab" onClick={openAdd} title="Add Task" id="add-task-btn">+</button>

      {/* Drawer */}
      {drawerOpen && <TaskDrawer task={editTask} onClose={closeDrawer} />}
    </div>
  );
}
