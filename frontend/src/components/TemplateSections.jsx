import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Square, List, Plus, Edit, Trash } from 'lucide-react';

export const ButtonTemplateSection = () => {
  const [templates, setTemplates] = useState([
    { id: 1, name: 'Welcome Message', buttons: ['Get Started', 'Learn More', 'Contact Us'] },
    { id: 2, name: 'Order Confirmation', buttons: ['Track Order', 'Cancel Order', 'Support'] },
    { id: 3, name: 'Product Inquiry', buttons: ['View Details', 'Buy Now', 'Compare'] },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Button Template</h2>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Create New Template
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {templates.map((template) => (
          <Card key={template.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{template.name}</h3>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 mb-3">Interactive Buttons:</p>
              {template.buttons.map((button, idx) => (
                <div key={idx} className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <Square className="w-4 h-4 mr-2 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">{button}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Create New Button Template</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Template Name</label>
            <Input placeholder="Enter template name" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Message Content</label>
            <Textarea placeholder="Enter your message content..." rows={4} />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Buttons (Max 3)</label>
            <div className="space-y-2">
              <Input placeholder="Button 1 text" />
              <Input placeholder="Button 2 text" />
              <Input placeholder="Button 3 text" />
            </div>
          </div>
          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>
      </Card>
    </div>
  );
};

export const ListTemplateSection = () => {
  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: 'Product Catalog',
      sections: [
        { title: 'Electronics', items: ['Phones', 'Laptops', 'Tablets'] },
        { title: 'Clothing', items: ['Shirts', 'Pants', 'Shoes'] },
      ],
    },
    {
      id: 2,
      name: 'Services Menu',
      sections: [
        { title: 'Consulting', items: ['Business', 'Tech', 'Marketing'] },
        { title: 'Development', items: ['Web', 'Mobile', 'Desktop'] },
      ],
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">List Message Template</h2>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Create New List
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {templates.map((template) => (
          <Card key={template.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{template.name}</h3>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-3">
              {template.sections.map((section, idx) => (
                <div key={idx} className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-medium text-sm text-gray-900 mb-2">{section.title}</h4>
                  <div className="space-y-1">
                    {section.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-center text-sm text-gray-600">
                        <List className="w-3 h-3 mr-2 text-purple-600" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Create New List Template</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Template Name</label>
            <Input placeholder="Enter template name" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Header Message</label>
            <Input placeholder="Choose from our catalog" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Button Text</label>
            <Input placeholder="View Options" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">List Sections</label>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg">
                <Input placeholder="Section Title" className="mb-2" />
                <Textarea placeholder="List items (one per line)" rows={3} />
              </div>
              <Button variant="outline" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Another Section
              </Button>
            </div>
          </div>
          <Button className="w-full bg-purple-600 hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Create List Template
          </Button>
        </div>
      </Card>
    </div>
  );
};
