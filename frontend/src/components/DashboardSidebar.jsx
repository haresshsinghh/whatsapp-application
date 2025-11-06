import React from 'react';
import { Home, MessageSquare, Grid, Send, Folder, Edit, Settings } from 'lucide-react';

const DashboardSidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, color: 'text-blue-500', bgColor: 'hover:bg-blue-50' },
    { id: 'whatsapp', icon: MessageSquare, color: 'text-green-500', bgColor: 'hover:bg-green-50' },
    { id: 'extensions', icon: Grid, color: 'text-blue-500', bgColor: 'hover:bg-blue-50' },
    { id: 'broadcast', icon: Send, color: 'text-blue-500', bgColor: 'hover:bg-blue-50' },
    { id: 'files', icon: Folder, color: 'text-blue-500', bgColor: 'hover:bg-blue-50' },
    { id: 'compose', icon: Edit, color: 'text-blue-500', bgColor: 'hover:bg-blue-50' },
  ];

  return (
    <aside className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4">
      {/* Logo */}
      <div className="mb-6">
        <img src="/logo.png" alt="1Kliq" className="w-10 h-10" />
      </div>

      {/* Features Label */}
      <div className="w-full px-2 mb-4">
        <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider text-center">Features</div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 flex flex-col items-center space-y-2 w-full px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all relative group ${
                isActive ? 'bg-blue-50' : item.bgColor
              }`}
              title={item.id}
            >
              <Icon className={`w-6 h-6 ${item.color}`} />
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r"></div>
              )}
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 capitalize">
                {item.id}
              </div>
            </button>
          );
        })}
      </div>

      {/* Settings at bottom */}
      <button className="w-12 h-12 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all group relative">
        <Settings className="w-6 h-6 text-gray-600" />
        <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
          Settings
        </div>
      </button>
    </aside>
  );
};

export default DashboardSidebar;