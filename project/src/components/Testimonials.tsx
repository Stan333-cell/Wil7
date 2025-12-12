import { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'James Thompson',
      location: 'Southport',
      rating: 5,
      text: 'Absolutely exceptional service. My M3 has never looked better. The attention to detail is incredible and the team really knows their craft.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Sarah Mitchell',
      location: 'Formby',
      rating: 5,
      text: 'Wilson\'s transformed my Range Rover. The ceramic coating is phenomenal - water beads off like magic. Highly recommend!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Michael Roberts',
      location: 'Ormskirk',
      rating: 5,
      text: 'Professional, reliable, and the results speak for themselves. The paint correction removed years of swirls. Looks brand new!',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(220, 38, 38, 0.1) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">TESTIMONIALS</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
            What Our
            <span className="bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent"> Clients Say</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] max-w-3xl mx-auto leading-relaxed px-2">
            Don't just take our word for it. Here's what our satisfied clients say about our work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`bg-black/60 glass-card rounded-2xl p-6 sm:p-8 card-shadow hover:card-shadow-hover border border-red-600/30 transition-all duration-1000 transform hover:scale-105 hover:-translate-y-3 hover:border-red-600/70 group shimmer ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="flex items-center mb-4 sm:mb-6 relative z-10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mr-3 sm:mr-4 border-2 border-red-600/30 group-hover:border-red-600/60 transition-all duration-300"
                />
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-white group-hover:text-red-600 transition-colors duration-300">{testimonial.name}</h4>
                  <p className="text-[#d1d1d1]/70 text-xs sm:text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex mb-3 sm:mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 fill-current" />
                ))}
              </div>

              <div className="relative z-10">
                <Quote className="absolute -top-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 text-red-600 opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                <p className="text-[#d1d1d1] text-sm sm:text-base leading-relaxed italic pl-4 sm:pl-6 group-hover:text-white transition-colors duration-300">
                  "{testimonial.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="inline-flex flex-col sm:flex-row items-center bg-black/50 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 card-shadow hover:card-shadow-hover border border-red-600/20 hover:border-red-600/40 transition-all duration-300 gap-2 sm:gap-0">
            <div className="flex items-center sm:mr-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-5 h-5 sm:w-6 sm:h-6 mr-2"
              />
              <span className="font-semibold text-white text-sm sm:text-base">Google Reviews</span>
            </div>
            <div className="flex items-center">
              <div className="flex mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-red-600 fill-current" />
                ))}
              </div>
              <span className="font-bold text-white text-sm sm:text-base">5.0</span>
              <span className="text-gray-400 ml-1 text-xs sm:text-sm">(50+ reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
