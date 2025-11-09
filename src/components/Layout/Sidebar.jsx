import React, { useState } from 'react';
import { 
  BarChart3, 
  MapPin, 
  Calendar, 
  CheckCircle, 
  Circle, 
  Users, 
  FileText, 
  TrendingUp, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Home,
  Briefcase,
  Target,
  Clock,
  Bell,
  Shield
} from 'lucide-react';

const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  mobileMenuOpen, 
  setMobileMenuOpen,
  currentUser,
  notifications = []
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const navigationItems = [
    { 
      id: 'dashboard', 
      icon: Home, 
      label: 'Dashboard',
      description: 'Overview and metrics',
      color: 'blue'
    },
    { 
      id: 'activities', 
      icon: MapPin, 
      label: 'Activity Log',
      description: 'Track business activities',
      color: 'green'
    },
    { 
      id: 'calendar', 
      icon: Calendar, 
      label: 'Schedule',
      description: 'Manage events and meetings',
      color: 'purple'
    },
    { 
      id: 'projects', 
      icon: Briefcase, 
      label: 'Projects',
      description: 'Project management',
      color: 'orange'
    },
    { 
      id: 'boards', 
      icon: Target, 
      label: 'Boards',
      description: 'Kanban workflows',
      color: 'indigo'
    },
    { 
      id: 'team', 
      icon: Users, 
      label: 'Team',
      description: 'Manage team members',
      color: 'teal'
    },
    { 
      id: 'notes', 
      icon: FileText, 
      label: 'Notes',
      description: 'Documentation and ideas',
      color: 'slate'
    },
    { 
      id: 'analytics', 
      icon: TrendingUp, 
      label: 'Analytics',
      description: 'Performance insights',
      color: 'rose'
    }
  ];

  // Add admin tab only for admin users
  if (currentUser?.role === 'admin') {
    navigationItems.push({
      id: 'admin',
      icon: Shield,
      label: 'Admin',
      description: 'System administration',
      color: 'red'
    });
  }

  const getColorClasses = (color, isActive) => {
    const colorMap = {
      blue: isActive 
        ? 'bg-blue-50 text-blue-700 border-blue-200' 
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700',
      green: isActive 
        ? 'bg-green-50 text-green-700 border-green-200' 
        : 'text-slate-600 hover:bg-green-50 hover:text-green-700',
      purple: isActive 
        ? 'bg-purple-50 text-purple-700 border-purple-200' 
        : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700',
      orange: isActive 
        ? 'bg-orange-50 text-orange-700 border-orange-200' 
        : 'text-slate-600 hover:bg-orange-50 hover:text-orange-700',
      indigo: isActive 
        ? 'bg-indigo-50 text-indigo-700 border-indigo-200' 
        : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700',
      teal: isActive 
        ? 'bg-teal-50 text-teal-700 border-teal-200' 
        : 'text-slate-600 hover:bg-teal-50 hover:text-teal-700',
      slate: isActive 
        ? 'bg-slate-50 text-slate-700 border-slate-200' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-700',
      rose: isActive 
        ? 'bg-rose-50 text-rose-700 border-rose-200' 
        : 'text-slate-600 hover:bg-rose-50 hover:text-rose-700',
      red: isActive 
        ? 'bg-red-50 text-red-700 border-red-200' 
        : 'text-slate-600 hover:bg-red-50 hover:text-red-700'
    };
    return colorMap[color] || colorMap.blue;
  };

  const getIconColorClasses = (color, isActive) => {
    const iconColorMap = {
      blue: isActive ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-500 group-hover:text-white',
      green: isActive ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-green-500 group-hover:text-white',
      purple: isActive ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-purple-500 group-hover:text-white',
      orange: isActive ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-orange-500 group-hover:text-white',
      indigo: isActive ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-500 group-hover:text-white',
      teal: isActive ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-teal-500 group-hover:text-white',
      slate: isActive ? 'bg-slate-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-500 group-hover:text-white',
      rose: isActive ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-rose-500 group-hover:text-white',
      red: isActive ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-red-500 group-hover:text-white'
    };
    return iconColorMap[color] || iconColorMap.blue;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 h-screen bg-white/90 backdrop-blur-lg border-r border-slate-200 z-50 
          transition-all duration-300 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${isCollapsed ? 'w-20' : 'w-64'}
        `}
      >
        {/* Header */}
        <div className="relative">
          <div className={`p-4 bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-sm ${isCollapsed ? 'px-3' : ''}`}>
            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-2 ${isCollapsed ? 'justify-center' : ''}`}>
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                {!isCollapsed && (
                  <div>
                    <h1 className="text-base font-bold">ActivityHub Pro</h1>
                    <p className="text-xs text-slate-300">Business Dashboard</p>
                  </div>
                )}
              </div>
              
              {/* Collapse Button - Desktop Only */}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="hidden md:flex w-6 h-6 bg-slate-700/50 hover:bg-slate-600 rounded-lg items-center justify-center transition-colors"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* User Info */}
            {!isCollapsed && (
              <div className="mt-4 p-3 bg-gradient-to-r from-slate-700/40 to-slate-600/40 rounded-xl border border-slate-600/30 backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center shadow">
                    <span className="text-xs font-bold text-white">
                      {currentUser?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{currentUser?.fullName}</p>
                    <p className="text-xs text-slate-300 capitalize truncate">
                      {currentUser?.role?.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            {!isCollapsed && (
              <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                <div className="bg-gradient-to-br from-slate-700/40 to-slate-600/40 rounded-xl p-2 backdrop-blur-sm border border-slate-600/20">
                  <p className="text-xs text-slate-300">Projects</p>
                  <p className="text-base font-bold text-white">12</p>
                </div>
                <div className="bg-gradient-to-br from-slate-700/40 to-slate-600/40 rounded-xl p-2 backdrop-blur-sm border border-slate-600/20">
                  <p className="text-xs text-slate-300">Tasks</p>
                  <p className="text-base font-bold text-white">28</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {navigationItems.map(({ id, icon: Icon, label, description, color }) => {
            const isActive = activeTab === id;
            
            return (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  setMobileMenuOpen(false);
                }}
                className={`
                  w-full group relative flex items-center rounded-xl transition-all duration-200
                  ${getColorClasses(color, isActive)}
                  ${isActive ? 'shadow-md border' : 'hover:shadow-sm'}
                  ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5'}
                `}
                title={isCollapsed ? label : ''}
              >
                {/* Icon */}
                <div className={`
                  rounded-lg flex items-center justify-center transition-all duration-200
                  ${isCollapsed ? 'w-7 h-7' : 'w-8 h-8 mr-2.5'}
                  ${getIconColorClasses(color, isActive)}
                `}>
                  <Icon className="w-4 h-4" />
                </div>

                {/* Text Content */}
                {!isCollapsed && (
                  <div className="flex-1 text-left">
                    <p className="font-medium text-sm">{label}</p>
                    <p className="text-xs opacity-70">{description}</p>
                  </div>
                )}

                {/* Active Indicator */}
                {isActive && !isCollapsed && (
                  <div className="w-1.5 h-1.5 bg-current rounded-full opacity-60"></div>
                )}

                {/* Notification Badge for specific items */}
                {id === 'dashboard' && unreadCount > 0 && (
                  <div className={`
                    absolute bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium
                    ${isCollapsed ? '-top-1 -right-1 w-5 h-5' : 'top-1.5 right-1.5 w-4 h-4'}
                  `}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className={`p-3 border-t border-slate-200 ${isCollapsed ? 'px-2' : ''} bg-white/70 backdrop-blur-xl`}>
          <button
            className={`
              w-full flex items-center text-slate-600 hover:text-slate-800 hover:bg-slate-100 
              rounded-xl transition-all duration-200 shadow-sm
              ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2.5'}
            `}
            title={isCollapsed ? 'Settings' : ''}
          >
            <div className={`
              bg-slate-100 rounded-lg flex items-center justify-center shadow-sm
              ${isCollapsed ? 'w-7 h-7' : 'w-8 h-8 mr-2.5'}
            `}>
              <Settings className="w-4 h-4 text-slate-500" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Settings</p>
                <p className="text-xs text-slate-500">Preferences & config</p>
              </div>
            )}
          </button>

          {!isCollapsed && (
            <div className="mt-2 text-center">
              <p className="text-xs text-slate-400">v2.1.0</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;