import React, { useState } from 'react';
import { Home, MessageSquare, ChevronDown, ChevronRight } from 'lucide-react';

const DashboardSidebar = ({ activeTab, setActiveTab, activeSubTab, setActiveSubTab }) => {
  const [expandedSections, setExpandedSections] = useState(['whatsapp']);

  const toggleSection = (section) => {
    if (expandedSections.includes(section)) {
      setExpandedSections(expandedSections.filter(s => s !== section));
    } else {
      setExpandedSections([...expandedSections, section]);
    }
  };

  const whatsappItems = [
    { id: 'report', label: 'Report', desc: 'Customize system interface' },
    { id: 'profile', label: 'Profile', desc: 'Information WhatsApp account' },
    { id: 'bulk-messaging', label: 'Bulk messaging', desc: 'Send to multiple recipients' },
    { id: 'autoresponder', label: 'Autoresponder', desc: 'Send a pre-written message' },
    { id: 'call-responder', label: 'Call Responder', desc: 'Auto Responder to call' },
    { id: 'message-history', label: 'Message History', desc: 'Message history from bulk, chatbot and...' },
    { id: 'send-single', label: 'Send Single Message', desc: 'Send a message' },
    { id: 'chatbot', label: 'Chatbot', desc: 'Communicate with users' },
    { id: 'export-participants', label: 'Export participants', desc: 'Export participant list' },
    { id: 'link-generator', label: 'Link Generator', desc: 'Create QR and links for WhatsApp' },
    { id: 'api', label: 'API', desc: 'API WhatsApp REST' },
  ];

  const templateItems = [
    { id: 'button-template', label: 'Button template', desc: 'Create interactive button messages' },
    { id: 'list-template', label: 'List message template', desc: 'Create list of items/options' },
  ];

  const contactItems = [
    { id: 'contacts', label: 'Contacts', desc: 'Create, edit your contacts' },
  ];

  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <img src="/logo.png" alt="1Kliq" className="h-10" />
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 px-4 pb-4">
        {/* Home/Dashboard */}
        <div className="mb-2">
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setActiveSubTab(null);
            }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </button>
        </div>

        {/* FEATURES Section */}
        <div className="mt-6 mb-3">
          <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Features</div>
        </div>

        {/* WhatsApp Section */}
        <div className="mb-2">
          <button
            onClick={() => toggleSection('whatsapp')}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <MessageSquare className="w-5 h-5 text-green-600" />
              <span className="font-medium">WhatsApp</span>
            </div>
            {expandedSections.includes('whatsapp') ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {expandedSections.includes('whatsapp') && (
            <div className="ml-6 mt-1 space-y-1">
              {whatsappItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab('whatsapp');
                    setActiveSubTab(item.id);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors ${
                    activeSubTab === item.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`text-sm font-medium ${
                    activeSubTab === item.id ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TEMPLATE Section */}
        <div className="mt-6 mb-3">
          <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Template</div>
        </div>

        <div className="mb-2">
          <button
            onClick={() => toggleSection('template')}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
              <span className="font-medium">Template</span>
            </div>
            {expandedSections.includes('template') ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {expandedSections.includes('template') && (
            <div className="ml-6 mt-1 space-y-1">
              {templateItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab('template');
                    setActiveSubTab(item.id);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors ${
                    activeSubTab === item.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`text-sm font-medium ${
                    activeSubTab === item.id ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CONTACT Section */}
        <div className="mt-6 mb-3">
          <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Contact</div>
        </div>

        <div className="mb-2">
          {contactItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab('contact');
                setActiveSubTab(item.id);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors ${
                activeSubTab === item.id ? 'bg-blue-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className={`text-sm font-medium ${
                activeSubTab === item.id ? 'text-blue-600' : 'text-gray-700'
              }`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;