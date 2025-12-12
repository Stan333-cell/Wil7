import { Check } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function Packages() {
  const packages = [
    {
      name: 'Basic Package',
      price: '$79',
      popular: false,
      features: [
        'Complete exterior wash',
        'Active foam application',
        'Drying and body protection',
        'Wheel degreasing',
        'Tire shine',
        'Quick interior vacuum'
      ]
    },
    {
      name: 'Premium Package',
      price: '$159',
      popular: true,
      features: [
        'Everything in Basic',
        'Complete interior cleaning',
        'Dashboard and plastic care',
        'Door seal and gasket dressing',
        'Interior/exterior glass cleaning',
        'Premium leather treatment',
        'Threshold cleaning'
      ]
    },
    {
      name: 'Ultimate Package',
      price: '$349',
      popular: false,
      features: [
        'Everything in Premium',
        'Injection-extraction seats',
        'Deep carpet cleaning',
        'Engine bay cleaning',
        'Light paint polish',
        'Windshield washer fluid',
        'Professional stain removal',
        'Interior ozone sanitization'
      ]
    }
  ];

  const { ref: packagesRef, visibleItems: packageVisibleItems } = useStaggeredScrollAnimation(packages.length, { threshold: 0.2 });

  return (
    <section id="packages" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(220, 38, 38, 0.1) 49%, rgba(220, 38, 38, 0.1) 51%, transparent 52%)`,
          backgroundSize: '20px 20px',
        }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">PACKAGES & PRICING</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              Customized Solutions For <span className="text-red-600">Every Vehicle</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-[#d1d1d1] text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed px-2">
              Choose the perfect package for your vehicle's needs. All prices include mobile service.
            </p>
          </AnimatedSection>
        </div>

        <div ref={packagesRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-700 cursor-pointer ${
                packageVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${
                pkg.popular
                  ? 'bg-gradient-to-b from-red-600/20 via-red-600/10 to-black/50 border-2 border-red-600 transform md:scale-105 shadow-2xl shadow-red-600/30 hover:scale-110 hover:-translate-y-3 hover:shadow-2xl hover:shadow-red-600/50'
                  : 'bg-black/50 glass-card border border-red-600/30 hover:border-red-600/70 hover:transform hover:scale-105 hover:-translate-y-3 card-shadow hover:card-shadow-hover'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {pkg.popular && (
                <>
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg z-30">
                    Most Popular
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent rounded-2xl pointer-events-none" />
                </>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl sm:text-5xl font-bold text-red-600">{pkg.price}</span>
                  <span className="text-gray-400 ml-2 text-sm sm:text-base">USD</span>
                </div>
                <p className="text-gray-500 text-xs sm:text-sm">starting from</p>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-300 text-sm sm:text-base">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:07375799265"
                className={`block w-full text-center py-4 sm:py-5 rounded-lg font-bold text-sm sm:text-base transition-all duration-300 relative overflow-hidden group ${
                  pkg.popular
                    ? 'bg-red-600 text-white hover:bg-red-700 transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-600/50'
                    : 'bg-zinc-900/50 text-red-600 border border-red-600/40 hover:bg-red-600 hover:text-white hover:shadow-lg hover:shadow-red-600/50'
                }`}
              >
                <span className="relative z-10">Book Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </a>
            </div>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={0}>
          <div className="mt-16 sm:mt-24 lg:mt-32 text-center max-w-3xl mx-auto px-4">
            <p className="text-[#d1d1d1] text-base sm:text-lg lg:text-xl mb-8 sm:mb-10 leading-relaxed">
              Every vehicle is unique. We offer a completely personalized care plan tailored to your specific needs.
            </p>
            <a
              href="tel:07375799265"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 sm:px-12 py-4 sm:py-6 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-600/50 relative overflow-hidden group"
            >
              <span className="relative z-10">Contact Us</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
