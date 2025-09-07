import { Building, Star } from 'lucide-react';

export function CaseStudiesSection() {
  const caseStudies = [
    {
      company: 'TechCorp',
      industry: 'Technology',
      result: '+340% ROI',
      description: 'Increased foot traffic to retail locations by targeting nearby mobile users during peak hours.',
      metrics: { impressions: '2.1M', ctr: '4.2%', conversions: '12.3K' }
    },
    {
      company: 'Fashion Brand',
      industry: 'Retail',
      result: '+180% Sales',
      description: 'Boosted online sales with location-based retargeting campaigns across digital billboards.',
      metrics: { impressions: '1.8M', ctr: '3.8%', conversions: '8.9K' }
    },
    {
      company: 'Restaurant Chain',
      industry: 'Food & Beverage',
      result: '+95% Visits',
      description: 'Drove restaurant visits with geo-targeted campaigns during lunch and dinner hours.',
      metrics: { impressions: '3.2M', ctr: '5.1%', conversions: '15.7K' }
    }
  ];

  const brands = ['TechCorp', 'InnovateCo', 'GlobalBrand', 'StartupXYZ', 'Enterprise Inc'];

  return (
    <section id="case-studies" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how leading brands achieve exceptional results with our platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Building className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{study.company}</div>
                  <div className="text-sm text-gray-600">{study.industry}</div>
                </div>
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-3">{study.result}</div>
              <p className="text-gray-600 mb-4">{study.description}</p>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{study.metrics.impressions}</div>
                  <div className="text-xs text-gray-600">Impressions</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{study.metrics.ctr}</div>
                  <div className="text-xs text-gray-600">CTR</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">{study.metrics.conversions}</div>
                  <div className="text-xs text-gray-600">Conversions</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-8">Trusted by Leading Brands</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {brands.map((brand, index) => (
              <div key={index} className="text-xl font-bold text-gray-400 hover:text-gray-600 transition-colors">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}