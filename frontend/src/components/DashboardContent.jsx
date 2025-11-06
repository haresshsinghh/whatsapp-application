import React from 'react';
import { MessageSquare, Send, AlertCircle, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import * as WhatsAppSections from './WhatsAppSections';
import * as TemplateSections from './TemplateSections';
import { ContactsSection } from './ContactSection';

const DashboardContent = ({ activeTab, activeSubTab }) => {

  // WhatsApp Sections
  if (activeTab === 'whatsapp') {
    if (activeSubTab === 'report') return <WhatsAppSections.ReportSection />;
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
    return <WhatsAppSections.ReportSection />;
  }

  // Template Sections
  if (activeTab === 'template') {
    if (activeSubTab === 'button-template') return <TemplateSections.ButtonTemplateSection />;
    if (activeSubTab === 'list-template') return <TemplateSections.ListTemplateSection />;
    return <TemplateSections.ButtonTemplateSection />;
  }

  // Contact Section
  if (activeTab === 'contact') {
    return <ContactsSection />;
  }

  // Dashboard View (Default)
  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-14 h-14 bg-green-500 bg-opacity-20 rounded-xl flex items-center justify-center mb-4">
                <MessageSquare className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-1">Message by month</h3>
              <p className="text-sm text-gray-400 mb-6">Limit messages by month</p>
              <div className="text-4xl font-bold mb-4 text-green-400">1/50000</div>
              <div className="relative w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-green-500 rounded-full" style={{ width: '0.002%' }}></div>
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <span>Percent</span>
                <span>0%</span>
              </div>
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-80">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop"
                alt="Analytics"
                className="w-48 h-48 object-contain"
              />
            </div>
          </Card>

          <Card className="p-8">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <Send className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Total message sent</h3>
            <p className="text-sm text-gray-500 mb-6">The complete messages that have been successfully</p>
            <div className="text-5xl font-bold text-green-600">1</div>
            <p className="text-gray-600 mt-2">Messages</p>
          </Card>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-4">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Bulk messaging</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm text-gray-600 font-medium">Total</h4>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-blue-600">0</div>
              <p className="text-sm text-gray-500 mt-1">Messages</p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm text-gray-600 font-medium">Sent</h4>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Send className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-green-600">0</div>
              <p className="text-sm text-gray-500 mt-1">Messages</p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm text-gray-600 font-medium">Failed</h4>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-red-600">0</div>
              <p className="text-sm text-gray-500 mt-1">Messages</p>
            </Card>
          </div>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h3 className="text-xl font-bold text-gray-900">Send via API</h3>
          </div>
          <Card className="p-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-2">Sent</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Delivered</p>
                <p className="text-2xl font-bold text-green-600">0</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Read</p>
                <p className="text-2xl font-bold text-blue-600">0</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Failed</p>
                <p className="text-2xl font-bold text-red-600">0</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return null;
};

export default DashboardContent;