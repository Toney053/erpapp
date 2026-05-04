import { useState, useEffect } from 'react';
import api from '../../api';

export default function TimelogForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { employee_id: '', task_id: '', hours: '', date: '' });
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const set = (k, v) => setForm({ ...form, [k]: v });

  useEffect(() => {
    api.get('/employees/').then((r) => setEmployees(r.data));
    api.get('/tasks/').then((r) => setTasks(r.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, employee_id: parseInt(form.employee_id), task_id: parseInt(form.task_id), hours: parseFloat(form.hours) });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-text-muted mb-1">Employee</label>
          <select className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.employee_id} onChange={(e) => set('employee_id', e.target.value)} required>
            <option value="">Select employee</option>
            {employees.map((emp) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Task</label>
          <select className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.task_id} onChange={(e) => set('task_id', e.target.value)} required>
            <option value="">Select task</option>
            {tasks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-text-muted mb-1">Hours</label>
          <input type="number" step="0.25" min="0"
            className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.hours} onChange={(e) => set('hours', e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Date</label>
          <input type="date"
            className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.date} onChange={(e) => set('date', e.target.value)} required />
        </div>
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
