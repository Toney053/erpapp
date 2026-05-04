import { useEffect, useState } from 'react';
import api from '../../api';

export default function Dashboard() {
  const [stats, setStats] = useState({ employees: 0, projects: 0, tasks: 0, timelogs: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/employees/'),
      api.get('/projects/'),
      api.get('/tasks/'),
      api.get('/timelogs/'),
    ]).then(([e, p, t, tl]) => {
      setStats({
        employees: e.data.length,
        projects: p.data.length,
        tasks: t.data.length,
        timelogs: tl.data.length,
      });
    });
  }, []);

  const cards = [
    { label: 'Employees', value: stats.employees, icon: '👥', color: 'text-primary-light' },
    { label: 'Projects', value: stats.projects, icon: '📁', color: 'text-success' },
    { label: 'Tasks', value: stats.tasks, icon: '✅', color: 'text-warning' },
    { label: 'Timelogs', value: stats.timelogs, icon: '⏱️', color: 'text-danger' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <div key={c.label} className="bg-surface-alt border border-border rounded-xl p-6 hover:border-primary/40 transition">
            <div className="flex items-center justify-between mb-3">
              <span className="text-text-muted text-sm font-medium">{c.label}</span>
              <span className="text-2xl">{c.icon}</span>
            </div>
            <div className={`text-4xl font-bold ${c.color}`}>{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
