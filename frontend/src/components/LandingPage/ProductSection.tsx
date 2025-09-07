import { Target, BarChart3, Globe, Zap } from 'lucide-react';

export function ProductSection() {
  const features = [
    {
      icon: Target,
      title: 'Precision Targeting',
      description: 'Advanced geofencing and demographic targeting to reach your ideal audience with pinpoint accuracy.'
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Live campaign performance tracking with detailed insights and actionable recommendations.'
    },
    {
      icon: Globe,
      title: 'Multi-Channel Reach',
      description: 'Seamlessly manage campaigns across billboards, digital signage, web, and mobile platforms.'
    },
    {
      icon: Zap,
      title: 'Programmatic Buying',
      description: 'Automated ad buying with real-time bidding for maximum efficiency and cost-effectiveness.'
    }
  ];

  return (
    <section id="product" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Platform Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to run successful location-based advertising campaigns across multiple channels.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}