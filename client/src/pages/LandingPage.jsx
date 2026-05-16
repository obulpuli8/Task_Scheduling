import { Link } from 'react-router-dom';

const features = [
  { icon: '🗓️', title: 'Daily Timeline', desc: 'Visualize your entire day on a 24-hour timeline — know exactly where your time goes.' },
  { icon: '✅', title: 'Task Completion', desc: 'Mark tasks done as you go and watch your daily progress bar fill up.' },
  { icon: '🔁', title: 'Recurring Events', desc: 'Set tasks to repeat daily, weekly, or on custom days — once set, always there.' },
  { icon: '🎨', title: 'Color Coding', desc: 'Assign colors and categories to tasks for instant visual clarity.' },
];

export default function LandingPage() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="landing-logo">
          <div className="landing-logo-icon">⏱️</div>
          <span className="landing-logo-text">Time<span>Block</span></span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/auth" className="btn btn-ghost">Sign In</Link>
          <Link to="/auth" className="btn btn-primary">Get Started</Link>
        </div>
      </nav>

      <section className="landing-hero">
        <div className="landing-badge">
          <span className="landing-badge-dot" />
          Your personal scheduling companion
        </div>
        <h1 className="landing-h1">Plan Your Day.<br />Own Your Time.</h1>
        <p className="landing-sub">
          A beautiful, distraction-free timetable to schedule every hour of your day.
          Add tasks, set repeat events, track your progress — all in one elegant view.
        </p>
        <div className="landing-cta">
          <Link to="/auth" className="btn btn-primary btn-lg">Start Scheduling →</Link>
          <Link to="/auth" className="btn btn-secondary btn-lg">Sign In</Link>
        </div>
      </section>

      <section className="landing-features">
        {features.map((f) => (
          <div key={f.title} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
