import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../api';

export default function Reports() {
  const [hr, setHr] = useState(null);
  const [project, setProject] = useState(null);
  const [tab, setTab] = useState('hr');
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const load = async () => {
    setLoading(true);
    try {
      const [hrRes, projRes] = await Promise.all([
        api.get('/reports/hr'),
        api.get('/reports/project'),
      ]);
      setHr(hrRes.data);
      setProject(projRes.data);
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch whenever the user navigates to this page
  useEffect(() => { load(); }, [location.key]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Reports</h1>
        <button onClick={load} disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark disabled:opacity-60 text-white rounded-lg font-medium transition cursor-pointer">
          <span className={loading ? 'animate-spin inline-block' : 'inline-block'}>🔄</span>
          {loading ? 'Updating…' : 'Update'}
        </button>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 bg-surface-alt border border-border rounded-lg p-1 w-fit mb-6">
        <button onClick={() => setTab('hr')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition cursor-pointer ${tab === 'hr' ? 'bg-primary text-white' : 'text-text-muted hover:text-text'}`}>
          HR Report
        </button>
        <button onClick={() => setTab('project')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition cursor-pointer ${tab === 'project' ? 'bg-primary text-white' : 'text-text-muted hover:text-text'}`}>
          Project Report
        </button>
      </div>

      {/* HR Report */}
      {tab === 'hr' && hr && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-surface-alt border border-border rounded-xl p-5">
              <div className="text-text-muted text-sm mb-1">Total Employees</div>
              <div className="text-3xl font-bold text-primary-light">{hr.employees.length}</div>
            </div>
            <div className="bg-surface-alt border border-border rounded-xl p-5">
              <div className="text-text-muted text-sm mb-1">Total Salary</div>
              <div className="text-3xl font-bold text-success">${hr.total_salary.toLocaleString()}</div>
            </div>
            <div className="bg-surface-alt border border-border rounded-xl p-5">
              <div className="text-text-muted text-sm mb-1">Total Hours Logged</div>
              <div className="text-3xl font-bold text-warning">
                {hr.employees.reduce((s, e) => s + e.total_hours, 0)}h
              </div>
            </div>
          </div>
          <div className="bg-surface-alt border border-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-text-muted text-left">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Salary</th>
                  <th className="px-4 py-3 font-medium">Hours</th>
                  <th className="px-4 py-3 font-medium">Tasks</th>
                  <th className="px-4 py-3 font-medium">Completed</th>
                </tr>
              </thead>
              <tbody>
                {hr.employees.map((e) => (
                  <tr key={e.employee_id} className="border-b border-border/50 hover:bg-surface-hover transition">
                    <td className="px-4 py-3 font-medium">{e.name}</td>
                    <td className="px-4 py-3">{e.role}</td>
                    <td className="px-4 py-3">${e.salary.toLocaleString()}</td>
                    <td className="px-4 py-3">{e.total_hours}h</td>
                    <td className="px-4 py-3">{e.task_count}</td>
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-success/15 text-success">{e.completed_tasks}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Project Report */}
      {tab === 'project' && project && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-surface-alt border border-border rounded-xl p-5">
              <div className="text-text-muted text-sm mb-1">Total Projects</div>
              <div className="text-3xl font-bold text-primary-light">{project.projects.length}</div>
            </div>
            <div className="bg-surface-alt border border-border rounded-xl p-5">
              <div className="text-text-muted text-sm mb-1">Total Hours</div>
              <div className="text-3xl font-bold text-warning">
                {project.projects.reduce((s, p) => s + p.total_hours, 0)}h
              </div>
            </div>
          </div>
          <div className="bg-surface-alt border border-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-text-muted text-left">
                  <th className="px-4 py-3 font-medium">Project</th>
                  <th className="px-4 py-3 font-medium">Start</th>
                  <th className="px-4 py-3 font-medium">End</th>
                  <th className="px-4 py-3 font-medium">Tasks</th>
                  <th className="px-4 py-3 font-medium">Completed</th>
                  <th className="px-4 py-3 font-medium">Progress</th>
                  <th className="px-4 py-3 font-medium">Hours</th>
                </tr>
              </thead>
              <tbody>
                {project.projects.map((p) => (
                  <tr key={p.project_id} className="border-b border-border/50 hover:bg-surface-hover transition">
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3">{p.start_date}</td>
                    <td className="px-4 py-3">{p.end_date}</td>
                    <td className="px-4 py-3">{p.task_count}</td>
                    <td className="px-4 py-3">{p.completed_tasks}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-surface rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${p.completion_pct}%` }} />
                        </div>
                        <span className="text-xs text-text-muted">{p.completion_pct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{p.total_hours}h</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
