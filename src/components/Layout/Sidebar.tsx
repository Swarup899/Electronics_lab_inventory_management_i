import React from 'react';
import { 
  Package, 
  BarChart3, 
  Bell, 
  Users, 
  Settings,
  TrendingUp,
  TrendingDown,
  Search,
  LogOut
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, isCollapsed }) => {
  const { currentUser, logout, notifications } = useApp();
  
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'inward', label: 'Inward', icon: TrendingUp },
    { id: 'outward', label: 'Outward', icon: TrendingDown },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifications },
    ...(currentUser?.role === 'admin' ? [
      { id: 'users', label: 'Users', icon: Users },
      { id: 'settings', label: 'Settings', icon: Settings }
    ] : [])
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={`bg-slate-900 text-white h-screen fixed left-0 top-0 z-40 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="p-4">
        {!isCollapsed && (
          <div className="mb-8">
            <h1 className="text-xl font-bold text-blue-400">Electronics LIMS</h1>
            <p className="text-sm text-slate-400 mt-1">Lab Inventory Management</p>
          </div>
        )}
      </div>

      <nav className="flex-1">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors duration-200 ${
                    activeView === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  {!isCollapsed && (
                    <>
                      <span className="ml-3 font-medium">{item.label}</span>
                      {item.badge && item.badge > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] h-5 flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        {!isCollapsed && currentUser && (
          <div className="mb-4">
            <p className="text-sm font-medium text-white">{currentUser.name}</p>
            <p className="text-xs text-slate-400 capitalize">{currentUser.role}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors duration-200"
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;