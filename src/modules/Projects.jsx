import React, { useState, useEffect } from 'react';
import * as db from '../../lib/db-service.js';

const Projects = ({ addNotification }) => {
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: '',
    client: '',
    status: 'pending',
    startDate: '',
    endDate: '',
  });

  // Load projects from database
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await db.getAllProjects();
      setProjects(data);
    } catch (error) {
      console.error('Failed to load projects:', error);
      addNotification && addNotification('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => setForm({ name: '', client: '', status: 'pending', startDate: '', endDate: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name) return;
    
    try {
      if (editingId) {
        await db.updateProject(editingId, form);
        setEditingId(null);
        addNotification && addNotification('Project updated');
      } else {
        await db.createProject({
          id: Date.now().toString(),
          ...form
        });
        addNotification && addNotification('Project created');
      }
      reset();
      await loadProjects();
    } catch (error) {
      console.error('Failed to save project:', error);
      addNotification && addNotification('Failed to save project');
    }
  };

  const edit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name || '', client: p.client || '', status: p.status || 'pending', startDate: p.startDate || '', endDate: p.endDate || '' });
  };
  
  const del = async (id) => {
    try {
      await db.deleteProject(id);
      addNotification && addNotification('Project deleted');
      if (editingId === id) { setEditingId(null); reset(); }
      await loadProjects();
    } catch (error) {
      console.error('Failed to delete project:', error);
      addNotification && addNotification('Failed to delete project');
    }
  };

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft text-center text-gray-600">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          Loading projects...
        </div>
      ) : (
        <>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-semibold mb-4">{editingId ? 'Edit Project' : 'Add Project'}</h3>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input className="px-3 py-2 border rounded" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="px-3 py-2 border rounded" placeholder="Client" value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} />
          <select className="px-3 py-2 border rounded" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="planning">Planning</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="on_hold">On Hold</option>
          </select>
          <input className="px-3 py-2 border rounded" type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
          <input className="px-3 py-2 border rounded" type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
          <div className="md:col-span-3 flex gap-3">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editingId ? 'Update' : 'Add'} Project</button>
            {editingId && <button type="button" className="px-4 py-2 text-red-600 border rounded" onClick={() => { setEditingId(null); reset(); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">Projects</h3>
        {projects.length === 0 ? (
          <p className="text-gray-600">No projects yet.</p>
        ) : (
          <div className="space-y-3">
            {projects.map(p => (
              <div key={p.id} className="p-4 bg-gray-50 rounded border flex items-start justify-between">
                <div>
                  <div className="font-medium text-gray-900">{p.name}</div>
                  <div className="text-sm text-gray-600">{p.client} {p.startDate && `• ${p.startDate}`} {p.endDate && `→ ${p.endDate}`}</div>
                  <div className="text-xs mt-1"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">{p.status}</span></div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-gray-600 border rounded" onClick={() => edit(p)}>Edit</button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded" onClick={() => del(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      </>
      )}
    </div>
  );
};

export default Projects;