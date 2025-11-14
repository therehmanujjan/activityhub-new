import React, { useState, useEffect } from 'react';
import * as db from '../../lib/db-service.js';

const Boards = ({ addNotification }) => {
  const [boards, setBoards] = useState([]);
  const [boardIndex, setBoardIndex] = useState(0);
  const [form, setForm] = useState({ title: '', description: '', assignee: '', columnId: '' });
  const [loading, setLoading] = useState(true);

  // Load boards from database
  useEffect(() => {
    loadBoards();
  }, []);

  const loadBoards = async () => {
    try {
      setLoading(true);
      const data = await db.getAllBoards();
      setBoards(data);
      // Set the first column ID as default when boards are loaded
      if (data.length > 0 && data[0].columns.length > 0) {
        setForm(prev => ({ ...prev, columnId: data[0].columns[0].id }));
      }
    } catch (error) {
      console.error('Failed to load boards:', error);
      addNotification && addNotification('Failed to load boards');
    } finally {
      setLoading(false);
    }
  };

  const board = boards[boardIndex];
  const updateBoards = (next) => setBoards([...next]);

  // Update columnId when board changes
  useEffect(() => {
    if (board && board.columns.length > 0) {
      setForm(prev => ({ ...prev, columnId: board.columns[0].id }));
    }
  }, [boardIndex, board]);

  const addCard = async (e) => {
    e.preventDefault();
    if (!board) return;
    if (!form.title) return;
    
    try {
      const newCard = { 
        id: Date.now().toString(), 
        title: form.title, 
        description: form.description, 
        assignee: form.assignee, 
        priority: 'medium' 
      };
      
      await db.addCardToBoard(board.id, form.columnId, newCard);
      addNotification && addNotification('Card added');
      setForm({ title: '', description: '', assignee: '', columnId: board.columns[0].id });
      await loadBoards();
    } catch (error) {
      console.error('Failed to add card:', error);
      addNotification && addNotification('Failed to add card');
    }
  };

  const deleteCard = async (columnId, cardId) => {
    if (!board) return;
    
    try {
      await db.deleteCard(cardId);
      addNotification && addNotification('Card deleted');
      await loadBoards();
    } catch (error) {
      console.error('Failed to delete card:', error);
      addNotification && addNotification('Failed to delete card');
    }
  };

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft text-center text-gray-600">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          Loading boards...
        </div>
      ) : (
        <>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Add Card</h3>
        {!board ? (
          <p className="text-slate-600">No boards available.</p>
        ) : (
          <form onSubmit={addCard} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input className="px-3 py-2 border rounded" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <input className="px-3 py-2 border rounded" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input className="px-3 py-2 border rounded" placeholder="Assignee" value={form.assignee} onChange={(e) => setForm({ ...form, assignee: e.target.value })} />
            <select className="px-3 py-2 border rounded" value={form.columnId} onChange={(e) => setForm({ ...form, columnId: e.target.value })}>
              {board.columns.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <div className="md:col-span-4">
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Add Card</button>
            </div>
          </form>
        )}
      </div>

      {board && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">{board.name}</h3>
            <select className="px-3 py-2 border rounded" value={boardIndex} onChange={(e) => setBoardIndex(Number(e.target.value))}>
              {boards.map((b, idx) => (
                <option key={b.id || idx} value={idx}>{b.name || `Board ${idx + 1}`}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {board.columns.map((col) => (
              <div key={col.id} className="bg-gray-50 rounded border p-4">
                <div
                  className={`font-medium mb-3 text-bold ${
                    col.name === 'To Do' ? 'text-red-600' :
                    col.name === 'In Progress' ? 'text-yellow-600' :
                    col.name === 'Done' ? 'text-green-600' :
                    'text-gray-900'
                  }`}
                >
                  {col.name}
                </div>
                <div className="space-y-3">
                  {col.cards.length === 0 ? (
                    <p className="text-gray-600">No cards.</p>
                  ) : (
                    col.cards.map((card) => (
                      <div key={card.id} className="p-3 bg-white rounded border">
                        <div className="font-medium text-gray-900">{card.title}</div>
                        {card.description && <div className="text-sm text-gray-600">{card.description}</div>}
                        <div className="text-xs text-slate-500 mt-1">{card.assignee}</div>
                        <div className="mt-2 flex gap-2">
                          <button className="px-3 py-1 border rounded text-red-400" onClick={() => deleteCard(col.id, card.id)}>Delete</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
};

export default Boards;