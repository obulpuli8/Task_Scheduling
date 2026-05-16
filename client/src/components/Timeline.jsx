import { useTasks } from '../context/TaskContext';

const HOUR_H = 60; // px per hour
const HOURS = Array.from({ length: 24 }, (_, i) => i);

const fmt = (iso) =>
  new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const positionTask = (task, selectedDate) => {
  const base = new Date(selectedDate);
  base.setHours(0, 0, 0, 0);

  let start = new Date(task.startTime);
  let end = new Date(task.endTime);

  if (task.repeat !== 'none') {
    start = new Date(base);
    start.setHours(new Date(task.startTime).getHours(), new Date(task.startTime).getMinutes(), 0, 0);
    end = new Date(base);
    end.setHours(new Date(task.endTime).getHours(), new Date(task.endTime).getMinutes(), 0, 0);
  }

  const startMin = (start - base) / 60000;
  const durationMin = (end - start) / 60000;

  return {
    top: (startMin / 60) * HOUR_H,
    height: Math.max((durationMin / 60) * HOUR_H, 28),
  };
};

export default function Timeline({ onEdit }) {
  const { tasks, selectedDate, toggleComplete, deleteTask } = useTasks();

  const nowTop = (() => {
    const now = new Date();
    const base = new Date(selectedDate);
    base.setHours(0, 0, 0, 0);
    const mins = (now - base) / 60000;
    return (mins / 60) * HOUR_H;
  })();

  const isToday =
    new Date(selectedDate).toDateString() === new Date().toDateString();

  return (
    <div className="timeline-wrap">
      {/* Hour labels */}
      <div className="timeline-hours">
        {HOURS.map((h) => (
          <div key={h} className="hour-label">
            {h === 0 ? '' : `${String(h).padStart(2, '0')}:00`}
          </div>
        ))}
      </div>

      {/* Grid + tasks */}
      <div className="timeline-grid" style={{ height: HOUR_H * 24 }}>
        {isToday && <div className="timeline-now" style={{ top: nowTop }} />}

        {tasks.map((task) => {
          const { top, height } = positionTask(task, selectedDate);
          const bg = task.color + '22';
          return (
            <div
              key={task._id}
              className={`timeline-task ${task.completed ? 'completed' : ''}`}
              style={{
                top, height,
                background: bg,
                borderLeftColor: task.color,
              }}
              onClick={() => onEdit(task)}
            >
              <div className="task-info">
                <div className="task-title-text">{task.title}</div>
                {height > 40 && (
                  <div className="task-time-text">{fmt(task.startTime)} – {fmt(task.endTime)}</div>
                )}
              </div>
              {height > 36 && (
                <div className="task-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    className={`task-check ${task.completed ? 'checked' : ''}`}
                    onClick={() => toggleComplete(task._id)}
                    title="Toggle done"
                  >
                    {task.completed && '✓'}
                  </button>
                  <button
                    className="btn btn-danger btn-sm btn-icon"
                    style={{ fontSize: 11, width: 24, height: 24 }}
                    onClick={() => deleteTask(task._id)}
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
