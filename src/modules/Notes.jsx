import React, { useState, useEffect } from 'react';
import * as db from '../../lib/db-service.js';

const Notes = ({ currentUser, addNotification }) => {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);

  // Load notes from database
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const data = await db.getAllNotes();
      setNotes(data);
    } catch (error) {
      console.error('Failed to load notes:', error);
      addNotification && addNotification('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => setForm({ title: '', content: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title) return;
    
    try {
      if (editingId) {
        await db.updateNote(editingId, form);
        setEditingId(null);
        addNotification && addNotification('Note updated');
      } else {
        await db.createNote({
          id: Date.now().toString(),
          ...form,
          username: currentUser?.username || 'admin'
        });
        addNotification && addNotification('Note created');
      }
      reset();
      await loadNotes();
    } catch (error) {
      console.error('Failed to save note:', error);
      addNotification && addNotification('Failed to save note');
    }
  };

  const edit = (note) => { 
    setEditingId(note.id); 
    setForm({ title: note.title || '', content: note.content || '' }); 
  };
  
  const del = async (id) => { 
    try {
      await db.deleteNote(id);
      addNotification && addNotification('Note deleted'); 
      if (editingId === id) { setEditingId(null); reset(); }
      await loadNotes();
    } catch (error) {
      console.error('Failed to delete note:', error);
      addNotification && addNotification('Failed to delete note');
    }
  };

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft text-center text-gray-600">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          Loading notes...
        </div>
      ) : (
        <>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-semibold mb-4">{editingId ? 'Edit Note' : 'Add Note'}</h3>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input className="px-3 py-2 border rounded" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <textarea className="px-3 py-2 border rounded md:col-span-2" rows={3} placeholder="Content" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
          <div className="md:col-span-3 flex gap-3">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editingId ? 'Update' : 'Add'} Note</button>
            {editingId && <button type="button" className="px-4 py-2 border text-red-600 rounded" onClick={() => { setEditingId(null); reset(); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg text-gray-900 font-semibold mb-4">Notes</h3>
        {notes.length === 0 ? (
          <p className="text-gray-600">No notes yet.</p>
        ) : (
          <div className="space-y-3">
            {notes.map(n => (
              <div key={n.id} className="p-4 bg-gray-50 rounded border">
                <div className="font-medium text-gray-900">{n.title}</div>
                {n.content && <div className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{n.content}</div>}
                <div className="mt-2 flex gap-2">
                  <button className="px-3 py-1 text-gray-600 border rounded" onClick={() => edit(n)}>Edit</button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded" onClick={() => del(n.id)}>Delete</button>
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

export default Notes;