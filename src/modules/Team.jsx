import React, { useState } from 'react';

const Team = ({ users, setUsers, addNotification }) => {
  const [form, setForm] = useState({ fullName: '', username: '', role: 'team_member', department: '' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.username) return;
    const exists = users.find(u => u.username === form.username);
    if (exists) return alert('Username already exists');
    const newUser = { id: Date.now().toString(), password: '', ...form };
    setUsers([newUser, ...users]);
    addNotification && addNotification('Team member added');
    setForm({ fullName: '', username: '', role: 'team_member', department: '' });
  };

  const remove = (id) => {
    setUsers(users.filter(u => u.id !== id));
    addNotification && addNotification('Team member removed');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Add Member</h3>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input className="px-3 py-2 border rounded" placeholder="Full Name" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} required />
          <input className="px-3 py-2 border rounded" placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
          <select className="px-3 py-2 border rounded" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="team_member">Team Member</option>
            <option value="admin">Admin</option>
            <option value="vendor">Vendor</option>
            <option value="client">Client</option>
          </select>
          <input className="px-3 py-2 border rounded" placeholder="Department" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
          <div className="md:col-span-4">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add Member</button>
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Team</h3>
        {users.length === 0 ? (
          <p className="text-gray-600">No team members yet.</p>
        ) : (
          <div className="space-y-3">
            {users.map(u => (
              <div key={u.id} className="p-4 bg-gray-50 rounded border flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">{u.fullName}</div>
                  <div className="text-sm text-slate-600">@{u.username} • {u.role.replace('_',' ')} {u.department && `• ${u.department}`}</div>
                </div>
                <button className="px-3 py-1 bg-red-600 text-white rounded" onClick={() => remove(u.id)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Team;