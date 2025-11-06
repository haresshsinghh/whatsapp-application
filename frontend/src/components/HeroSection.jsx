import React from 'react';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowDown, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-32 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600 font-medium">Start your business growth</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The simplest way to manage
            </h1>
            <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SUCCESSFUL DIGITAL MARKETING STRATEGY
              </span>
            </h2>

            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              Save time and effort with our automation features, and measure strategy effectiveness with real-time analytics and insights
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link to="#features">
                <Button
                  variant="outline"
                  className="px-8 py-6 text-lg border-2 border-gray-900 hover:bg-gray-50"
                >
                  Learn more
                </Button>
              </Link>
              <Link to="/login">
                <Button className="px-8 py-6 text-lg bg-blue-600 hover:bg-blue-700 text-white">
                  Get start now
                </Button>
              </Link>
            </div>

            <div className="flex items-center text-sm text-gray-600">
              <ArrowDown className="w-4 h-4 mr-2 animate-bounce" />
              No credit card required
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=600&fit=crop"
                alt="Digital Marketing Dashboard"
                className="w-full rounded-2xl shadow-2xl"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute top-8 -right-8 bg-white rounded-xl shadow-lg p-4 animate-pulse">
                <div className="text-sm text-gray-600 mb-1">Total Projects</div>
                <div className="text-3xl font-bold text-gray-900">38</div>
                <div className="text-xs text-gray-500">Views</div>
              </div>

              <div className="absolute bottom-8 -left-8 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Growth</div>
                    <div className="text-xl font-bold text-green-600">+24%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;