import { Car, Sparkles, Droplets, Armchair, Wrench, Gauge } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'RIM DEGREASING',
      subtitle: 'Clean & Shiny Rims',
      description: 'Professional degreasing, tire shine, and dressing application for an impeccable look',
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Droplets,
      title: 'COMPLETE EXTERIOR WASH',
      subtitle: 'Clean & Protected Exterior',
      description: 'Active foam, gentle cleaning, rapid drying, and protective solutions for your vehicle',
      image: 'https://images.pexels.com/photos/3938330/pexels-photo-3938330.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Car,
      title: 'COMPLETE INTERIOR CLEANING',
      subtitle: 'Fully Cared Interior',
      description: 'Complete vacuuming, dashboard cleaning, plastics, floor mats, seats, and windows for fresh air',
      image: 'https://images.pexels.com/photos/3945622/pexels-photo-3945622.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Armchair,
      title: 'PREMIUM LEATHER TREATMENT',
      subtitle: 'Leather Like New',
      description: 'Cleaning and hydration with premium products to restore and rejuvenate leather surfaces',
      image: 'https://images.pexels.com/photos/3945686/pexels-photo-3945686.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Car,
      title: 'UPHOLSTERY INJECTION-EXTRACTION',
      subtitle: 'Deep Cleaning',
      description: 'Professional deep cleaning for fabric seats, carpets, and floor mats using extraction method',
      image: 'https://images.pexels.com/photos/3945681/pexels-photo-3945681.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      icon: Wrench,
      title: 'ENGINE COMPARTMENT CLEANING',
      subtitle: 'Impeccable Engine',
      description: 'Professional cleaning of the engine compartment for a showroom-fresh appearance under the hood',
      image: 'https://images.pexels.com/photos/3945684/pexels-photo-3945684.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const handleBookService = (serviceName: string) => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+1-555-0123';
    } else {
      navigator.clipboard.writeText('+1 (555) 0123');
      alert(`Phone number copied for ${serviceName}!`);
    }
  };

  const { ref: servicesRef, visibleItems: serviceVisibleItems } = useStaggeredScrollAnimation(services.length, { threshold: 0.1 });

  return (
    <section id="services" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(220, 38, 38, 0.1) 2px, rgba(220, 38, 38, 0.1) 4px)`,
        }} />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">OUR SERVICES</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 px-4 text-white leading-tight">
              Premium Car <span className="text-red-600">Detailing</span> Services
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] max-w-3xl mx-auto mt-6 px-4 leading-relaxed">
              We offer comprehensive auto detailing services to restore your vehicle to showroom standards
            </p>
          </AnimatedSection>
        </div>

        <div ref={servicesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className={`relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-2xl overflow-hidden group cursor-pointer card-shadow hover:card-shadow-hover transition-all duration-700 hover:scale-105 hover:-translate-y-3 glass-card shimmer ${
                  serviceVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => handleBookService(service.title)}
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20 group-hover:from-black/75 group-hover:via-black/40 group-hover:to-black/10 transition-all duration-500"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-red-600/10 via-transparent to-transparent"></div>
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-red-600/20 backdrop-blur-sm rounded-full">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                    </div>
                  </div>

                  <div className="mb-2">
                    <h3 className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-medium text-red-600 text-sm sm:text-base lg:text-lg">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-red-600 font-medium text-xs sm:text-sm">
                      Learn More
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border border-red-600/20 group-hover:border-red-600/80 rounded-2xl transition-all duration-300 group-hover:glow-gold"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
