import { Users, Star } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Adsquare revolutionized our advertising strategy. The targeting precision is unmatched, and we've seen a 300% increase in qualified leads.",
      author: "Sarah Johnson",
      title: "Marketing Director",
      company: "TechCorp",
      rating: 5
    },
    {
      quote: "The platform's ease of use and powerful analytics have made managing our campaigns a breeze. ROI increased by 240% in just 3 months.",
      author: "Michael Chen",
      title: "Digital Marketing Manager",
      company: "Fashion Brand",
      rating: 5
    },
    {
      quote: "As a media owner, Adsquare has helped us maximize our inventory value. Revenue increased by 180% with their programmatic platform.",
      author: "Emily Rodriguez",
      title: "Operations Manager",
      company: "Digital Networks",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-white mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-blue-100 text-sm">{testimonial.title}, {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}