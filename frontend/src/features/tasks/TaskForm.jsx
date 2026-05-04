import { useState, useEffect } from 'react';
import api from '../../api';

export default function TaskForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { project_id: '', assigned_to: '', title: '', status: 'Pending' });
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const set = (k, v) => setForm({ ...form, [k]: v });

  useEffect(() => {
    api.get('/projects/').then((r) => setProjects(r.data));
    api.get('/employees/').then((r) => setEmployees(r.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, project_id: parseInt(form.project_id), assigned_to: parseInt(form.assigned_to) });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm text-text-muted mb-1">Title</label>
        <input className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.title} onChange={(e) => set('title', e.target.value)} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-text-muted mb-1">Project</label>
          <select className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.project_id} onChange={(e) => set('project_id', e.target.value)} required>
            <option value="">Select project</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Assigned To</label>
          <select className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.assigned_to} onChange={(e) => set('assigned_to', e.target.value)} required>
            <option value="">Select employee</option>
            {employees.map((emp) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm text-text-muted mb-1">Status</label>
        <select className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.status} onChange={(e) => set('status', e.target.value)}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-border text-text-muted hover:bg-surface-hover transition cursor-pointer">Cancel</button>
        <button type="submit"
          className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium transition cursor-pointer">Save</button>
      </div>
    </form>
  );
}
