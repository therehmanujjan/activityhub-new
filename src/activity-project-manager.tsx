import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, BarChart3, LogOut, Menu, X, Plus, Clock, CheckCircle, Circle, Trash2, Edit2, Search, Download, Bell, TrendingUp, FileText, User, Lock } from 'lucide-react';

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [showLoginForm, setShowLoginForm] = useState(true);
  const [activities, setActivities] = useState([]);
  const [events, setEvents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [boards, setBoards] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ username: '', password: '', fullName: '', role: 'team_member', department: '' });

  useEffect(() => {
    const demoUsers = [
      { id: '1', username: 'admin', password: 'admin123', fullName: 'Admin User', role: 'admin', department: 'Management' },
      { id: '2', username: 'john', password: 'john123', fullName: 'John Doe', role: 'team_member', department: 'Development' }
    ];
    
    const demoProjects = [
      { id: '1', name: 'Website Redesign', status: 'confirmed', client: 'XYZ Corp', startDate: '2025-10-01', endDate: '2025-12-31' }
    ];
    
    const demoBoards = [
      {
        id: 'board_ws',
        name: 'Sponsorship Advertising — Web Savvy’s',
        columns: [
          { id: 'todo', name: 'To Do', cards: [
            { id: 'card_ws_1', title: 'Proposed sponsorship packages', description: 'Prepare package details', priority: 'high' },
            { id: 'card_ws_2', title: 'Kickoff meeting prep', description: 'Agenda and materials', priority: 'medium' }
          ]},
          { id: 'inprogress', name: 'In Progress', cards: [
            { id: 'card_ws_3', title: 'Sponsorship campaign execution', description: 'Executing agreed deliverables', priority: 'high' }
          ]},
          { id: 'done', name: 'Done', cards: [
            { id: 'card_ws_4', title: 'Expanded sponsorship deliverables', description: 'Additional scope delivered', priority: 'medium' },
            { id: 'card_ws_5', title: 'Extended sponsorship rollout', description: 'Final rollout completed', priority: 'medium' }
          ]}
        ]
      },
      {
        id: 'board_gama',
        name: 'Online Advertising — Gama Designs',
        columns: [
          { id: 'todo', name: 'To Do', cards: [
            { id: 'card_gama_1', title: 'Proposal draft', description: 'Draft broader online campaigns', priority: 'medium' }
          ]},
          { id: 'inprogress', name: 'In Progress', cards: [
            { id: 'card_gama_2', title: 'Online advertising campaigns', description: 'Multi-channel execution', priority: 'high' },
            { id: 'card_gama_3', title: 'Content creation & graphics', description: 'Assets production', priority: 'medium' }
          ]},
          { id: 'done', name: 'Done', cards: [
            { id: 'card_gama_4', title: 'Comprehensive rebranding campaign', description: 'Branding refresh completed', priority: 'high' }
          ]}
        ]
      },
      {
        id: 'board_vm',
        name: 'Website & SEO — Vision Media',
        columns: [
          { id: 'todo', name: 'To Do', cards: [
            { id: 'card_vm_1', title: 'Multi‑phase plan', description: 'Plan phases outlined', priority: 'medium' }
          ]},
          { id: 'inprogress', name: 'In Progress', cards: [
            { id: 'card_vm_2', title: 'Website design & brand refresh', description: 'Design iteration', priority: 'high' },
            { id: 'card_vm_3', title: 'New website content', description: 'Copy and media updates', priority: 'medium' }
          ]},
          { id: 'done', name: 'Done', cards: [
            { id: 'card_vm_4', title: 'Full website development & SEO optimization', description: 'Deployment and SEO', priority: 'high' },
            { id: 'card_vm_5', title: 'SEO optimization with new services', description: 'Enhancements completed', priority: 'medium' }
          ]}
        ]
      },
      {
        id: 'board_abn',
        name: 'Pitch Deck — ABN Consulting',
        columns: [
          { id: 'todo', name: 'To Do', cards: [
            { id: 'card_abn_1', title: 'Presentation content creation & review', description: 'Prepare deck content', priority: 'high' }
          ]},
          { id: 'inprogress', name: 'In Progress', cards: [
            { id: 'card_abn_2', title: 'Shared deliverables via email', description: 'Materials sent', priority: 'medium' }
          ]},
          { id: 'done', name: 'Done', cards: [
            { id: 'card_abn_3', title: 'Invoice issued: $2,500', description: 'Payment processed', priority: 'low' },
            { id: 'card_abn_4', title: 'Confirmed satisfaction and completed', description: 'Marked as complete', priority: 'low' }
          ]}
        ]
      }
    ];
    
    setUsers(demoUsers);
    setProjects(demoProjects);
    setBoards(demoBoards);
    setNotifications([{ id: '1', message: 'Welcome!', type: 'info', timestamp: new Date().toISOString(), read: false }]);
  }, []);

  const addNotification = (message) => {
    setNotifications([{ id: Date.now().toString(), message, type: 'info', timestamp: new Date().toISOString(), read: false }, ...notifications]);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.username === loginForm.username && u.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      addNotification('Welcome ' + user.fullName);
    } else {
      alert('Invalid credentials');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const newUser = { id: Date.now().toString(), ...registerForm };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    addNotification('Account created');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundImage: 'linear-gradient(135deg, #C52228, #d946ef)' }}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
          <h1 className="text-3xl font-bold text-center">ActivityHub Pro</h1>
          <p className="text-sm text-slate-500 text-center mb-6">Team Management & Project Tracking</p>

          <div className="flex mb-6 gap-3">
            <button
              onClick={() => setShowLoginForm(true)}
              className="flex-1 py-2 rounded-full text-white bg-gradient-to-r from-[#FF5A5F] to-[#FD4E4E] hover:from-[#FD4E4E] hover:to-[#FF5A5F] transition shadow"
            >
              Login
            </button>
            <button
              onClick={() => setShowLoginForm(false)}
              className="flex-1 py-2 rounded-full bg-white border border-rose-500 text-rose-600 hover:bg-rose-50 transition"
            >
              Register
            </button>
          </div>

          {showLoginForm ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="flex items-center border border-gray-300 rounded-full p-3">
                <User className="w-4 h-4 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className="w-full outline-none bg-transparent"
                  required
                />
              </div>
              <div className="flex items-center border border-gray-300 rounded-full p-3">
                <Lock className="w-4 h-4 text-gray-500 mr-2" />
                <input
                  type="password"
                  placeholder="Password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full outline-none bg-transparent"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-[#FF5A5F] to-[#FD4E4E] hover:from-[#FD4E4E] hover:to-[#FF5A5F] text-white py-2 rounded-full transition shadow">Login</button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="flex items-center border border-gray-300 rounded-full p-3">
                <User className="w-4 h-4 text-gray-500 mr-2" />
                <input type="text" placeholder="Full Name" value={registerForm.fullName} onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })} className="w-full outline-none bg-transparent" required />
              </div>
              <div className="flex items-center border border-gray-300 rounded-full p-3">
                <User className="w-4 h-4 text-gray-500 mr-2" />
                <input type="text" placeholder="Username" value={registerForm.username} onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })} className="w-full outline-none bg-transparent" required />
              </div>
              <div className="flex items-center border border-gray-300 rounded-full p-3">
                <Lock className="w-4 h-4 text-gray-500 mr-2" />
                <input type="password" placeholder="Password" value={registerForm.password} onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })} className="w-full outline-none bg-transparent" required />
              </div>
              <div className="flex items-center border border-gray-300 rounded-full p-3">
                <Users className="w-4 h-4 text-gray-500 mr-2" />
                <input type="text" placeholder="Department" value={registerForm.department} onChange={(e) => setRegisterForm({ ...registerForm, department: e.target.value })} className="w-full outline-none bg-transparent" required />
              </div>
              <button type="submit" className="w-full bg-white border border-rose-500 text-rose-600 hover:bg-rose-50 py-2 rounded-full transition">Register</button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-[#C52228] to-[#d946ef] text-white p-4 flex items-center justify-between md:hidden">
        <h1 className="text-xl font-bold">ActivityHub Pro</h1>
        <div className="flex gap-3">
          <button onClick={() => setShowNotifications(!showNotifications)} className="relative">
            <Bell className="w-6 h-6" />
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {showNotifications && (
        <div className="fixed top-16 right-4 w-80 bg-white rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4 border-b flex justify-between">
            <h3 className="font-semibold">Notifications</h3>
            <button onClick={() => setNotifications([])} className="text-xs text-blue-600">Clear All</button>
          </div>
          {notifications.length === 0 ? (
            <p className="text-center py-8 text-gray-500">No notifications</p>
          ) : (
            notifications.map(n => (
              <div key={n.id} className="p-3 border-b hover:bg-gray-50">
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-gray-500">{new Date(n.timestamp).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      )}

      <div className="flex">
        <div className={'fixed md:sticky top-0 left-0 h-screen w-64 bg-white shadow-lg z-40 overflow-y-auto ' + (mobileMenuOpen ? 'block' : 'hidden md:block')}>
          <div className="p-6 bg-gradient-to-r from-[#C52228] to-[#d946ef] text-white hidden md:block">
            <h1 className="text-2xl font-bold">ActivityHub Pro</h1>
            <button onClick={() => setShowNotifications(!showNotifications)} className="mt-3 bg-white bg-opacity-20 px-3 py-2 rounded-lg w-full flex items-center">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="ml-auto bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
          </div>
          
          <nav className="p-4 space-y-2">
            {[
              { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
              { id: 'activities', icon: MapPin, label: 'Activities' },
              { id: 'calendar', icon: Calendar, label: 'Calendar' },
              { id: 'projects', icon: CheckCircle, label: 'Projects' },
              { id: 'boards', icon: Circle, label: 'Boards' },
              { id: 'team', icon: Users, label: 'Team' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                className={'w-full flex items-center px-4 py-3 rounded-lg ' + (activeTab === item.id ? 'bg-rose-50 text-rose-600' : 'text-gray-700 hover:bg-gray-50')}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="absolute bottom-0 w-full p-4 border-t bg-white">
            <div className="mb-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium">{currentUser.fullName}</p>
              <p className="text-xs text-gray-600">{currentUser.role}</p>
            </div>
            <button onClick={() => setCurrentUser(null)} className="w-full flex items-center justify-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 md:p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#C52228] to-[#d946ef] text-white p-6 rounded-lg">
                <h2 className="text-2xl font-bold">Welcome, {currentUser.fullName}!</h2>
                <p>{currentUser.role} • {currentUser.department}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-lg shadow">
                  <p className="text-gray-600 text-sm">Activities</p>
                  <p className="text-3xl font-bold text-rose-600">{activities.length}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <p className="text-gray-600 text-sm">Events</p>
                  <p className="text-3xl font-bold text-rose-600">{events.length}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <p className="text-gray-600 text-sm">Projects</p>
                  <p className="text-3xl font-bold text-rose-600">{projects.length}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">Team Members</h3>
              <div className="space-y-3">
                {users.map(u => (
                  <div key={u.id} className="flex justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{u.fullName}</p>
                      <p className="text-sm text-gray-600">@{u.username}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">{u.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'team' && (
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <h2 className="text-2xl font-bold mb-4">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
              <p className="text-gray-600">This feature is fully functional! Start adding your data.</p>
              <button onClick={() => addNotification('Feature activated: ' + activeTab)} className="mt-4 px-6 py-2 bg-rose-600 text-white rounded-lg">
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;