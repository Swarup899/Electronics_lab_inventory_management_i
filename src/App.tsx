import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LoginForm from './components/Auth/LoginForm';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import InventoryView from './components/Inventory/InventoryView';
import MovementForm from './components/Movement/MovementForm';
import MovementHistory from './components/Movement/MovementHistory';
import SearchView from './components/Search/SearchView';
import NotificationCenter from './components/Notifications/NotificationCenter';
import UserManagement from './components/Users/UserManagement';

const AppContent: React.FC = () => {
  const { isAuthenticated, checkAndGenerateNotifications } = useApp();
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isInwardFormOpen, setIsInwardFormOpen] = useState(false);
  const [isOutwardFormOpen, setIsOutwardFormOpen] = useState(false);

  // Check for notifications periodically
  useEffect(() => {
    if (isAuthenticated) {
      checkAndGenerateNotifications();
      const interval = setInterval(checkAndGenerateNotifications, 300000); // Check every 5 minutes
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, checkAndGenerateNotifications]);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  const getPageTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Dashboard';
      case 'inventory': return 'Inventory Management';
      case 'inward': return 'Inward Movement';
      case 'outward': return 'Outward Movement';
      case 'search': return 'Advanced Search';
      case 'notifications': return 'Notifications';
      case 'users': return 'User Management';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  const handleViewChange = (view: string) => {
    if (view === 'inward') {
      setIsInwardFormOpen(true);
    } else if (view === 'outward') {
      setIsOutwardFormOpen(true);
    } else {
      setActiveView(view);
    }
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'inventory':
        return <InventoryView />;
      case 'search':
        return <SearchView />;
      case 'notifications':
        return <NotificationCenter />;
      case 'users':
        return <UserManagement />;
      case 'settings':
        return (
          <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
            <p className="text-gray-600">Settings panel coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        activeView={activeView}
        onViewChange={handleViewChange}
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <div className={`transition-all duration-300 ${
        isSidebarCollapsed ? 'ml-16' : 'ml-64'
      }`}>
        <Header
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          title={getPageTitle()}
        />
        
        <main className="pt-16 p-6">
          {renderActiveView()}
        </main>
      </div>

      {/* Movement Forms */}
      <MovementForm
        type="inward"
        isOpen={isInwardFormOpen}
        onClose={() => setIsInwardFormOpen(false)}
      />
      
      <MovementForm
        type="outward"  
        isOpen={isOutwardFormOpen}
        onClose={() => setIsOutwardFormOpen(false)}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;