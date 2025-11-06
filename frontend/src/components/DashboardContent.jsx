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

  // WhatsApp Section
  if (activeTab === 'whatsapp') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900">WhatsApp Messaging</h2>
          </div>
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4 mr-2" />
            New Message
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm text-gray-600">Messages Sent Today</h4>
              <Send className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">24</p>
            <p className="text-sm text-green-600 mt-2">+12% from yesterday</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm text-gray-600">Delivery Rate</h4>
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">98.5%</p>
            <p className="text-sm text-blue-600 mt-2">Excellent performance</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm text-gray-600">Response Rate</h4>
              <MessageSquare className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">76%</p>
            <p className="text-sm text-purple-600 mt-2">Very good engagement</p>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Messages</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">+91 98765 4321{i}</p>
                    <p className="text-sm text-gray-600">Message sent successfully</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-green-100 text-green-700">Delivered</Badge>
                  <p className="text-xs text-gray-500 mt-1">{i} hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Broadcast Section
  if (activeTab === 'broadcast') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Send className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Broadcast Campaigns</h2>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Campaign
          </Button>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search campaigns..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Welcome Campaign', status: 'Active', sent: 1250, rate: 94 },
            { name: 'Product Launch', status: 'Scheduled', sent: 0, rate: 0 },
            { name: 'Monthly Newsletter', status: 'Completed', sent: 3420, rate: 89 },
            { name: 'Special Offer', status: 'Draft', sent: 0, rate: 0 },
            { name: 'Customer Feedback', status: 'Active', sent: 856, rate: 76 },
            { name: 'Event Reminder', status: 'Scheduled', sent: 0, rate: 0 },
          ].map((campaign, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                <Badge
                  className={
                    campaign.status === 'Active'
                      ? 'bg-green-100 text-green-700'
                      : campaign.status === 'Scheduled'
                      ? 'bg-blue-100 text-blue-700'
                      : campaign.status === 'Completed'
                      ? 'bg-gray-100 text-gray-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }
                >
                  {campaign.status}
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Messages Sent</span>
                  <span className="font-semibold">{campaign.sent}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Delivery Rate</span>
                  <span className="font-semibold text-green-600">{campaign.rate}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${campaign.rate}%` }}
                  ></div>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Details
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Files Section
  if (activeTab === 'files') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Media Library</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Upload className="w-4 h-4 mr-2" />
              Upload Files
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Total Files</div>
            <div className="text-2xl font-bold">248</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Images</div>
            <div className="text-2xl font-bold text-blue-600">156</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Documents</div>
            <div className="text-2xl font-bold text-green-600">78</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Videos</div>
            <div className="text-2xl font-bold text-purple-600">14</div>
          </Card>
        </div>

        <Card className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all">
                <img
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000000}?w=300&h=300&fit=crop`}
                  alt={`File ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                  <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    Select
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Compose Section
  if (activeTab === 'compose') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">Compose Message</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Recipients
                  </label>
                  <Input placeholder="Enter phone numbers or select contacts" />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Message Template
                  </label>
                  <select className="w-full h-10 px-3 border border-gray-300 rounded-lg">
                    <option>Select template...</option>
                    <option>Welcome Message</option>
                    <option>Order Confirmation</option>
                    <option>Payment Reminder</option>
                    <option>Custom Template</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Message Content
                  </label>
                  <Textarea
                    placeholder="Type your message here..."
                    rows={8}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="resize-none"
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-gray-500">{messageText.length} characters</span>
                    <span className="text-sm text-gray-500">Max: 4096</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1">
                    <Upload className="w-4 h-4 mr-2" />
                    Attach Media
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule
                  </Button>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button variant="outline" className="flex-1">
                    Save as Draft
                  </Button>
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Message Preview</h3>
              <div className="bg-green-50 rounded-lg p-4 min-h-[200px]">
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <p className="text-sm text-gray-700">
                    {messageText || 'Your message will appear here...'}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Messages Today</span>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Remaining Quota</span>
                  <span className="font-semibold text-green-600">49,976</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-semibold text-blue-600">98.5%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Extensions Section
  if (activeTab === 'extensions') {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <Users className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Contacts Management</h2>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search contacts..." className="pl-10" />
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Contact
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Total Contacts</div>
            <div className="text-2xl font-bold">1,248</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Active</div>
            <div className="text-2xl font-bold text-green-600">1,156</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Groups</div>
            <div className="text-2xl font-bold text-blue-600">24</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-gray-600 mb-1">Blocked</div>
            <div className="text-2xl font-bold text-red-600">12</div>
          </Card>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Group</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { name: 'Rajesh Kumar', phone: '+91 98765 43210', group: 'Premium', status: 'Active' },
                  { name: 'Priya Sharma', phone: '+91 98765 43211', group: 'Regular', status: 'Active' },
                  { name: 'Amit Patel', phone: '+91 98765 43212', group: 'VIP', status: 'Active' },
                  { name: 'Sneha Reddy', phone: '+91 98765 43213', group: 'Premium', status: 'Active' },
                  { name: 'Vikram Singh', phone: '+91 98765 43214', group: 'Regular', status: 'Inactive' },
                ].map((contact, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-sm font-medium text-blue-600">
                            {contact.name.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">{contact.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{contact.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className="bg-purple-100 text-purple-700">{contact.group}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge
                        className={
                          contact.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }
                      >
                        {contact.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    );
  }

  return null;
};

export default DashboardContent;