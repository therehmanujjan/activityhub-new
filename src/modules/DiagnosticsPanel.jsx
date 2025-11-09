import React from 'react';

const DiagnosticsPanel = ({
  show,
  onClose,
  onReset,
  onImportCsv,
  users = [],
  projects = [],
  activities = [],
  events = [],
  notifications = [],
  notes = [],
  currentUser,
}) => {
  if (!show) return null;

  const online = typeof navigator !== 'undefined' ? navigator.onLine : true;
  const storageActivities = typeof localStorage !== 'undefined' ? localStorage.getItem('ah_activities') : null;
  const storageEvents = typeof localStorage !== 'undefined' ? localStorage.getItem('ah_events') : null;
  const href = typeof window !== 'undefined' ? window.location.href : '';
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const port = typeof window !== 'undefined' ? (window.location.port || '') : '';

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4">
      <div className="absolute inset-0 bg-black bg-opacity-30" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-lg shadow-2xl overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between bg-gradient-to-r from-rose-600 to-rose-700 text-white">
          <h3 className="font-semibold">Diagnostics</h3>
          <div className="flex items-center gap-2">
            {typeof onReset === 'function' && (
              <button onClick={onReset} className="px-2 py-1 bg-white bg-opacity-20 rounded hover:bg-opacity-30">Reset Demo</button>
            )}
            {typeof onImportCsv === 'function' && (
              <label className="px-2 py-1 bg-white bg-opacity-20 rounded hover:bg-opacity-30 cursor-pointer">
                Import CSV
                <input
                  type="file"
                  accept=".csv,text/csv"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files && e.target.files[0];
                    if (file) onImportCsv(file);
                    e.target.value = '';
                  }}
                />
              </label>
            )}
            <button onClick={onClose} className="px-2 py-1 bg-white bg-opacity-20 rounded hover:bg-opacity-30">Close</button>
          </div>
        </div>
        <div className="p-4 space-y-4 text-sm">
          <div>
            <p className="font-medium text-gray-800">Environment</p>
            <p className="text-gray-600">Mode: {import.meta?.env?.DEV ? 'Development' : 'Production'}</p>
            <p className="text-gray-600">Online: {online ? 'Yes' : 'No'}</p>
            <p className="text-gray-600">Origin: {origin || 'n/a'}</p>
            <p className="text-gray-600">Port: {port || 'n/a'}</p>
            <p className="text-gray-600 break-all">URL: {href || 'n/a'}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-xs text-gray-500">Users</p>
              <p className="text-lg font-semibold">{users.length}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-xs text-gray-500">Projects</p>
              <p className="text-lg font-semibold">{projects.length}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-xs text-gray-500">Activities</p>
              <p className="text-lg font-semibold">{activities.length}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-xs text-gray-500">Events</p>
              <p className="text-lg font-semibold">{events.length}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-xs text-gray-500">Notifications</p>
              <p className="text-lg font-semibold">{notifications.length}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <p className="text-xs text-gray-500">Notes</p>
              <p className="text-lg font-semibold">{notes.length}</p>
            </div>
          </div>
          <div>
            <p className="font-medium text-gray-800">Local Storage</p>
            <p className="text-gray-600">ah_activities: {storageActivities ? 'Present' : 'Missing'}</p>
            <p className="text-gray-600">ah_events: {storageEvents ? 'Present' : 'Missing'}</p>
            <p className="text-gray-600">ah_seed_version: {typeof localStorage !== 'undefined' ? (localStorage.getItem('ah_seed_version') || 'none') : 'n/a'}</p>
          </div>
          <div>
            <p className="font-medium text-gray-800">Current User</p>
            {currentUser ? (
              <p className="text-gray-600">{currentUser.fullName} ({currentUser.username})</p>
            ) : (
              <p className="text-gray-600">No user logged in</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosticsPanel;