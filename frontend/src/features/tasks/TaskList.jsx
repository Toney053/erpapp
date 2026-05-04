import { useEffect, useState } from 'react';
import api from '../../api';
import Modal from '../../components/Modal';
import TaskForm from './TaskForm';

const statusColors = {
  'Pending': 'bg-warning/15 text-warning',
  'In Progress': 'bg-primary/15 text-primary-light',
  'Completed': 'bg-success/15 text-success',
};

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState({});
  const [projects, setProjects] = useState({});
  const [modal, setModal] = useState({ open: false, data: null });

  const load = async () => {
    const [t, e, p] = await Promise.all([
      api.get('/tasks/'), api.get('/employees/'), api.get('/projects/')
    ]);
    setTasks(t.data);
    setEmployees(Object.fromEntries(e.data.map((x) => [x.id, x.name])));
    setProjects(Object.fromEntries(p.data.map((x) => [x.id, x.name])));
  };
  useEffect(() => { load(); }, []);

  const handleSave = async (data) => {
    if (modal.data) {
      await api.put(`/tasks/${modal.data.id}`, data);
    } else {
      await api.post('/tasks/', data);
    }
    setModal({ open: false, data: null });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    await api.delete(`/tasks/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <button onClick={() => setModal({ open: true, data: null })}
          className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition cursor-pointer">
          + Add Task
        </button>
      </div>

      <div className="bg-surface-alt border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted text-left">
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Project</th>
              <th className="px-4 py-3 font-medium">Assigned To</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id} className="border-b border-border/50 hover:bg-surface-hover transition">
                <td className="px-4 py-3">{t.id}</td>
                <td className="px-4 py-3 font-medium">{t.title}</td>
                <td className="px-4 py-3">{projects[t.project_id] || t.project_id}</td>
                <td className="px-4 py-3">{employees[t.assigned_to] || t.assigned_to}</td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[t.status] || ''}`}>{t.status}</span>
                </td>
                <td className="px-4 py-3 text-right flex gap-2 justify-end">
                  <button onClick={() => setModal({ open: true, data: t })}
                    className="px-3 py-1 rounded-md text-xs bg-primary/10 text-primary-light hover:bg-primary/20 transition cursor-pointer">Edit</button>
                  <button onClick={() => handleDelete(t.id)}
                    className="px-3 py-1 rounded-md text-xs bg-danger/10 text-danger hover:bg-danger/20 transition cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-muted">No tasks yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modal.open} onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Edit Task' : 'Add Task'}>
        <TaskForm initial={modal.data} onSubmit={handleSave} onCancel={() => setModal({ open: false, data: null })} />
      </Modal>
    </div>
  );
}
