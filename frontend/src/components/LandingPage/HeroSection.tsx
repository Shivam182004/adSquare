import { Play, Calendar, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function HeroSection() {
    const navigate = useNavigate();

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Target Audiences
              <span className="text-blue-600 block">Where They Are</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Data-driven, location-based advertising platform that connects brands with audiences across high-traffic physical and digital spaces. Reach the right people at the right place and time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate("/signup")}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Get Started
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Video
              </button>
            </div>
            
            {/* Live Metrics */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">2.4M+</div>
                <div className="text-sm text-gray-600">Daily Impressions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">97%</div>
                <div className="text-sm text-gray-600">Targeting Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">150+</div>
                <div className="text-sm text-gray-600">Active Campaigns</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-blue-600 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center text-white mb-2">
                  <span className="font-semibold">Campaign Performance</span>
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold text-white">+247%</div>
                <div className="text-blue-100 text-sm">vs last month</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">CTR</div>
                  <div className="text-white font-semibold">3.2%</div>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <div className="text-gray-400 text-xs mb-1">ROAS</div>
                  <div className="text-white font-semibold">4.8x</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}