import React from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ isSidebarCollapsed, onToggleSidebar, title }) => {
  return (
    <header className={`bg-white shadow-sm border-b border-gray-200 h-16 fixed top-0 right-0 z-30 transition-all duration-300 ${
      isSidebarCollapsed ? 'left-16' : 'left-64'
    }`}>
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 lg:hidden"
          >
            {isSidebarCollapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
          <h2 className="text-xl font-semibold text-gray-800 ml-2">{title}</h2>
        </div>
      </div>
    </header>
  );
};

export default Header;