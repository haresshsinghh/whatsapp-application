import React from 'react';
import { MessageSquare, Send, AlertCircle, TrendingUp, Users, FileText } from 'lucide-react';
import { Card } from './ui/card';

const DashboardContent = ({ activeTab }) => {
  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-6">
        {/* WhatsApp Report Header */}
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900">WhatsApp report</h2>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Message by Month Card */}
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
            {/* Illustration */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-80">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop"
                alt="Analytics"
                className="w-48 h-48 object-contain"
              />
            </div>
          </Card>

          {/* Total Messages Sent */}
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

        {/* Bulk Messaging */}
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

        {/* Send via API */}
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

  // Other tabs content
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileText className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
        <p className="text-gray-600">This section is under development</p>
      </div>
    </div>
  );
};

export default DashboardContent;