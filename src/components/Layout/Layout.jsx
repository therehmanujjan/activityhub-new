import React, { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import NotificationPanel from './NotificationPanel';

const Layout = ({ 
  children, 
  currentUser, 
  onLogout, 
  activeTab, 
  setActiveTab,
  notifications = [],
  markNotificationRead,
  clearAllNotifications,
  onSearch
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Close mobile menu when tab changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeTab]);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showNotifications && !event.target.closest('.notification-panel')) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifications]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-30">
        <Header
          currentUser={currentUser}
          onLogout={onLogout}
          notifications={notifications}
          showNotifications={showNotifications}
          setShowNotifications={setShowNotifications}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          onSearch={onSearch}
        />
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 w-full">
        {/* Sidebar */}
        <div className="hidden md:block md:w-64 lg:w-64">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            currentUser={currentUser}
            notifications={notifications}
          />
        </div>
        {/* Mobile Sidebar */}
        <div className="md:hidden">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            currentUser={currentUser}
            notifications={notifications}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden bg-slate-50">
          <div className="min-h-[calc(100vh-3.5rem)] p-4 md:p-5 lg:p-6">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* Notification Panel */}
      <div className="fixed top-16 right-4 z-40">
        <NotificationPanel
          show={showNotifications}
          notifications={notifications}
          onMarkRead={markNotificationRead}
          onClearAll={clearAllNotifications}
          onClose={() => setShowNotifications(false)}
        />
      </div>
    </div>
  );
};

export default Layout;