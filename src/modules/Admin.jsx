import React, { useState } from 'react';
import { Users, ShieldCheck, Search, Edit2, CheckCircle } from 'lucide-react';

const Admin = ({ users, setUsers, addNotification }) => {
  const [query, setQuery] = useState('');

  const filteredUsers = users.filter(u => (
    u.fullName?.toLowerCase().includes(query.toLowerCase()) ||
    u.email?.toLowerCase().includes(query.toLowerCase())
  ));

  const toggleAdmin = (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const newRole = u.role === 'admin' ? 'member' : 'admin';
        addNotification(`${u.fullName} is now ${newRole}`, 'info');
        return { ...u, role: newRole };
      }
      return u;
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <ShieldCheck className="w-6 h-6 mr-2 text-blue-600" /> Admin User
          </h1>
          <p className="text-gray-600">Promote or demote users between admin and member roles.</p>
        </div>
      </header>

      <div className="flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 p-2 bg-white border rounded-lg">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search users by name or email"
            className="w-full outline-none"
          />
        </div>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-sm text-gray-600">Name</th>
              <th className="text-left p-3 text-sm text-gray-600">Email</th>
              <th className="text-left p-3 text-sm text-gray-600">Role</th>
              <th className="text-right p-3 text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(u => (
              <tr key={u.id} className="border-t">
                <td className="p-3">
                  <div className="font-medium text-gray-900">{u.fullName}</div>
                </td>
                <td className="p-3 text-gray-700">{u.email || '-'}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${u.role === 'admin' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => toggleAdmin(u.id)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    {u.role === 'admin' ? 'Demote to Member' : 'Promote to Admin'}
                  </button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-gray-600">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-3 text-sm text-gray-600 flex items-center gap-2">
        <CheckCircle className="w-4 h-4 text-green-600" /> Changes are instant and stored in current session state.
      </div>
    </div>
  );
};

export default Admin;