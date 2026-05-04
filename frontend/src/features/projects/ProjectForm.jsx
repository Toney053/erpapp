import { useState } from 'react';

export default function ProjectForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { name: '', start_date: '', end_date: '' });
  const set = (k, v) => setForm({ ...form, [k]: v });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm text-text-muted mb-1">Project Name</label>
        <input className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.name} onChange={(e) => set('name', e.target.value)} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-text-muted mb-1">Start Date</label>
          <input type="date" className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.start_date} onChange={(e) => set('start_date', e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">End Date</label>
          <input type="date" className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={form.end_date} onChange={(e) => set('end_date', e.target.value)} required />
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
