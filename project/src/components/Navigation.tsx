import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white tracking-wide">
              WILSON'S <span className="text-red-600">DETAILING</span>
            </h1>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-gray-300 hover:text-white transition-colors font-medium tracking-wide"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-white transition-colors font-medium tracking-wide"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-gray-300 hover:text-white transition-colors font-medium tracking-wide"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-gray-300 hover:text-white transition-colors font-medium tracking-wide"
            >
              Reviews
            </button>
            <a
              href="tel:07375799265"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold tracking-wide transition-all hover:shadow-lg hover:shadow-red-600/50 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-md"
          >
            <div className="px-4 py-4 space-y-4">
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium tracking-wide py-2"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium tracking-wide py-2"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('packages')}
                className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium tracking-wide py-2"
              >
                Packages
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="block w-full text-left text-gray-300 hover:text-white transition-colors font-medium tracking-wide py-2"
              >
                Reviews
              </button>
              <a
                href="tel:07375799265"
                className="block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold tracking-wide transition-all text-center"
              >
                <Phone className="w-4 h-4 inline mr-2" />
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
