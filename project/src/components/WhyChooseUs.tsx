import { CheckCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function WhyChooseUs() {
  const features = [
    'Premium products for exceptional results',
    'Team of specialists with extensive experience',
    'Advanced detailing techniques and equipment',
    '100% satisfaction guarantee',
    'Excellence in every detail',
    'We transform vehicles with precision and dedication'
  ];

  const statistics = [
    {
      number: '8+',
      label: 'Years Experience',
    },
    {
      number: '1000+',
      label: 'Happy Clients',
    },
    {
      number: '100%',
      label: 'Satisfaction',
    },
  ];

  const { ref: featuresRef, visibleItems: featureVisibleItems } = useStaggeredScrollAnimation(features.length, { threshold: 0.2 });
  const { ref: statsRef, visibleItems: statsVisibleItems } = useStaggeredScrollAnimation(statistics.length, { threshold: 0.2 });

  const handleLearnMore = () => {
    const contact = document.querySelector('#packages');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="why-choose-us" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(220, 38, 38, 0.1) 49%, rgba(220, 38, 38, 0.1) 51%, transparent 52%)`,
          backgroundSize: '20px 20px',
        }} />
      </div>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <div className="relative z-10">
            <AnimatedSection animation="fade-up" delay={0}>
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mb-6 sm:mb-8 lg:mb-10">
                <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[600px]">
                  <img
                    src="https://images.pexels.com/photos/3752834/pexels-photo-3752834.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Professional Detailing Process"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-2">
                  <span className="font-semibold text-black text-xs sm:text-sm">
                    Our Process
                  </span>
                </div>
              </div>
            </AnimatedSection>

            <div ref={statsRef} className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {statistics.map((stat, index) => (
                <div
                  key={index}
                  className={`bg-zinc-900/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 text-center card-shadow hover:card-shadow-hover border border-red-600/20 hover:border-red-600/60 transition-all duration-700 hover:-translate-y-2 ${
                    statsVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="font-bold text-lg sm:text-xl lg:text-2xl text-red-600 mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-xs sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <AnimatedSection animation="fade-up" delay={0}>
              <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">WHY CHOOSE US</p>
              <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 sm:mb-8 leading-tight text-white">
                It's not just car detailing.{' '}
                <span className="text-red-600">It's automotive artistry.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] mb-8 sm:mb-10 lg:mb-12 leading-relaxed">
                Wilson's Detailing was born from a passion for automobiles and the desire to deliver
                detailing services that exceed expectations. With a team of dedicated specialists
                and using the most advanced techniques in the industry, we transform
                every vehicle into a work of art.
              </p>
            </AnimatedSection>

            <div ref={featuresRef} className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 lg:mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-700 ${
                    featureVisibleItems[index] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-[#d1d1d1] text-sm sm:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <AnimatedSection animation="fade-up" delay={400}>
              <button
                onClick={handleLearnMore}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold px-10 py-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50 hover:scale-105 hover:-translate-y-1 text-sm sm:text-base relative overflow-hidden group"
              >
                <span className="relative z-10">View Our Packages</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
