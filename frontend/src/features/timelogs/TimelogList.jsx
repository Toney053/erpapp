import { useEffect, useState } from 'react';
import api from '../../api';
import Modal from '../../components/Modal';
import TimelogForm from './TimelogForm';

export default function TimelogList() {
  const [timelogs, setTimelogs] = useState([]);
  const [employees, setEmployees] = useState({});
  const [tasks, setTasks] = useState({});
  const [modal, setModal] = useState({ open: false, data: null });

  const load = async () => {
    const [tl, e, t] = await Promise.all([
      api.get('/timelogs/'), api.get('/employees/'), api.get('/tasks/')
    ]);
    setTimelogs(tl.data);
    setEmployees(Object.fromEntries(e.data.map((x) => [x.id, x.name])));
    setTasks(Object.fromEntries(t.data.map((x) => [x.id, x.title])));
  };
  useEffect(() => { load(); }, []);

  const handleSave = async (data) => {
    if (modal.data) {
      await api.put(`/timelogs/${modal.data.id}`, data);
    } else {
      await api.post('/timelogs/', data);
    }
    setModal({ open: false, data: null });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this timelog?')) return;
    await api.delete(`/timelogs/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Timelogs</h1>
        <button onClick={() => setModal({ open: true, data: null })}
          className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition cursor-pointer">
          + Log Time
        </button>
      </div>

      <div className="bg-surface-alt border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted text-left">
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Employee</th>
              <th className="px-4 py-3 font-medium">Task</th>
              <th className="px-4 py-3 font-medium">Hours</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {timelogs.map((tl) => (
              <tr key={tl.id} className="border-b border-border/50 hover:bg-surface-hover transition">
                <td className="px-4 py-3">{tl.id}</td>
                <td className="px-4 py-3">{employees[tl.employee_id] || tl.employee_id}</td>
                <td className="px-4 py-3">{tasks[tl.task_id] || tl.task_id}</td>
                <td className="px-4 py-3 font-medium">{tl.hours}h</td>
                <td className="px-4 py-3">{tl.date}</td>
                <td className="px-4 py-3 text-right flex gap-2 justify-end">
                  <button onClick={() => setModal({ open: true, data: tl })}
                    className="px-3 py-1 rounded-md text-xs bg-primary/10 text-primary-light hover:bg-primary/20 transition cursor-pointer">Edit</button>
                  <button onClick={() => handleDelete(tl.id)}
                    className="px-3 py-1 rounded-md text-xs bg-danger/10 text-danger hover:bg-danger/20 transition cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
            {timelogs.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-text-muted">No timelogs yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modal.open} onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Edit Timelog' : 'Log Time'}>
        <TimelogForm initial={modal.data} onSubmit={handleSave} onCancel={() => setModal({ open: false, data: null })} />
      </Modal>
    </div>
  );
}
