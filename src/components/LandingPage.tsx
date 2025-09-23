import React from 'react';
import { Star, Trophy, BarChart3 } from 'lucide-react';


interface LandingPageProps {
  onNavigate: (page: 'login' | 'register' | 'dashboard') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-24 h-24 bg-gradient-to-r from-indigo-400/20 to-blue-500/20 rounded-full top-[20%] left-[10%] animate-float"></div>
        <div className="absolute w-36 h-36 bg-gradient-to-r from-indigo-400/20 to-blue-500/20 rounded-full top-[60%] right-[15%] animate-float-delay-2"></div>
        <div className="absolute w-20 h-20 bg-gradient-to-r from-indigo-400/20 to-blue-500/20 rounded-full top-[40%] left-[80%] animate-float-delay-4"></div>
      </div>

      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-3 px-5 text-sm font-medium relative z-10">
        Sign up now for our Annual Plan: Pay for 12 months and enjoy the 13th month on us!
      </div>

      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 py-4 relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <div className="text-2xl font-bold">
            {/* <span className="text-emerald-500">BE</span>
            <span className="text-gray-800">AM</span> */}
            <img src="neev.avif" alt="Logo" width={200} height={200}  />

          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Who we serve</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Customers</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Partners</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors flex items-center">
              Neev AI Academy 
              <span className="ml-2 bg-indigo-600 text-white px-2 py-1 rounded-full text-xs">NEW</span>
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Resources</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Pricing</a>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('login')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-semibold transition-all duration-200 hover:transform hover:-translate-y-0.5"
            >
              Book a demo
            </button>
            <button
              onClick={() => onNavigate('login')}
              className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Log in
            </button>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Call us</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 text-center relative z-10">
        <div className="text-lg text-gray-600 mb-8 font-medium">
          Takeoff Software for Construction Estimators
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-10 leading-tight tracking-tight">
          Your Current Takeoff Software is<br/>
          Costing you <span className="text-indigo-600">Time</span> and <span className="text-blue-500">Money</span>.
        </h1>

        <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-12">
          Neev AI - the ONLY AI-based construction takeoff software that saves 90% time & boosts bids 2X, 
          with integrated bid tracking & GPT for quick plan-related answers.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
          <button
            onClick={() => onNavigate('register')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/25 flex items-center justify-center group"
          >
            Book a Demo
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button
            onClick={() => onNavigate('login')}
            className="bg-white/80 hover:bg-white text-indigo-600 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-indigo-600 font-semibold text-lg transition-all duration-200 hover:transform hover:-translate-y-1"
          >
            Free Guided Tour
          </button>
        </div>

        {/* Awards Section */}
        <div className="flex flex-wrap justify-center items-center gap-10 mt-10">
          {[
            { icon: Star, color: 'text-yellow-500' },
            { icon: Trophy, color: 'text-blue-500' },
            { icon: Star, color: 'text-yellow-500' },
            { icon: BarChart3, color: 'text-orange-500' },
            { icon: Star, color: 'text-yellow-500' },
            { icon: null, content: 'G', color: 'text-red-500' }
          ].map((item, index) => (
            <div
              key={index}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer"
            >
              {item.icon ? (
                <item.icon className={`w-6 h-6 ${item.color}`} />
              ) : (
                <span className={`text-xl font-bold ${item.color}`}>{item.content}</span>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Chat Widget */}
      <div className="fixed bottom-8 left-8 bg-indigo-600 text-white px-5 py-4 rounded-3xl shadow-xl hover:shadow-2xl cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-1 max-w-xs z-50">
        Hi there! What can I help you with today?
      </div>
    </div>
  );
};

export default LandingPage;