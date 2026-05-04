import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/employees', label: 'Employees', icon: '👥' },
  { to: '/projects', label: 'Projects', icon: '📁' },
  { to: '/tasks', label: 'Tasks', icon: '✅' },
  { to: '/timelogs', label: 'Timelogs', icon: '⏱️' },
  { to: '/reports', label: 'Reports', icon: '📈' },
];

export default function Sidebar() {
  return (
    <aside className="w-56 bg-surface-alt border-r border-border min-h-screen flex flex-col py-6 px-3 gap-1">
      <div className="text-xl font-bold text-primary px-3 mb-6 tracking-tight">⚙️ SimpleERP</div>
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.to === '/'}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
            ${isActive ? 'bg-primary/15 text-primary-light' : 'text-text-muted hover:bg-surface-hover hover:text-text'}`
          }
        >
          <span className="text-lg">{l.icon}</span>
          {l.label}
        </NavLink>
      ))}
    </aside>
  );
}
