import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="1Kliq" className="h-10" />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">Home</Link>
            <div className="relative group">
              <button className="flex items-center text-gray-900 hover:text-blue-600 font-medium transition-colors">
                Platforms
                <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">WhatsApp</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Email Marketing</a>
                <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">SMS Marketing</a>
              </div>
            </div>
            <Link to="/pricing" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">Pricing</Link>
            <Link to="/faqs" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">FAQs</Link>
            <Link to="/blogs" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">Blogs</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login">
              <Button variant="ghost" className="text-gray-900 hover:text-blue-600">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6">Sign Up</Button>
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" className="block text-gray-900 hover:text-blue-600 font-medium">Home</Link>
            <Link to="/pricing" className="block text-gray-900 hover:text-blue-600 font-medium">Pricing</Link>
            <Link to="/faqs" className="block text-gray-900 hover:text-blue-600 font-medium">FAQs</Link>
            <Link to="/blogs" className="block text-gray-900 hover:text-blue-600 font-medium">Blogs</Link>
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <Link to="/login" className="block">
                <Button variant="outline" className="w-full">Login</Button>
              </Link>
              <Link to="/signup" className="block">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;