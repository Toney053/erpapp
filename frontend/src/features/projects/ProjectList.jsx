import { useEffect, useState } from 'react';
import api from '../../api';
import Modal from '../../components/Modal';
import ProjectForm from './ProjectForm';

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [modal, setModal] = useState({ open: false, data: null });

  const load = () => api.get('/projects/').then((r) => setProjects(r.data));
  useEffect(() => { load(); }, []);

  const handleSave = async (data) => {
    try {
      if (modal.data) {
        await api.put(`/projects/${modal.data.id}`, data);
      } else {
        await api.post('/projects/', data);
      }
      setModal({ open: false, data: null });
      load();
    } catch (err) {
      alert(err.response?.data?.detail || 'Validation error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    await api.delete(`/projects/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <button onClick={() => setModal({ open: true, data: null })}
          className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition cursor-pointer">
          + Add Project
        </button>
      </div>

      <div className="bg-surface-alt border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted text-left">
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Start Date</th>
              <th className="px-4 py-3 font-medium">End Date</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-b border-border/50 hover:bg-surface-hover transition">
                <td className="px-4 py-3">{p.id}</td>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3">{p.start_date}</td>
                <td className="px-4 py-3">{p.end_date}</td>
                <td className="px-4 py-3 text-right flex gap-2 justify-end">
                  <button onClick={() => setModal({ open: true, data: p })}
                    className="px-3 py-1 rounded-md text-xs bg-primary/10 text-primary-light hover:bg-primary/20 transition cursor-pointer">Edit</button>
                  <button onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 rounded-md text-xs bg-danger/10 text-danger hover:bg-danger/20 transition cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-text-muted">No projects yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modal.open} onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Edit Project' : 'Add Project'}>
        <ProjectForm initial={modal.data} onSubmit={handleSave} onCancel={() => setModal({ open: false, data: null })} />
      </Modal>
    </div>
  );
}
