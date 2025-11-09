import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Edit2, Trash2, Clock, Search } from 'lucide-react';
import * as db from '../../lib/db-service.js';

const Activities = ({ currentUser, addNotification }) => {
  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState({ title: '', location: '', datetime: '' });
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');
  const [errors, setErrors] = useState({});
  const [filterStart, setFilterStart] = useState('');
  const [filterEnd, setFilterEnd] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterOrg, setFilterOrg] = useState('all');
  const [loading, setLoading] = useState(true);

  // Load activities from database
  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      setLoading(true);
      const data = await db.getAllActivities();
      setActivities(data);
    } catch (error) {
      console.error('Failed to load activities:', error);
      addNotification?.('Failed to load activities', 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => setForm({ title: '', location: '', datetime: '' });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrors({ title: 'Title is required' });
      addNotification?.('Please enter a title for the activity', 'warning');
      return;
    }
    
    try {
      const newActivity = {
        id: Date.now().toString(),
        title: form.title.trim(),
        location: form.location.trim(),
        datetime: form.datetime || new Date().toISOString(),
        created_by: currentUser?.fullName || 'You',
        username: currentUser?.username || 'admin'
      };
      
      await db.createActivity(newActivity);
      addNotification?.(`Added "${newActivity.title}"`, 'success');
      resetForm();
      await loadActivities();
    } catch (error) {
      console.error('Failed to add activity:', error);
      addNotification?.('Failed to add activity', 'error');
    }
  };

  const startEdit = (id) => {
    const act = activities.find(a => a.id === id);
    if (act) {
      setEditingId(id);
      setForm({ title: act.title, location: act.location || '', datetime: act.datetime || '' });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    if (!form.title.trim()) {
      setErrors({ title: 'Title is required' });
      return;
    }
    
    try {
      await db.updateActivity(editingId, {
        title: form.title,
        location: form.location,
        datetime: form.datetime
      });
      addNotification?.(`Updated "${form.title}"`, 'success');
      setEditingId(null);
      resetForm();
      await loadActivities();
    } catch (error) {
      console.error('Failed to update activity:', error);
      addNotification?.('Failed to update activity', 'error');
    }
  };

  const handleDelete = async (id) => {
    const act = activities.find(a => a.id === id);
    try {
      await db.deleteActivity(id);
      addNotification?.(`Removed "${act?.title || 'activity'}"`, 'warning');
      await loadActivities();
    } catch (error) {
      console.error('Failed to delete activity:', error);
      addNotification?.('Failed to delete activity', 'error');
    }
  };

  const inDateRange = (dt) => {
    if (!filterStart && !filterEnd) return true;
    const d = new Date(dt);
    const startOk = !filterStart || d >= new Date(filterStart);
    const endOk = !filterEnd || d <= new Date(`${filterEnd}T23:59:59`);
    return startOk && endOk;
  };

  const filtered = activities.filter(a => {
    const matchText = a.title.toLowerCase().includes(query.toLowerCase()) || (a.location || '').toLowerCase().includes(query.toLowerCase());
    const matchLocation = !filterLocation || (a.location || '').toLowerCase().includes(filterLocation.toLowerCase());
    const matchDate = inDateRange(a.datetime || new Date().toISOString());
    const created = (a.createdBy || '').toLowerCase();
    const matchOrg = filterOrg === 'all'
      || (filterOrg === 'emll' && created.includes('engineering managers llc'))
      || (filterOrg === 'ws' && created.includes('web savvy'));
    return matchText && matchLocation && matchDate && matchOrg;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activity Log</h1>
          <p className="text-gray-600">Capture places and moments with optional date and time.</p>
        </div>
      </header>

      {loading ? (
        <div className="ui-card p-6 text-center text-gray-600">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          Loading activities...
        </div>
      ) : (
        <>
      <form onSubmit={editingId ? handleSave : handleAdd} className="ui-card p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            className="p-3 bg-white rounded-xl shadow-sm border border-slate-200"
            placeholder="Title (e.g., Morning Run)"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />
          {errors.title && <p className="text-red-600 text-xs">{errors.title}</p>}
          <div className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-slate-200">
            <MapPin className="w-4 h-4 text-gray-500 mr-2" />
            <input
              className="w-full outline-none"
              placeholder="Location (optional)"
              value={form.location}
              onChange={e => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-slate-200">
            <Clock className="w-4 h-4 text-gray-500 mr-2" />
            <input
              type="datetime-local"
              className="w-full outline-none"
              value={form.datetime}
              onChange={e => setForm({ ...form, datetime: e.target.value })}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition inline-flex items-center shadow-soft">
            {editingId ? (<><Edit2 className="w-4 h-4 mr-2" /> Save</>) : (<><Plus className="w-4 h-4 mr-2" /> Add Activity</>)}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); resetForm(); }} className="px-4 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 transition">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
        <div className="flex items-center gap-2 p-3 bg-white border rounded-xl shadow-sm">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search title/location"
            className="w-full outline-none"
          />
        </div>
        <input
          type="date"
          value={filterStart}
          onChange={e => setFilterStart(e.target.value)}
          className="p-3 bg-white border rounded-xl shadow-sm"
          placeholder="Start date"
        />
        <input
          type="date"
          value={filterEnd}
          onChange={e => setFilterEnd(e.target.value)}
          className="p-3 bg-white border rounded-xl shadow-sm"
          placeholder="End date"
        />
        <input
          value={filterLocation}
          onChange={e => setFilterLocation(e.target.value)}
          className="p-3 bg-white border rounded-xl shadow-sm"
          placeholder="Filter by location"
        />
        <select value={filterOrg} onChange={e => setFilterOrg(e.target.value)} className="p-3 bg-white border rounded-xl shadow-sm">
          <option value="all">All orgs</option>
          <option value="emll">Engineering Managers LLC</option>
          <option value="ws">Web Savvy’s</option>
        </select>
      </div>

      <div className="ui-card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-sm text-gray-600">Title</th>
              <th className="text-left p-3 text-sm text-gray-600">Location</th>
              <th className="text-left p-3 text-sm text-gray-600">Date/Time</th>
              <th className="text-right p-3 text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id} className="border-t">
                <td className="p-3">
                  <div className="font-medium text-gray-900">{a.title}</div>
                  <div className="text-xs text-gray-500">By {a.createdBy}</div>
                </td>
                <td className="p-3 text-gray-700">{a.location || '-'}</td>
                <td className="p-3 text-gray-700">{a.datetime ? new Date(a.datetime).toLocaleString() : '-'}</td>
                <td className="p-3 text-right">
                  <button onClick={() => startEdit(a.id)} className="px-2 py-1 mr-2 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 inline-flex items-center">
                    <Edit2 className="w-4 h-4 mr-1" /> Edit
                  </button>
                  <button onClick={() => handleDelete(a.id)} className="px-2 py-1 bg-red-600 text-white rounded-xl hover:bg-red-700 inline-flex items-center">
                    <Trash2 className="w-4 h-4 mr-1" /> Delete
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-gray-600">No activities yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </>
      )}
    </div>
  );
};

export default Activities;