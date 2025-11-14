import React from 'react';

const Card = ({ title, value, color }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
    <div className="text-sm text-slate-600">{title}</div>
    <div className={`mt-1 text-3xl font-semibold ${color}`}>{value}</div>
  </div>
);

const Analytics = ({ activities = [], events = [], projects = [], notifications = [] }) => {
  const counts = {
    activities: activities.length,
    events: events.length,
    projects: projects.length,
    notifications: notifications.length,
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white shadow-soft">
        <h1 className="text-2xl md:text-3xl font-bold">Analytics</h1>
        <p className="mt-2 text-white/90">Summary metrics across your workspace.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Activities" value={counts.activities} color="text-blue-600" />
        <Card title="Schedule Items" value={counts.events} color="text-green-600" />
        <Card title="Projects" value={counts.projects} color="text-purple-600" />
        <Card title="Notifications" value={counts.notifications} color="text-slate-900" />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Recent Notifications</h3>
        {notifications.length === 0 ? (
          <p className="text-gray-600">No notifications.</p>
        ) : (
          <ul className="space-y-2">
            {notifications.slice(0, 10).map(n => (
              <li key={n.id} className="p-3 bg-gray-50 rounded border">
                <div className="font-medium text-gray-900 text-sm">{n.message}</div>
                <div className="text-xs text-slate-600">{new Date(n.timestamp).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Analytics;