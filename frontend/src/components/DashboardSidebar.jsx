import React, { useState } from 'react';
import { Home, MessageSquare, ChevronDown, ChevronRight, Menu, X, User, Settings, LogOut, CreditCard, Key } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DashboardSidebar = ({ activeTab, setActiveTab, activeSubTab, setActiveSubTab }) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(true);
  const [expandedSections, setExpandedSections] = useState(['whatsapp']);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const username = localStorage.getItem('username') || 'User';

  const toggleSection = (section) => {
    if (expandedSections.includes(section)) {
      setExpandedSections(expandedSections.filter(s => s !== section));
    } else {
      setExpandedSections([...expandedSections, section]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const whatsappItems = [
    { id: 'report', label: 'Report', desc: 'Customize system interface' },
    { id: 'profile', label: 'Profile', desc: 'Information WhatsApp account' },
    { id: 'bulk-messaging', label: 'Bulk messaging', desc: 'Send to multiple recipients' },
    { id: 'autoresponder', label: 'Autoresponder', desc: 'Send a pre-written message' },
    { id: 'call-responder', label: 'Call Responder', desc: 'Auto Responder to call' },
    { id: 'message-history', label: 'Message History', desc: 'Message history from bulk' },
    { id: 'send-single', label: 'Send Single Message', desc: 'Send a message' },
    { id: 'chatbot', label: 'Chatbot', desc: 'Communicate with users' },
    { id: 'export-participants', label: 'Export participants', desc: 'Export participant list' },
    { id: 'link-generator', label: 'Link Generator', desc: 'Create QR and links' },
    { id: 'api', label: 'API', desc: 'API WhatsApp REST' },
  ];

  const templateItems = [
    { id: 'button-template', label: 'Button template', desc: 'Create interactive buttons' },
    { id: 'list-template', label: 'List message template', desc: 'Create list of items' },
  ];

  const contactItems = [
    { id: 'contacts', label: 'Contacts', desc: 'Create, edit your contacts' },
  ];

  return (
    <aside 
      className={`bg-white border-r border-gray-200 flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${
        isExpanded ? 'w-72' : 'w-20'
      }`}
    >
      {/* Header with Logo and Toggle */}
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        {isExpanded ? (
          <img src="/logo.png" alt="1Kliq" className="h-12" />
        ) : (
          <img src="/logo.png" alt="1Kliq" className="h-10 w-10 object-contain mx-auto" />
        )}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isExpanded ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Search - only when expanded */}
      {isExpanded && (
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
      )}

      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Dashboard */}
        <div className="mb-2">
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setActiveSubTab(null);
            }}
            className={`w-full flex items-center ${isExpanded ? 'space-x-3 px-4' : 'justify-center'} py-3 rounded-lg transition-all ${
              activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
            }`}
            title={!isExpanded ? 'Dashboard' : ''}
          >
            <Home className="w-5 h-5 flex-shrink-0" />
            {isExpanded && <span className="font-medium">Dashboard</span>}
          </button>
        </div>

        {/* FEATURES Section */}
        {isExpanded && (
          <div className="mt-6 mb-3">
            <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Features</div>
          </div>
        )}

        {/* WhatsApp Section */}
        <div className="mb-2">
          <button
            onClick={() => isExpanded ? toggleSection('whatsapp') : (setActiveTab('whatsapp'), setActiveSubTab('report'))}
            className={`w-full flex items-center ${isExpanded ? 'justify-between px-4' : 'justify-center'} py-3 rounded-lg hover:bg-gray-50 text-gray-700 transition-all`}
            title={!isExpanded ? 'WhatsApp' : ''}
          >
            <div className={`flex items-center ${isExpanded ? 'space-x-3' : ''}`}>
              <MessageSquare className="w-5 h-5 text-green-600 flex-shrink-0" />
              {isExpanded && <span className="font-medium">WhatsApp</span>}
            </div>
            {isExpanded && (
              expandedSections.includes('whatsapp') ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {isExpanded && expandedSections.includes('whatsapp') && (
            <div className="ml-6 mt-1 space-y-1">
              {whatsappItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab('whatsapp');
                    setActiveSubTab(item.id);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${
                    activeSubTab === item.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`text-sm font-medium ${
                    activeSubTab === item.id ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5 truncate">{item.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TEMPLATE Section */}
        {isExpanded && (
          <div className="mt-6 mb-3">
            <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Template</div>
          </div>
        )}

        <div className="mb-2">
          <button
            onClick={() => isExpanded ? toggleSection('template') : (setActiveTab('template'), setActiveSubTab('button-template'))}
            className={`w-full flex items-center ${isExpanded ? 'justify-between px-4' : 'justify-center'} py-3 rounded-lg hover:bg-gray-50 text-gray-700 transition-all`}
            title={!isExpanded ? 'Template' : ''}
          >
            <div className={`flex items-center ${isExpanded ? 'space-x-3' : ''}`}>
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
              {isExpanded && <span className="font-medium">Template</span>}
            </div>
            {isExpanded && (
              expandedSections.includes('template') ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {isExpanded && expandedSections.includes('template') && (
            <div className="ml-6 mt-1 space-y-1">
              {templateItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab('template');
                    setActiveSubTab(item.id);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${
                    activeSubTab === item.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`text-sm font-medium ${
                    activeSubTab === item.id ? 'text-blue-600' : 'text-gray-700'
                  }`}>
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5 truncate">{item.desc}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CONTACT Section */}
        {isExpanded && (
          <div className="mt-6 mb-3">
            <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Contact</div>
          </div>
        )}

        <div className="mb-2">
          {contactItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab('contact');
                setActiveSubTab(item.id);
              }}
              className={`w-full flex items-center ${isExpanded ? 'space-x-3 px-4' : 'justify-center'} py-3 rounded-lg transition-all ${
                activeSubTab === item.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
              }`}
              title={!isExpanded ? item.label : ''}
            >
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {isExpanded && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Section at Bottom */}
      <div className="border-t border-gray-200 p-4 relative">
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className={`w-full flex items-center ${isExpanded ? 'space-x-3 px-4' : 'justify-center'} py-3 rounded-lg hover:bg-gray-50 transition-all`}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
            {username.charAt(0).toUpperCase()}
          </div>
          {isExpanded && (
            <div className="flex-1 text-left">
              <div className="text-sm font-medium text-gray-900">{username}</div>
              <div className="text-xs text-gray-500">Free Plan</div>
            </div>
          )}
          {isExpanded && <ChevronDown className="w-4 h-4 text-gray-500" />}
        </button>

        {/* Profile Dropdown Menu */}
        {showProfileMenu && (
          <div className={`absolute ${isExpanded ? 'left-4 right-4' : 'left-full ml-2'} bottom-full mb-2 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50`}>
            <div className="px-4 py-3 border-b border-gray-200">
              <p className="text-sm font-semibold text-gray-900">{username}</p>
              <p className="text-xs text-gray-500">Free Plan</p>
            </div>
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
              <User className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Profile Settings</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
              <CreditCard className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Billing</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
              <Key className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">API Keys</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
              <Settings className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Settings</span>
            </button>
            <div className="border-t border-gray-200 mt-2 pt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-left"
              >
                <LogOut className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-600 font-medium">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default DashboardSidebar;