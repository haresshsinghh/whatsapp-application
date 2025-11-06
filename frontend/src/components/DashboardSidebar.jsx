import React from 'react';
import { Home, MessageSquare, Layers, FileText, Edit, Settings } from 'lucide-react';

const DashboardSidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'whatsapp', icon: MessageSquare, label: 'WhatsApp', color: 'text-green-600' },
    { id: 'extensions', icon: Layers, label: 'Extensions' },
    { id: 'broadcast', icon: MessageSquare, label: 'Broadcast', color: 'text-blue-600' },
    { id: 'files', icon: FileText, label: 'Files', color: 'text-purple-600' },
    { id: 'compose', icon: Edit, label: 'Compose', color: 'text-blue-500' },
  ];

  return (
    <aside className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-6">
      {/* Logo */}
      <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
        </svg>
      </div>

      <div className="w-full px-2">
        <div className="h-px bg-gray-200 mb-2"></div>
        <p className="text-xs text-gray-400 text-center mb-4">FEATURES</p>
      </div>

      {/* Menu Items */}
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`relative group w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              isActive
                ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-gray-100 text-gray-600'
            }`}
            title={item.label}
          >
            <Icon className={`w-6 h-6 ${item.color || ''}`} />
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
              {item.label}
            </div>

            {/* Active indicator */}
            {isActive && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-full"></div>
            )}
          </button>
        );
      })}

      {/* Settings at bottom */}
      <div className="flex-1"></div>
      <button
        className="w-12 h-12 rounded-xl flex items-center justify-center hover:bg-gray-100 text-gray-600 transition-all group relative"
        title="Settings"
      >
        <Settings className="w-6 h-6" />
        <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
          Settings
        </div>
      </button>
    </aside>
  );
};

export default DashboardSidebar;