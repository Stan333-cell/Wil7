import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const faqs = [
    {
      question: 'Do I need to provide water or electricity for mobile service?',
      answer: 'No! We bring everything we need including our own water supply and power. You just need to provide space for us to work.',
    },
    {
      question: 'How long does a typical detailing service take?',
      answer: 'Bronze packages take 2-3 hours, Silver packages 4-6 hours, and Gold packages can take a full day depending on the vehicle\'s condition. We never rush perfection.',
    },
    {
      question: 'What areas do you cover?',
      answer: 'We serve Southport and all surrounding areas including Formby, Ormskirk, and Preston. Contact us if you\'re unsure - we\'ll do our best to accommodate.',
    },
    {
      question: 'Can I watch while you work?',
      answer: 'Absolutely! Whether at our unit or mobile, you\'re welcome to watch the transformation. We love sharing our passion for detailing.',
    },
    {
      question: 'What if it rains on the day of my appointment?',
      answer: 'For mobile services in poor weather, we can reschedule or you can visit our covered unit. Your vehicle\'s protection is our priority.',
    },
    {
      question: 'Do you work on all vehicle types?',
      answer: 'Yes! From compact cars to luxury SUVs, classic cars to modern supercars - we have the expertise and equipment for all vehicles.',
    },
  ];

  return (
    <section ref={sectionRef} id="faq" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(220, 38, 38, 0.1) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }} />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">FAQ</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
            Frequently Asked
            <span className="bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent"> Questions</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] max-w-3xl mx-auto leading-relaxed px-2">
            Everything you need to know about our services
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-black/60 glass-card border border-red-600/30 rounded-xl overflow-hidden hover:border-red-600/70 transition-all duration-700 card-shadow hover:card-shadow-hover hover:-translate-y-1 shimmer ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-zinc-950/50 transition-colors duration-200 group"
              >
                <h3 className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4 group-hover:text-red-600 transition-colors duration-300">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 sm:w-6 sm:h-6 text-red-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-red-600/10">
                  <p className="text-[#d1d1d1] text-sm sm:text-base leading-relaxed pt-3 sm:pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
