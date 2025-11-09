import React from 'react';
import { TrendingUp, Calendar, Users, Briefcase, Activity, ArrowUpRight, Clock, CheckCircle, AlertCircle, Plus } from 'lucide-react';

const StatCard = ({ label, value, hint, icon: Icon, trend, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 text-blue-600',
    green: 'bg-gradient-to-br from-green-50 to-green-100 border-green-200 text-green-600',
    purple: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 text-purple-600',
    orange: 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 text-orange-600'
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-200/40 p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses[color]} shadow-sm`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className="flex items-center text-green-600 text-xs font-medium bg-green-50 px-2 py-1 rounded-lg">
            <TrendingUp className="w-3 h-3 mr-1" />
            {trend}
          </div>
        )}
      </div>
      <div className="text-xs text-slate-600 mb-1">{label}</div>
      <div className="text-2xl font-bold text-slate-900 mb-1">{value}</div>
      {hint && <div className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-md inline-block">{hint}</div>}
    </div>
  );
};

const QuickActions = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
    {[
      { label: 'Add Activity', icon: Activity, color: 'bg-blue-600 hover:bg-blue-700' },
      { label: 'New Project', icon: Briefcase, color: 'bg-purple-600 hover:bg-purple-700' },
      { label: 'Create Board', icon: CheckCircle, color: 'bg-indigo-600 hover:bg-indigo-700' },
      { label: 'Schedule Event', icon: Calendar, color: 'bg-teal-600 hover:bg-teal-700' },
    ].map((btn) => (
      <button
        key={btn.label}
        className={`group flex items-center justify-center space-x-2 px-3 py-2.5 rounded-lg text-white ${btn.color} transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105`}
      >
        <btn.icon className="w-4 h-4" />
        <span className="font-medium text-sm">{btn.label}</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>
    ))}
  </div>
);

const RecentActivityCard = ({ activities }) => (
  <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200/40 p-5 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-bold text-slate-900">Recent Activities</h3>
      <button className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-all duration-200 shadow-sm">
        View All <ArrowUpRight className="w-3 h-3 ml-1" />
      </button>
    </div>
    
    {activities.length === 0 ? (
      <div className="text-center py-6">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Activity className="w-6 h-6 text-blue-500" />
        </div>
        <p className="text-slate-600 text-sm">No recent activities</p>
        <p className="text-slate-400 text-xs mt-1">Start tracking your business activities</p>
      </div>
    ) : (
      <div className="space-y-3">
        {activities.slice(0, 5).map(activity => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl hover:from-blue-50 hover:to-blue-100 transition-all duration-200 border border-slate-100 shadow-sm hover:shadow-md">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mt-2 flex-shrink-0 shadow-sm"></div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900 truncate text-sm">{activity.title}</p>
              <div className="flex items-center mt-1.5 space-x-2 text-xs text-slate-500 bg-white px-2 py-1 rounded-md inline-flex">
                <Clock className="w-3 h-3" />
                <span>{new Date(activity.datetime).toLocaleDateString()}</span>
                {activity.location && (
                  <>
                    <span>•</span>
                    <span>{activity.location}</span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1.5 bg-slate-100 px-2 py-0.5 rounded-md inline-block">By {activity.createdBy}</p>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

const UpcomingEventsCard = ({ events }) => (
  <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200/40 p-5 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-bold text-slate-900">Upcoming Events</h3>
      <button className="text-purple-600 hover:text-purple-700 text-xs font-medium flex items-center bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg transition-all duration-200 shadow-sm">
        View Calendar <ArrowUpRight className="w-3 h-3 ml-1" />
      </button>
    </div>
    
    {events.length === 0 ? (
      <div className="text-center py-6">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Calendar className="w-6 h-6 text-purple-500" />
        </div>
        <p className="text-slate-600 text-sm">No upcoming events</p>
        <p className="text-slate-400 text-xs mt-1">Schedule your next meeting</p>
      </div>
    ) : (
      <div className="space-y-3">
        {events.slice(0, 3).map(event => (
          <div key={event.id} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100 hover:from-purple-100 hover:to-blue-100 transition-all duration-200 shadow-sm hover:shadow-md">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center shadow-sm">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900 truncate text-sm">{event.title}</p>
              <div className="flex items-center mt-1.5 space-x-2 text-xs text-slate-500 bg-white px-2 py-1 rounded-md inline-flex">
                <Clock className="w-3 h-3" />
                <span>{new Date(event.datetime).toLocaleString()}</span>
              </div>
              {event.location && (
                <p className="text-xs text-slate-400 mt-1.5 bg-slate-100 px-2 py-0.5 rounded-md inline-block">{event.location}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

const ProjectsOverviewCard = ({ projects }) => (
  <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200/40 p-5 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-base font-bold text-slate-900">Projects Overview</h3>
      <button className="text-orange-600 hover:text-orange-700 text-xs font-medium flex items-center bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-all duration-200 shadow-sm">
        Manage <ArrowUpRight className="w-3 h-3 ml-1" />
      </button>
    </div>
    
    {projects.length === 0 ? (
      <div className="text-center py-6">
        <div className="w-12 h-12 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Briefcase className="w-6 h-6 text-orange-500" />
        </div>
        <p className="text-slate-600 text-sm">No projects yet</p>
        <p className="text-slate-400 text-xs mt-1">Create your first project</p>
      </div>
    ) : (
      <div className="space-y-3">
        {projects.slice(0, 4).map(project => {
          const statusColors = {
            'completed': 'bg-gradient-to-r from-green-100 to-green-200 text-green-700 border-green-200',
            'in_progress': 'bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 border-blue-200',
            'planning': 'bg-gradient-to-r from-orange-100 to-orange-200 text-orange-700 border-orange-200',
            'on_hold': 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border-slate-200'
          };
          
          return (
            <div key={project.id} className="p-3 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl hover:from-orange-50 hover:to-orange-100 transition-all duration-200 border border-slate-100 shadow-sm hover:shadow-md">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-slate-900 text-sm">{project.name}</h4>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-lg border shadow-sm ${statusColors[project.status] || statusColors.planning}`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-600 mb-2 bg-white px-2 py-0.5 rounded-md inline-block">{project.client}</p>
              {project.startDate && project.endDate && (
                <div className="flex items-center text-xs text-slate-500 bg-white px-2 py-1 rounded-md inline-flex">
                  <Clock className="w-3 h-3 mr-1" />
                  {project.startDate} → {project.endDate}
                </div>
              )}
            </div>
          );
        })}
      </div>
    )}
  </div>
);

