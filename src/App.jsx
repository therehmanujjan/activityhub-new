import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, BarChart3, LogOut, Menu, X, Plus, Clock, CheckCircle, Circle, Trash2, Edit2, Search, Download, Bell, Filter, TrendingUp, FileText, Moon, Sun, User, Lock } from 'lucide-react';
import Layout from './components/Layout/Layout.jsx';
import Dashboard from './modules/Dashboard.jsx';
import Activities from './modules/Activities.jsx';
import CalendarModule from './modules/Calendar.jsx';
import Projects from './modules/Projects.jsx';
import Boards from './modules/Boards.jsx';
import Team from './modules/Team.jsx';
import Notes from './modules/Notes.jsx';
import Analytics from './modules/Analytics.jsx';
import Admin from './modules/Admin.jsx';
import DiagnosticsPanel from './modules/DiagnosticsPanel.jsx';
import * as db from '../lib/db-service.js';

const App = () => {
  // Authentication State
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [showLoginForm, setShowLoginForm] = useState(true);
  
  // Data State - will be loaded from database
  const [activities, setActivities] = useState([]);
  const [events, setEvents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [boards, setBoards] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [notes, setNotes] = useState([]);
  
  // UI State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showDiagnostics, setShowDiagnostics] = useState(false);
  
  // Form States
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    password: '',
    fullName: '',
    role: 'team_member',
    department: ''
  });

  // Load initial data from database
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [usersData, activitiesData, eventsData, projectsData, boardsData, notesData] = await Promise.all([
        db.getAllUsers(),
        db.getAllActivities(),
        db.getAllEvents(),
        db.getAllProjects(),
        db.getAllBoards(),
        db.getAllNotes()
      ]);
      
      setUsers(usersData);
      setActivities(activitiesData);
      setEvents(eventsData);
      setProjects(projectsData);
      setBoards(boardsData);
      setNotes(notesData);
    } catch (error) {
      console.error('Failed to load initial data:', error);
    }
  };

  // Enable Diagnostics panel via URL flag for troubleshooting
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const shouldShow = (
        params.has('diagnostics') ||
        params.get('diag') === '1' ||
        params.has('debug') ||
        params.get('debug') === '1'
      );
      if (shouldShow) setShowDiagnostics(true);
    } catch {}
  }, []);

  // Keyboard shortcut: Ctrl/Cmd + D toggles Diagnostics panel
  useEffect(() => {
    const onKey = (e) => {
      try {
        const isToggle = (e.key && e.key.toLowerCase() === 'd') && (e.ctrlKey || e.metaKey);
        if (isToggle) {
          e.preventDefault();
          setShowDiagnostics((prev) => !prev);
        }
      } catch {}
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Notification helper
  const addNotification = async (message, type = 'info') => {
    const newNotification = {
      id: Date.now().toString(),
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false,
      userId: currentUser?.id || null
    };
    
    try {
      await db.createNotification(newNotification);
      setNotifications([newNotification, ...notifications]);
    } catch (error) {
      console.error('Failed to create notification:', error);
      // Fallback to local state only
      setNotifications([newNotification, ...notifications]);
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await db.markNotificationAsRead(id);
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const clearAllNotifications = async () => {
    try {
      await db.deleteAllNotifications(currentUser?.id);
      setNotifications([]);
    } catch (error) {
      console.error('Failed to clear notifications:', error);
    }
  };

  // Authentication Functions
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await db.getUserByUsername(loginForm.username);
      if (user && user.password === loginForm.password) {
        setCurrentUser(user);
        setLoginForm({ username: '', password: '' });
        addNotification(`Welcome back, ${user.full_name}!`, 'success');
      } else {
        alert('Invalid username or password');
      }
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please try again.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const existing = await db.getUserByUsername(registerForm.username);
      if (existing) {
        alert('Username already exists');
        return;
      }
      const newUser = {
        id: Date.now().toString(),
        username: registerForm.username,
        password: registerForm.password,
        full_name: registerForm.fullName,
        role: registerForm.role,
        department: registerForm.department
      };
      await db.createUser(newUser);
      setCurrentUser(newUser);
      await loadInitialData(); // Reload users
      setRegisterForm({ username: '', password: '', fullName: '', role: 'team_member', department: '' });
      addNotification(`Account created successfully!`, 'success');
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed. Please try again.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  // Search functionality
  const handleSearch = (query) => {
    // Implement search logic here
    console.log('Searching for:', query);
    // You could filter activities, projects, etc. based on the query
  };

  // Import CSV to Events (simple parser for spreadsheet export)
  const importCsvToEvents = async (file) => {
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const text = String(e.target?.result || '').trim();
          if (!text) { 
            addNotification('CSV file is empty', 'warning'); 
            return; 
          }
          
          const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
          if (lines.length < 2) { 
            addNotification('CSV has no data rows', 'warning'); 
            return; 
          }
          
          const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
          const idxDate = headers.findIndex(h => /date/.test(h));
          const idxTitle = headers.findIndex(h => /(purpose|title|activity|event|description)/.test(h));
          const idxPlace = headers.findIndex(h => /(place|location|venue|restaurant|cafe)/.test(h));
          const idxCity = headers.findIndex(h => /(city|region|country)/.test(h));
          
          const imported = [];
          for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(',');
            const rawDate = (idxDate >= 0 && cols[idxDate]) ? cols[idxDate].trim() : '';
            if (!rawDate) continue;
            
            const dt = new Date(rawDate);
            if (Number.isNaN(dt.getTime())) continue;
            
            const titlePart = (idxTitle >= 0 && cols[idxTitle]) ? cols[idxTitle].trim() : '';
            const placePart = (idxPlace >= 0 && cols[idxPlace]) ? cols[idxPlace].trim() : '';
            const cityPart = (idxCity >= 0 && cols[idxCity]) ? cols[idxCity].trim() : '';
            const title = [titlePart || 'Client meeting', placePart].filter(Boolean).join(' — ');
            
            const newEvent = {
              id: `evt_import_${Date.now()}_${i}`,
              title,
              datetime: dt.toISOString(),
              location: cityPart || placePart || '',
              username: currentUser?.username || 'admin'
            };
            
            // Save to database
            await db.createEvent(newEvent);
            imported.push(newEvent);
          }
          
          if (imported.length === 0) { 
            addNotification('No valid rows found to import', 'warning'); 
            return; 
          }
          
          // Reload events from database
          const updatedEvents = await db.getAllEvents();
          setEvents(updatedEvents);
          
          addNotification(`Imported ${imported.length} events from CSV`, 'success');
        } catch (err) {
          console.error('CSV parsing error:', err);
          addNotification('Failed to parse CSV', 'error');
        }
      };
      reader.readAsText(file);
    } catch (err) {
      console.error('CSV import error:', err);
      addNotification('Unable to read CSV file', 'error');
    }
  };


  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Auth Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="text-center py-8 px-8">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                ActivityHub Pro
              </h1>
              <p className="text-gray-500 text-sm">Complete Team Management Solution</p>
            </div>

            {/* Tab Switcher - Only show if on sign up */}
            {!showLoginForm && (
              <div className="flex bg-gray-50 mx-8 rounded-lg p-1 mb-6">
                <button
                  onClick={() => setShowLoginForm(true)}
                  className="flex-1 py-2 px-4 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setShowLoginForm(false)}
                  className="flex-1 py-2 px-4 bg-white text-sm font-medium text-gray-800 rounded-md shadow-sm"
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Form Content */}
            <div className="px-8 pb-8">
              {showLoginForm ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                  placeholder="admin@activityhub.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                    placeholder="••••••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Sign In
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowLoginForm(false)}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Don't have an account? Sign up
                </button>
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-400">
                  Demo: admin/admin123 or client_mgr/client123
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={registerForm.fullName}
                  onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="text"
                  value={registerForm.username}
                  onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                  placeholder="Create a password"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role
                  </label>
                  <select
                    value={registerForm.role}
                    onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                  >
                    <option value="team_member">Team Member</option>
                    <option value="vendor">Vendor</option>
                    <option value="client">Client</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department
                  </label>
                  <input
                    type="text"
                    value={registerForm.department}
                    onChange={(e) => setRegisterForm({ ...registerForm, department: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:outline-none transition-all duration-200"
                    placeholder="Department"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Create Account
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowLoginForm(true)}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Already have an account? Sign in
                </button>
              </div>
            </form>
          )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main App Layout
  return (
    <Layout
      currentUser={currentUser}
      onLogout={handleLogout}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      notifications={notifications}
      markNotificationRead={markNotificationRead}
      clearAllNotifications={clearAllNotifications}
      onSearch={handleSearch}
    >
      {activeTab === 'dashboard' && (
        <Dashboard
          activities={activities}
          events={events}
          projects={projects}
          boards={boards}
        />
      )}
      {activeTab === 'activities' && (
        <Activities
          activities={activities}
          setActivities={setActivities}
          currentUser={currentUser}
          addNotification={addNotification}
        />
      )}
      {activeTab === 'calendar' && (
        <CalendarModule
          events={events}
          setEvents={setEvents}
          addNotification={addNotification}
        />
      )}
      {activeTab === 'projects' && (
        <Projects
          projects={projects}
          setProjects={setProjects}
          addNotification={addNotification}
        />
      )}
      {activeTab === 'boards' && (
        <Boards
          boards={boards}
          setBoards={setBoards}
          addNotification={addNotification}
        />
      )}
      {activeTab === 'team' && (
        <Team
          users={users}
          setUsers={setUsers}
          addNotification={addNotification}
        />
      )}
      {activeTab === 'notes' && (
        <Notes
          notes={notes}
          setNotes={setNotes}
          addNotification={addNotification}
        />
      )}
      {activeTab === 'analytics' && (
        <Analytics
          activities={activities}
          events={events}
          projects={projects}
          notifications={notifications}
        />
      )}
      {activeTab === 'admin' && (
        <Admin
          users={users}
          setUsers={setUsers}
          addNotification={addNotification}
        />
      )}

      {/* Diagnostics Panel */}
      <DiagnosticsPanel
        show={showDiagnostics}
        onClose={() => setShowDiagnostics(false)}
        onReset={() => {
          try {
            localStorage.removeItem('ah_activities');
            localStorage.removeItem('ah_events');
            localStorage.removeItem('ah_seed_version');
          } catch {}
          // Reapply seed
          setActivities((prev) => prev); // noop to trigger rerender
          setEvents((prev) => prev);
          window.location.search = '?diagnostics=1&reset=1';
        }}
        onImportCsv={importCsvToEvents}
        users={users}
        projects={projects}
        activities={activities}
        events={events}
        notifications={notifications}
        notes={notes}
        currentUser={currentUser}
      />
    </Layout>
  );
};

export default App;
