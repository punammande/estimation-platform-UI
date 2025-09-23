import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface RegisterPageProps {
  onNavigate: (page: 'landing' | 'login' | 'dashboard') => void;
  onLogin: (userData: { username: string; email?: string }) => void;
}

interface FormData {
  fullName: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate, onLogin }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (formData.fullName && formData.email && formData.username && formData.password) {
      onLogin({ username: formData.username, email: formData.email });
    } else {
      alert('Please fill in all fields');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Registration Form */}
      <div className="flex-1 bg-slate-50 flex flex-col justify-center items-center p-8">
        <div className="bg-white p-12 rounded-2xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-semibold text-gray-900 mb-10 text-center">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 hover:transform hover:-translate-y-0.5 mt-6"
            >
              Create Account
            </button>

            <div className="text-center">
              <span className="text-gray-600 text-sm">Already have an account? </span>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-indigo-600 hover:text-indigo-700 font-medium text-sm underline"
              >
                Login
              </button>
            </div>
          </form>

          <div className="text-center mt-6">
            <button
              onClick={() => onNavigate('landing')}
              className="text-gray-500 hover:text-gray-700 text-sm flex items-center justify-center mx-auto transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Welcome Message */}
      <div className="flex-1 bg-gradient-to-br from-emerald-600 to-green-700 flex flex-col justify-center items-start p-12 lg:p-20 text-white">
        <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
          Join Beam AI!
        </h1>
        <p className="text-xl opacity-90 leading-relaxed max-w-md">
          Create your account and start revolutionizing your construction takeoff process with AI-powered tools.
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;