const Dashboard = ({ activities = [], events = [], projects = [], boards = [] }) => {
  const statValues = {
    activities: activities.length,
    schedule: events.length,
    projects: projects.length,
    boards: boards.length,
  };

  return (
    <div className="space-y-5">
      {/* Welcome Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-6 md:p-8 text-white overflow-hidden shadow-lg">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Good morning! 👋</h1>
              <p className="text-blue-100 text-sm lg:text-base">Here's what's happening with your projects today.</p>
              <div className="mt-3 lg:mt-4 flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0 text-xs">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span>All systems operational</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-2" />
                  <span>Last updated: {new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="w-20 h-20 xl:w-24 xl:h-24 bg-white/10 rounded-full flex items-center justify-center">
                <Activity className="w-10 h-10 xl:w-12 xl:h-12 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Total Activities" 
          value={String(statValues.activities)} 
          hint="Tracked this month"
          icon={Activity}
          trend="+12%"
          color="blue"
        />
        <StatCard 
          label="Scheduled Events" 
          value={String(statValues.schedule)} 
          hint="Upcoming meetings"
          icon={Calendar}
          trend="+8%"
          color="purple"
        />
        <StatCard 
          label="Active Projects" 
          value={String(statValues.projects)} 
          hint="In progress"
          icon={Briefcase}
          trend="+5%"
          color="orange"
        />
        <StatCard 
          label="Team Boards" 
          value={String(statValues.boards)} 
          hint="Workflow boards"
          icon={CheckCircle}
          trend="+3%"
          color="green"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          {/* Quick Actions */}
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200/40 p-5 shadow-lg">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
            <QuickActions />
          </div>

          {/* Recent Activities */}
          <RecentActivityCard activities={activities} />
        </div>

        <div className="space-y-5">
          {/* Upcoming Events */}
          <UpcomingEventsCard events={events} />
          
          {/* Projects Overview */}
          <ProjectsOverviewCard projects={projects} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;