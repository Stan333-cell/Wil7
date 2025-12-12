import { Phone, Calendar, Car, Sparkles } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Phone className="w-12 h-12" />,
      number: '01',
      title: 'Tell Us What You Need',
      description: 'We listen to your requirements and find the perfect solution for your vehicle.'
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      number: '02',
      title: 'Choose When & Where',
      description: 'Set the date, time, and location that suits you. We come directly to you, at home or work.'
    },
    {
      icon: <Car className="w-12 h-12" />,
      number: '03',
      title: 'Relax',
      description: 'While we transform your car, you can focus on your tasks or simply relax.'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      number: '04',
      title: 'Enjoy the Results',
      description: 'Your car shines like new! Impeccable quality and satisfaction guaranteed.'
    }
  ];

  const { ref: stepsRef, visibleItems: stepVisibleItems } = useStaggeredScrollAnimation(steps.length, { threshold: 0.2 });

  return (
    <section id="how-it-works" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">HOW IT WORKS</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
              Simple. Fast. <span className="text-red-600">Professional.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-[#d1d1d1] text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
              Simple and transparent process. In 4 easy steps, your car will look impeccable.
            </p>
          </AnimatedSection>
        </div>

        <div ref={stepsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative bg-black/60 glass-card p-8 rounded-xl border border-red-600/30 hover:border-red-600/70 transition-all duration-700 hover:transform hover:-translate-y-3 card-shadow hover:card-shadow-hover group shimmer ${
                stepVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute -top-2 -right-0 text-7xl font-bold text-red-600/5 group-hover:text-red-600/10 transition-colors duration-300">
                {step.number}
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />

              <div className="relative z-10">
                <div className="text-red-600 mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {step.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-red-600 transition-colors duration-300">{step.title}</h3>

                <p className="text-[#d1d1d1] leading-relaxed group-hover:text-white transition-colors duration-300">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-red-600/30 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={0}>
          <div className="mt-24 text-center">
            <div className="inline-block glass-card border border-red-600/30 rounded-xl px-12 py-10 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1">
              <p className="text-[#d1d1d1] text-xl leading-relaxed">
                <span className="text-red-600 font-bold">No trips or queues</span>, we come to you!{' '}
                <span className="text-white font-semibold">Fast, convenient, and stress-free.</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
