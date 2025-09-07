import { Users } from 'lucide-react';

export function AboutSection() {
  const teamMembers = [
    { name: 'Uday Sharma', title: 'CEO & Founder' },
    { name: 'Sarhtak Sengar', title: 'Co-Founder' },
    { name: 'Arnav Jain', title: 'CTO' },
   
  ];

  const stats = [
    { value: '500+', label: 'Active Clients' },
    { value: '50+', label: 'Countries' },
    { value: '$100M+', label: 'Ad Spend Managed' },
    { value: '99.9%', label: 'Uptime' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Adsquare
            </h2>
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              Founded in 2020, Adsquare is the leading data-driven advertising platform that bridges the gap between physical and digital advertising spaces.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our mission is to democratize location-based advertising by providing advertisers with powerful targeting capabilities and media owners with premium demand, all through our cutting-edge programmatic platform.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Our Leadership Team</h3>
              <div className="space-y-4">
                {teamMembers.map((member, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{member.name}</div>
                      <div className="text-sm text-gray-600">{member.title}</div>
                      <div className="text-xs text-gray-500">{member.experience}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}