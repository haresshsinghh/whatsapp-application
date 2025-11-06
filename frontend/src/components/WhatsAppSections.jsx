import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { MessageSquare, Send, Phone, Clock, Bot, Users, Link, Code, FileDown, List, Square } from 'lucide-react';

export const ReportSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">WhatsApp Report</h2>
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
      </Card>

      <Card className="p-8">
        <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
          <Send className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">Total message sent</h3>
        <p className="text-sm text-gray-500 mb-6">Successfully delivered messages</p>
        <div className="text-5xl font-bold text-green-600">1</div>
        <p className="text-gray-600 mt-2">Messages</p>
      </Card>
    </div>
  </div>
);

export const ProfileSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">WhatsApp Profile</h2>
    <Card className="p-6">
      <div className="flex items-center space-x-6 mb-8">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
          <MessageSquare className="w-12 h-12 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">WhatsApp Business Account</h3>
          <p className="text-gray-600">Connected and Active</p>
          <Badge className="mt-2 bg-green-100 text-green-700">Verified</Badge>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
          <Input value="+91 98765 43210" disabled />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Business Name</label>
          <Input value="1Kliq Marketing" disabled />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
          <Input value="Active" disabled />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Connected Since</label>
          <Input value="Jan 15, 2024" disabled />
        </div>
      </div>
    </Card>
  </div>
);

export const BulkMessagingSection = () => {
  const [recipients, setRecipients] = useState('');
  const [message, setMessage] = useState('');
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Bulk Messaging</h2>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Recipients</label>
                <Textarea
                  placeholder="Enter phone numbers (one per line or comma-separated)&#10;+919876543210&#10;+919876543211"
                  rows={4}
                  value={recipients}
                  onChange={(e) => setRecipients(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Message</label>
                <Textarea
                  placeholder="Type your message here..."
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <div className="flex justify-between mt-2 text-sm text-gray-500">
                  <span>{message.length} characters</span>
                  <span>Max: 4096</span>
                </div>
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Send className="w-4 h-4 mr-2" />
                Send Bulk Messages
              </Button>
            </div>
          </Card>
        </div>
        <div className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-3">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Recipients</span>
                <span className="font-semibold">{recipients.split('\n').filter(r => r.trim()).length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Message Length</span>
                <span className="font-semibold">{message.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Cost</span>
                <span className="font-semibold text-green-600">₹0.50</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const AutoresponderSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Autoresponder</h2>
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Enable Autoresponder</h3>
            <p className="text-sm text-gray-600">Automatically reply to incoming messages</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Trigger Keywords</label>
          <Input placeholder="hello, hi, help (comma-separated)" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Auto Response Message</label>
          <Textarea placeholder="Thank you for contacting us! We'll get back to you soon." rows={4} />
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">Save Autoresponder</Button>
      </div>
    </Card>
  </div>
);

export const CallResponderSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Call Responder</h2>
    <Card className="p-6">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold flex items-center">
              <Phone className="w-5 h-5 mr-2 text-blue-600" />
              Auto Respond to Missed Calls
            </h3>
            <p className="text-sm text-gray-600">Send message when you miss a call</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Response Message</label>
          <Textarea 
            placeholder="Sorry, I missed your call. I'll get back to you shortly!"
            rows={4}
            defaultValue="Sorry, I missed your call. I'll get back to you shortly!"
          />
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">Save Settings</Button>
      </div>
    </Card>
  </div>
);

export const MessageHistorySection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Message History</h2>
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recipient</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[...Array(10)].map((_, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  <Clock className="w-4 h-4 inline mr-2" />
                  {i + 1} hours ago
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">+91 9876543{210 + i}</td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                  Hello! Thanks for your interest in our services...
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge className="bg-green-100 text-green-700">Delivered</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

export const SendSingleSection = () => {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Send Single Message</h2>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                <Input
                  placeholder="+91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Message</label>
                <Textarea
                  placeholder="Type your message..."
                  rows={8}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </div>
          </Card>
        </div>
        <div>
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Preview</h3>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="text-sm text-gray-700">{message || 'Your message preview...'}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const ChatbotSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Chatbot</h2>
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold flex items-center">
            <Bot className="w-5 h-5 mr-2 text-purple-600" />
            AI Chatbot
          </h3>
          <p className="text-sm text-gray-600">Automate conversations with your customers</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      </div>
      <div className="space-y-4">
        <div className="p-4 bg-purple-50 rounded-lg">
          <h4 className="font-semibold mb-2">Bot Responses</h4>
          <div className="space-y-2">
            {['Hello', 'How can I help?', 'Pricing', 'Support'].map((keyword, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white rounded-lg">
                <span className="text-sm">{keyword}</span>
                <Button size="sm" variant="outline">Edit</Button>
              </div>
            ))}
          </div>
        </div>
        <Button className="w-full bg-purple-600 hover:bg-purple-700">
          <Bot className="w-4 h-4 mr-2" />
          Configure Chatbot
        </Button>
      </div>
    </Card>
  </div>
);

export const ExportParticipantsSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Export Participants</h2>
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Export WhatsApp Group Members</h3>
          <p className="text-sm text-gray-600 mb-4">Export contact details from your WhatsApp groups</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Select Group</label>
          <select className="w-full h-10 px-3 border border-gray-300 rounded-lg">
            <option>Marketing Team (45 members)</option>
            <option>Sales Group (120 members)</option>
            <option>Support Team (32 members)</option>
            <option>VIP Customers (78 members)</option>
          </select>
        </div>
        <div className="flex gap-4">
          <Button className="flex-1 bg-green-600 hover:bg-green-700">
            <FileDown className="w-4 h-4 mr-2" />
            Export as CSV
          </Button>
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
            <FileDown className="w-4 h-4 mr-2" />
            Export as Excel
          </Button>
        </div>
      </div>
    </Card>
  </div>
);

export const LinkGeneratorSection = () => {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const generatedLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Link Generator</h2>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Generate WhatsApp Link</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
              <Input
                placeholder="+91 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Pre-filled Message (Optional)</label>
              <Textarea
                placeholder="Hello! I'm interested in your services"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Generated Link</label>
              <div className="flex gap-2">
                <Input value={generatedLink} readOnly />
                <Button>Copy</Button>
              </div>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">QR Code</h3>
          <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="w-48 h-48 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">QR Code Preview</span>
              </div>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700">Download QR Code</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const APISection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">WhatsApp API</h2>
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2 flex items-center">
            <Code className="w-5 h-5 mr-2 text-blue-600" />
            API Configuration
          </h3>
          <p className="text-sm text-gray-600">Use REST API to integrate WhatsApp with your applications</p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">API Key</label>
          <div className="flex gap-2">
            <Input value="1kliq_xxxxxxxxxxxxxxxxxxxxxxxx" readOnly />
            <Button variant="outline">Regenerate</Button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">API Endpoint</label>
          <Input value="https://api.1kliq.com/v1/whatsapp" readOnly />
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Example cURL Request</h4>
          <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
{`curl -X POST https://api.1kliq.com/v1/whatsapp/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "phone": "+919876543210",
    "message": "Hello from 1Kliq!"
  }'`}
          </pre>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">View Full Documentation</Button>
      </div>
    </Card>
  </div>
);
