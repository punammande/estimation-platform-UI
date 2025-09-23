import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: 'landing' | 'register' | 'dashboard') => void;
  onLogin: (userData: { username: string; email?: string }) => void;
}

interface FormData {
  username: string;
  password: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate, onLogin }) => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.username && formData.password) {
      onLogin({ username: formData.username });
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
      {/* Left Side - Blue Welcome Section */}
      <div className="flex-1 bg-gradient-to-br from-indigo-600 to-blue-700 flex flex-col justify-center items-start p-12 lg:p-20 text-white">
        <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
          Welcome Back!
        </h1>
        <p className="text-xl opacity-90 leading-relaxed max-w-md">
          Sign in to access your dashboard, manage projects, and stay ahead.
        </p>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 bg-slate-50 flex flex-col justify-center items-center p-8">
        <div className="bg-white p-12 rounded-2xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-semibold text-gray-900 mb-10 text-center">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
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
                placeholder="Enter your password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 hover:transform hover:-translate-y-0.5"
            >
              Login
            </button>

            <div className="text-center">
              <span className="text-gray-600 text-sm">Don't have an account? </span>
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="text-indigo-600 hover:text-indigo-700 font-medium text-sm underline"
              >
                Register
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
    </div>
  );
};

export default LoginPage;