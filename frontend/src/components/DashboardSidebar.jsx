import React, { useState } from 'react';
import { Home, MessageSquare, FileText, Users, Settings, ChevronDown, ChevronRight } from 'lucide-react';

const DashboardSidebar = ({ activeTab, setActiveTab, activeSubTab, setActiveSubTab }) => {
  const [expandedMenu, setExpandedMenu] = useState('whatsapp');

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', color: 'text-blue-600' },
    {
      id: 'whatsapp',
      icon: MessageSquare,
      label: 'WhatsApp',
      color: 'text-green-600',
      subItems: [
        { id: 'report', label: 'Report', desc: 'Customize system interface' },
        { id: 'profile', label: 'Profile', desc: 'Information WhatsApp account' },
        { id: 'bulk-messaging', label: 'Bulk messaging', desc: 'Send to multiple recipients' },
        { id: 'autoresponder', label: 'Autoresponder', desc: 'Send a pre-written message' },
        { id: 'call-responder', label: 'Call Responder', desc: 'Auto Responder to call' },
        { id: 'message-history', label: 'Message History', desc: 'View message history' },
        { id: 'send-single', label: 'Send Single Message', desc: 'Send to one recipient' },
        { id: 'chatbot', label: 'Chatbot', desc: 'Communicate with users' },
        { id: 'export-participants', label: 'Export participants', desc: 'Export group members' },
        { id: 'link-generator', label: 'Link Generator', desc: 'Create QR and links for WhatsApp' },
        { id: 'api', label: 'API', desc: 'API WhatsApp REST' },
      ],
    },
    {
      id: 'template',
      icon: FileText,
      label: 'Template',
      color: 'text-purple-600',
      subItems: [
        { id: 'button-template', label: 'Button template', desc: 'Create interactive button messages' },
        { id: 'list-template', label: 'List message template', desc: 'Create list of items/options' },
      ],
    },
    {
      id: 'contact',
      icon: Users,
      label: 'Contact',
      color: 'text-blue-600',
      subItems: [
        { id: 'contacts', label: 'Contacts', desc: 'Create, edit your contacts' },
      ],
    },
  ];

  const handleMenuClick = (itemId) => {
    if (expandedMenu === itemId) {
      setExpandedMenu(null);
    } else {
      setExpandedMenu(itemId);
      setActiveTab(itemId);
    }
  };

  const handleSubItemClick = (parentId, subItemId) => {
    setActiveTab(parentId);
    setActiveSubTab(subItemId);
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="p-4">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Menu</h2>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedMenu === item.id;
            const isActive = activeTab === item.id;

            return (
              <div key={item.id}>
                <button
                  onClick={() => item.subItems ? handleMenuClick(item.id) : setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${
                    isActive ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${item.color || 'text-gray-600'}`} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  {item.subItems && (
                    isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {item.subItems && isExpanded && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.subItems.map((subItem) => (
                      <button
                        key={subItem.id}
                        onClick={() => handleSubItemClick(item.id, subItem.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                          activeSubTab === subItem.id
                            ? 'bg-blue-50 text-blue-600'
                            : 'hover:bg-gray-50 text-gray-600'
                        }`}
                      >
                        <div className="text-sm font-medium">{subItem.label}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{subItem.desc}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-gray-200">
        <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-gray-700 transition-all">
          <Settings className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;