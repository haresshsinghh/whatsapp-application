import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [platformsOpen, setPlatformsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">Xpressdigital</span>
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">
              Home
            </Link>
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
            <Link to="/pricing" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">
              Pricing
            </Link>
            <Link to="/faqs" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">
              FAQs
            </Link>
            <Link to="/blogs" className="text-gray-900 hover:text-blue-600 font-medium transition-colors">
              Blogs
            </Link>
          </div>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login">
              <Button variant="ghost" className="text-gray-900 hover:text-blue-600">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" className="block text-gray-900 hover:text-blue-600 font-medium">
              Home
            </Link>
            <button
              onClick={() => setPlatformsOpen(!platformsOpen)}
              className="flex items-center justify-between w-full text-gray-900 hover:text-blue-600 font-medium"
            >
              Platforms
              <ChevronDown className={`w-4 h-4 transition-transform ${platformsOpen ? 'rotate-180' : ''}`} />
            </button>
            {platformsOpen && (
              <div className="pl-4 space-y-2">
                <a href="#" className="block text-gray-700 hover:text-blue-600">WhatsApp</a>
                <a href="#" className="block text-gray-700 hover:text-blue-600">Email Marketing</a>
                <a href="#" className="block text-gray-700 hover:text-blue-600">SMS Marketing</a>
              </div>
            )}
            <Link to="/pricing" className="block text-gray-900 hover:text-blue-600 font-medium">
              Pricing
            </Link>
            <Link to="/faqs" className="block text-gray-900 hover:text-blue-600 font-medium">
              FAQs
            </Link>
            <Link to="/blogs" className="block text-gray-900 hover:text-blue-600 font-medium">
              Blogs
            </Link>
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <Link to="/login" className="block">
                <Button variant="outline" className="w-full">
                  Login
                </Button>
              </Link>
              <Link to="/signup" className="block">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
