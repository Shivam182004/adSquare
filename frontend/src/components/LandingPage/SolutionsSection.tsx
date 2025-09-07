import { Users, Building, Briefcase, CheckCircle, ArrowRight } from 'lucide-react';

export function SolutionsSection() {
  const solutions = [
    {
      icon: Users,
      title: 'For Advertisers',
      description: 'Launch targeted campaigns that reach your audience wherever they are, with full control over budget and performance.',
      features: ['Audience targeting', 'Budget optimization', 'Performance tracking', 'Creative management'],
      cta: 'Start Campaign'
    },
    {
      icon: Building,
      title: 'For Media Owners',
      description: 'Monetize your digital inventory with premium advertisers and maximize revenue through programmatic sales.',
      features: ['Inventory management', 'Revenue optimization', 'Demand partnerships', 'Analytics dashboard'],
      cta: 'Join as Partner'
    },
    {
      icon: Briefcase,
      title: 'For Agencies',
      description: 'Manage multiple client campaigns efficiently with our white-label solution and advanced reporting tools.',
      features: ['Multi-client management', 'White-label solution', 'Advanced reporting', 'API access'],
      cta: 'Contact Sales'
    }
  ];

    function scrollToSection(arg0: string): void {
        throw new Error('Function not implemented.');
    }

  return (
    <section id="solutions" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Solutions for Everyone
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're an advertiser, media owner, or agency, we have the right solution for your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <solution.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
              <p className="text-gray-600 mb-6">{solution.description}</p>
              <ul className="space-y-3 mb-8">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                {solution.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}