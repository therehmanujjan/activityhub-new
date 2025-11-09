import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Plus, Trash2, Clock, MapPin } from 'lucide-react';
import * as db from '../../lib/db-service.js';

const CalendarModule = ({ currentUser, addNotification }) => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: '', date: '', time: '', location: '' });
  const [errors, setErrors] = useState({});
  const [filterStart, setFilterStart] = useState('');
  const [filterEnd, setFilterEnd] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterUser, setFilterUser] = useState('all');
  const [loading, setLoading] = useState(true);

  // Load events from database
  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await db.getAllEvents();
      setEvents(data);
    } catch (error) {
      console.error('Failed to load events:', error);
      addNotification?.('Failed to load events', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrors({ title: 'Title is required' });
      addNotification?.('Please enter a title', 'warning');
      return;
    }
    if (!form.date) {
      setErrors(prev => ({ ...prev, date: 'Date is required' }));
      addNotification?.('Please select a date', 'warning');
      return;
    }
    
    try {
      const datetime = form.time ? `${form.date}T${form.time}` : `${form.date}T00:00`;
      const newEvent = {
        id: Date.now().toString(),
        title: form.title.trim(),
        datetime,
        location: form.location.trim(),
        username: currentUser?.username || 'admin'
      };
      
      await db.createEvent(newEvent);
      addNotification?.(`Added "${newEvent.title}" for ${new Date(datetime).toLocaleString()}`, 'success');
      setForm({ title: '', date: '', time: '', location: '' });
      await loadEvents();
    } catch (error) {
      console.error('Failed to add event:', error);
      addNotification?.('Failed to add event', 'error');
    }
  };

  const handleDelete = async (id) => {
    const evt = events.find(e => e.id === id);
    try {
      await db.deleteEvent(id);
      addNotification?.(`Removed "${evt?.title || 'item'}"`, 'warning');
      await loadEvents();
    } catch (error) {
      console.error('Failed to delete event:', error);
      addNotification?.('Failed to delete event', 'error');
    }
  };

  const sorted = [...events].sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
  const inDateRange = (dt) => {
    if (!filterStart && !filterEnd) return true;
    const d = new Date(dt);
    const startOk = !filterStart || d >= new Date(filterStart);
    const endOk = !filterEnd || d <= new Date(`${filterEnd}T23:59:59`);
    return startOk && endOk;
  };
  const visible = sorted.filter(e => {
    const matchLocation = !filterLocation || (e.location || '').toLowerCase().includes(filterLocation.toLowerCase());
    const matchDate = inDateRange(e.datetime);
    const matchUser = filterUser === 'all' || (e.username || '') === filterUser;
    return matchLocation && matchDate && matchUser;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <CalendarIcon className="w-6 h-6 mr-2 text-blue-600" /> Schedule
          </h1>
          <p className="text-gray-600">Add simple time-bound items and view upcoming schedule.</p>
        </div>
      </header>

      {loading ? (
        <div className="bg-white border rounded-lg p-6 text-center text-gray-600">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          Loading events...
        </div>
      ) : (
        <>
      <form onSubmit={handleAdd} className="bg-white border rounded-lg p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            className="border rounded-lg p-2"
            placeholder="Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />
          {errors.title && <p className="text-red-600 text-xs">{errors.title}</p>}
          <input
            type="date"
            className="border rounded-lg p-2"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />
          {errors.date && <p className="text-red-600 text-xs">{errors.date}</p>}
          <div className="flex items-center border rounded-lg p-2">
            <Clock className="w-4 h-4 text-gray-500 mr-2" />
            <input
              type="time"
              className="w-full outline-none"
              value={form.time}
              onChange={e => setForm({ ...form, time: e.target.value })}
            />
          </div>
          <div className="flex items-center border rounded-lg p-2">
            <MapPin className="w-4 h-4 text-gray-500 mr-2" />
            <input
              className="w-full outline-none"
              placeholder="Location (optional)"
              value={form.location}
              onChange={e => setForm({ ...form, location: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition inline-flex items-center">
          <Plus className="w-4 h-4 mr-2" /> Add Item
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center mb-4">
        <input type="date" value={filterStart} onChange={e => setFilterStart(e.target.value)} className="p-2 bg-white border rounded-lg" placeholder="Start date" />
        <input type="date" value={filterEnd} onChange={e => setFilterEnd(e.target.value)} className="p-2 bg-white border rounded-lg" placeholder="End date" />
        <input value={filterLocation} onChange={e => setFilterLocation(e.target.value)} className="p-2 bg-white border rounded-lg" placeholder="Filter by location" />
        <select value={filterUser} onChange={e => setFilterUser(e.target.value)} className="p-2 bg-white border rounded-lg">
          <option value="all">All owners</option>
          <option value="client_mgr">Engineering Managers LLC</option>
          <option value="client_ws">Web Savvy’s</option>
        </select>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <ul>
          {visible.map(e => (
            <li key={e.id} className="border-t p-4 flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">{e.title}</div>
                <div className="text-sm text-gray-700">{new Date(e.datetime).toLocaleString()}</div>
                {e.location && <div className="text-xs text-gray-500">{e.location}</div>}
              </div>
              <button onClick={() => handleDelete(e.id)} className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700 inline-flex items-center">
                <Trash2 className="w-4 h-4 mr-1" /> Remove
              </button>
            </li>
          ))}
          {visible.length === 0 && (
            <li className="p-6 text-center text-gray-600">No scheduled items.</li>
          )}
        </ul>
      </div>
      </>
      )}
    </div>
  );
};

export default CalendarModule;