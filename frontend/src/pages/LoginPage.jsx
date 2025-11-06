import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Checkbox } from '../components/ui/checkbox';
import { toast } from '../hooks/use-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showCookieConsent, setShowCookieConsent] = useState(true);

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Mock authentication
    if (username && password) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('username', username);
      toast({
        title: "Login Successful!",
        description: "Welcome back to Xpress Digital",
      });
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } else {
      toast({
        title: "Error",
        description: "Please enter both username and password",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Section - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="inline-block mb-12">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">Xpressdigital</span>
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Login Form */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Login</h1>
            <p className="text-gray-600 mb-8">Sign In To Your Account</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Enter your username or email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-12 px-4 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div>
                <Input
                  type="password"
                  placeholder="Enter your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={setRememberMe}
                  />
                  <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" className="text-sm text-gray-700 hover:text-blue-600">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
              >
                LOGIN
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-blue-600 hover:underline font-medium">
                Sign Up
              </Link>
            </p>
          </div>

          {/* Footer Links */}
          <div className="mt-12 flex items-center justify-center space-x-4 text-sm text-gray-600">
            <Link to="/terms" className="hover:text-gray-900">Terms of Service</Link>
            <span>·</span>
            <Link to="/privacy" className="hover:text-gray-900">Privacy Policy</Link>
          </div>
        </div>
      </div>

      {/* Right Section - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-50 to-blue-50 items-center justify-center p-12 relative overflow-hidden">
        <div className="relative z-10">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=600&fit=crop"
            alt="Digital Marketing"
            className="w-full max-w-lg rounded-2xl shadow-2xl"
          />
          
          {/* Floating social icons */}
          <div className="absolute -top-8 -right-8 w-20 h-20 bg-purple-500 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
          <div className="absolute top-1/4 -left-12 w-16 h-16 bg-blue-500 rounded-full opacity-40 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
          <div className="absolute bottom-1/4 -right-10 w-12 h-12 bg-pink-500 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}></div>
        </div>

        {/* Bottom Text */}
        <div className="absolute bottom-12 left-12 right-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Utilize one app to{' '}
            <span className="text-blue-600">Achieve multiple Goals</span>
          </h2>
          <p className="text-gray-600">
            Maximize efficiency with our automation features, and measure the success of your strategy using real-time analytics and insights.
          </p>
        </div>
      </div>

      {/* Cookie Consent */}
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-6 z-50">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold mb-1">Cookies & Privacy</h3>
              <p className="text-sm text-gray-300">
                We use cookies to ensure that we give you the best experience on our website. By clicking Accept or continuing to use our site, you consent to our use of cookies and our privacy policy.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Button
                onClick={() => setShowCookieConsent(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                Accept cookies
              </Button>
              <Button
                onClick={() => setShowCookieConsent(false)}
                variant="outline"
                className="border-gray-400 text-gray-300 hover:bg-gray-700 px-6"
              >
                Customize cookies
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
