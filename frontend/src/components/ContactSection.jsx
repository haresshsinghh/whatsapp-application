import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, Plus, Download, Upload, Edit, Trash, Users } from 'lucide-react';

export const ContactsSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const contacts = [
    { id: 1, name: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh@example.com', group: 'Premium', status: 'Active' },
    { id: 2, name: 'Priya Sharma', phone: '+91 98765 43211', email: 'priya@example.com', group: 'Regular', status: 'Active' },
    { id: 3, name: 'Amit Patel', phone: '+91 98765 43212', email: 'amit@example.com', group: 'VIP', status: 'Active' },
    { id: 4, name: 'Sneha Reddy', phone: '+91 98765 43213', email: 'sneha@example.com', group: 'Premium', status: 'Active' },
    { id: 5, name: 'Vikram Singh', phone: '+91 98765 43214', email: 'vikram@example.com', group: 'Regular', status: 'Inactive' },
    { id: 6, name: 'Anita Desai', phone: '+91 98765 43215', email: 'anita@example.com', group: 'VIP', status: 'Active' },
    { id: 7, name: 'Rohan Gupta', phone: '+91 98765 43216', email: 'rohan@example.com', group: 'Premium', status: 'Active' },
    { id: 8, name: 'Kavita Iyer', phone: '+91 98765 43217', email: 'kavita@example.com', group: 'Regular', status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Contacts Management</h2>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Contact
          </Button>
        </div>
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

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search contacts by name, phone, or email..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select className="h-10 px-3 border border-gray-300 rounded-lg">
          <option>All Groups</option>
          <option>Premium</option>
          <option>VIP</option>
          <option>Regular</option>
        </select>
        <select className="h-10 px-3 border border-gray-300 rounded-lg">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Group</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-gray-50">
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{contact.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge className={
                      contact.group === 'VIP' ? 'bg-purple-100 text-purple-700' :
                      contact.group === 'Premium' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }>
                      {contact.group}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge className={
                      contact.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }>
                      {contact.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md p-6">
            <h3 className="text-lg font-semibold mb-4">Add New Contact</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Full Name</label>
                <Input placeholder="Enter full name" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Phone Number</label>
                <Input placeholder="+91 9876543210" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Email</label>
                <Input type="email" placeholder="email@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Group</label>
                <select className="w-full h-10 px-3 border border-gray-300 rounded-lg">
                  <option>Regular</option>
                  <option>Premium</option>
                  <option>VIP</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={() => setShowAddModal(false)}>
                  Add Contact
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
