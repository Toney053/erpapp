import { useEffect, useState } from 'react';
import api from '../../api';
import Modal from '../../components/Modal';
import EmployeeForm from './EmployeeForm';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [modal, setModal] = useState({ open: false, data: null });

  const load = () => api.get('/employees/').then((r) => setEmployees(r.data));
  useEffect(() => { load(); }, []);

  const handleSave = async (data) => {
    if (modal.data) {
      await api.put(`/employees/${modal.data.id}`, data);
    } else {
      await api.post('/employees/', data);
    }
    setModal({ open: false, data: null });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this employee?')) return;
    await api.delete(`/employees/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Employees</h1>
        <button onClick={() => setModal({ open: true, data: null })}
          className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition cursor-pointer">
          + Add Employee
        </button>
      </div>

      <div className="bg-surface-alt border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-text-muted text-left">
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Salary</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e.id} className="border-b border-border/50 hover:bg-surface-hover transition">
                <td className="px-4 py-3">{e.id}</td>
                <td className="px-4 py-3 font-medium">{e.name}</td>
                <td className="px-4 py-3">{e.role}</td>
                <td className="px-4 py-3">${e.salary.toLocaleString()}</td>
                <td className="px-4 py-3 text-right flex gap-2 justify-end">
                  <button onClick={() => setModal({ open: true, data: e })}
                    className="px-3 py-1 rounded-md text-xs bg-primary/10 text-primary-light hover:bg-primary/20 transition cursor-pointer">Edit</button>
                  <button onClick={() => handleDelete(e.id)}
                    className="px-3 py-1 rounded-md text-xs bg-danger/10 text-danger hover:bg-danger/20 transition cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-text-muted">No employees yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modal.open} onClose={() => setModal({ open: false, data: null })}
        title={modal.data ? 'Edit Employee' : 'Add Employee'}>
        <EmployeeForm initial={modal.data} onSubmit={handleSave} onCancel={() => setModal({ open: false, data: null })} />
      </Modal>
    </div>
  );
}
