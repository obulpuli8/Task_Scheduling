import { useTasks } from '../context/TaskContext';

const fmt = (iso) => {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export default function TaskCard({ task, onEdit }) {
  const { toggleComplete, deleteTask } = useTasks();

  return (
    <div className="task-card" onClick={() => onEdit(task)}>
      <div className="task-card-dot" style={{ background: task.color }} />
      <div className="task-card-body">
        <div className="task-card-title" style={{ textDecoration: task.completed ? 'line-through' : 'none', opacity: task.completed ? 0.5 : 1 }}>
          {task.title}
        </div>
        <div className="task-card-meta">
          {fmt(task.startTime)} – {fmt(task.endTime)}
          {task.category && task.category !== 'General' && ` · ${task.category}`}
          {task.repeat !== 'none' && ' · 🔁'}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }} onClick={(e) => e.stopPropagation()}>
        <button
          className={`task-check ${task.completed ? 'checked' : ''}`}
          onClick={() => toggleComplete(task._id)}
          title={task.completed ? 'Mark incomplete' : 'Mark done'}
        >
          {task.completed && '✓'}
        </button>
        <button className="btn btn-danger btn-sm btn-icon"
          onClick={() => deleteTask(task._id)} title="Delete">
          🗑
        </button>
      </div>
    </div>
  );
}
