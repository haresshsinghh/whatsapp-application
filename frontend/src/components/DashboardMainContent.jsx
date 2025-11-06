import React from 'react';
import { MessageSquare, Send, MessageCircle } from 'lucide-react';
import { Card } from './ui/card';
import * as WhatsAppSections from './WhatsAppSections';
import * as TemplateSections from './TemplateSections';
import { ContactsSection } from './ContactSection';

const DashboardMainContent = ({ activeTab, activeSubTab }) => {
  // Handle WhatsApp sections
  if (activeTab === 'whatsapp') {
    if (activeSubTab === 'profile') return <WhatsAppSections.ProfileSection />;
    if (activeSubTab === 'bulk-messaging') return <WhatsAppSections.BulkMessagingSection />;
    if (activeSubTab === 'autoresponder') return <WhatsAppSections.AutoresponderSection />;
    if (activeSubTab === 'call-responder') return <WhatsAppSections.CallResponderSection />;
    if (activeSubTab === 'message-history') return <WhatsAppSections.MessageHistorySection />;
    if (activeSubTab === 'send-single') return <WhatsAppSections.SendSingleSection />;
    if (activeSubTab === 'chatbot') return <WhatsAppSections.ChatbotSection />;
    if (activeSubTab === 'export-participants') return <WhatsAppSections.ExportParticipantsSection />;
    if (activeSubTab === 'link-generator') return <WhatsAppSections.LinkGeneratorSection />;
    if (activeSubTab === 'api') return <WhatsAppSections.APISection />;
    // Default to Report section
  }

  // Handle Template sections
  if (activeTab === 'template') {
    if (activeSubTab === 'button-template') return <TemplateSections.ButtonTemplateSection />;
    if (activeSubTab === 'list-template') return <TemplateSections.ListTemplateSection />;
  }

  // Handle Contact section
  if (activeTab === 'contact') {
    return <ContactsSection />;
  }

  // Default: Dashboard or WhatsApp Report
  return (
    <div className="p-8 max-w-7xl">
      {/* WhatsApp Report Header */}
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">WhatsApp report</h1>
      </div>

      {/* Main Cards Grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Message by month Card - Dark */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 text-white">
            <div className="relative z-10">
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-green-500 bg-opacity-20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              
              <h3 className="text-lg font-semibold mb-1">Message by month</h3>
              <p className="text-sm text-gray-400 mb-6">Limit messages by month</p>
              
              {/* Counter */}
              <div className="text-4xl font-bold text-green-400 mb-4">5/50000</div>
              
              {/* Progress Bar */}
              <div className="relative w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-2">
                <div className="absolute left-0 top-0 h-full bg-green-500 rounded-full" style={{ width: '0.01%' }}></div>
              </div>
              
              <div className="flex justify-between text-sm text-gray-400">
                <span>Percent</span>
                <span>0%</span>
              </div>
            </div>
            
            {/* Illustration */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 opacity-90">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Illustration elements */}
                <circle cx="100" cy="100" r="40" fill="#10b981" opacity="0.2"/>
                <rect x="80" y="60" width="40" height="60" rx="4" fill="#10b981" opacity="0.3"/>
                <circle cx="90" cy="80" r="8" fill="#fbbf24"/>
                <circle cx="110" cy="90" r="6" fill="#f59e0b"/>
                <path d="M 70 110 L 130 110 L 100 140 Z" fill="#34d399" opacity="0.4"/>
              </svg>
            </div>
          </Card>

          {/* Total Message Sent Card - Light Green */}
          <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
            {/* Icon */}
            <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Total message sent</h3>
            <p className="text-sm text-gray-600 mb-6">The complete messages that have been successfully</p>
            
            {/* Large Number */}
            <div className="text-6xl font-bold text-green-600 mb-2">5</div>
            <p className="text-gray-700 font-medium">Messages</p>
          </Card>
      </div>

      {/* Bulk Messaging Section */}
      <div className="mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Bulk messaging</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Total */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-gray-700">Total</h4>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-1">0</div>
              <p className="text-sm text-blue-700 font-medium">Messages</p>
            </Card>

            {/* Sent */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-gray-700">Sent</h4>
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                  <Send className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="text-4xl font-bold text-green-600 mb-1">0</div>
              <p className="text-sm text-green-700 font-medium">Messages</p>
            </Card>

            {/* Failed */}
            <Card className="p-6 bg-gradient-to-br from-red-50 to-rose-50 border-red-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-gray-700">Failed</h4>
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="text-4xl font-bold text-red-600 mb-1">0</div>
              <p className="text-sm text-red-700 font-medium">Messages</p>
            </Card>
          </div>
      </div>

      {/* Send via API Section */}
      <div className="mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-6 h-6 rounded-lg bg-purple-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 12v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.134 3-7 3s-7-1.343-7-3z" />
                <path d="M3 7v3c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.134 3-7 3S3 8.657 3 7z" />
                <path d="M17 5c0 1.657-3.134 3-7 3S3 6.657 3 5s3.134-3 7-3 7 1.343 7 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900">Send via API</h2>
          </div>

          <Card className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-700">Sent</h4>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-1">0</div>
            <p className="text-sm text-gray-600 font-medium">Messages</p>
          </Card>
      </div>

      {/* Autoresponder Section */}
      <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900">Autoresponder</h2>
          </div>

          <Card className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-700">Sent</h4>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-1">0</div>
            <p className="text-sm text-gray-600 font-medium">Messages</p>
          </Card>
      </div>
    </div>
  );
};

export default DashboardMainContent;
