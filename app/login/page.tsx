"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const AuthorSignInPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = () => {
    console.log('Form submitted:', { email, password, mode: activeTab });
    // show a small toast-like message (no OK button) then redirect
    setToast(`${activeTab === 'signin' ? 'Signing in' : 'Signing up'}...`);
    setTimeout(() => {
      setToast(null);
      router.push('/home');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl">
        {/* Logo and Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6">
            <svg 
              className="w-10 h-10 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-orange-600 mb-2">Author in Me</h1>
          <p className="text-gray-600 text-lg">Your professional writing companion</p>
        </div>

        {/* Sign In Card */}
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome</h2>
            <p className="text-gray-600">Sign in to your account or create a new one</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('signin')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                activeTab === 'signin'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                activeTab === 'signup'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Fields */}
          <div>
            {/* Email Field */}
            <div className="mb-6">
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Password Field */}
            <div className="mb-8">
              <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gray-700 text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all hover:shadow-lg"
            >
              {activeTab === 'signin' ? 'Sign In' : 'Sign Up'}
            </button>

            {/* Inline toast message (no OK) */}
            {toast && (
              <div className="mt-4 text-center text-sm text-white bg-gray-800 px-4 py-2 rounded-md mx-auto max-w-xs">
                {toast}
              </div>
            )}
          </div>

          {/* Additional Options */}
          {activeTab === 'signin' && (
            <div className="mt-6 text-center">
              <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                Forgot your password?
              </button>
            </div>
          )}
        </div>

        {/* Footer Text */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          {activeTab === 'signin' ? (
            <p>
              Don't have an account?{' '}
              <button
                onClick={() => setActiveTab('signup')}
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                Sign up for free
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                onClick={() => setActiveTab('signin')}
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorSignInPage;