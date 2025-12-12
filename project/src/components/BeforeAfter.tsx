import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const gallery = [
    {
      before: 'https://images.pexels.com/photos/1626516/pexels-photo-1626516.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Premium Interior Cleaning',
      description: 'Deep vacuuming, upholstery cleaning & leather conditioning'
    },
    {
      before: 'https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/6873871/pexels-photo-6873871.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Complete Exterior Detailing',
      description: 'Full wash, polish and paint protection application'
    },
    {
      before: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Wheel & Tyre Care',
      description: 'Professional degreasing and protection application'
    }
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
    setSliderPosition(50);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    setSliderPosition(50);
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setSliderPosition(50);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const scrollToGallery = () => {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentImage = gallery[activeIndex];

  return (
    <section id="before-after" className="relative py-24 bg-[#0b0b0b] overflow-hidden radial-glow">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-red-600 mb-6 font-semibold">GALLERY</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 px-4 text-white leading-tight">
              See The <span className="text-red-600">Transformation</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-base sm:text-lg lg:text-xl text-[#d1d1d1] max-w-3xl mx-auto mt-6 mb-16 px-4 leading-relaxed">
              Discover the spectacular difference made by our detailing experts. Drag the slider to see before and after.
            </p>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="fade-up" delay={0}>
          <div className="max-w-5xl mx-auto mb-20">
          <div className="relative glass-card rounded-2xl sm:rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover border border-red-600/30 transition-all duration-300 hover:border-red-600/50">
            <div
              ref={containerRef}
              className="relative h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[500px] cursor-ew-resize select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="absolute inset-0">
                <img
                  src={currentImage.before}
                  alt="Before"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-gray-800/90 backdrop-blur-md rounded-full px-3 py-1 sm:px-4 sm:py-2 shadow-lg">
                  <span className="font-bold text-white text-xs sm:text-sm">BEFORE</span>
                </div>
              </div>

              <div
                className="absolute inset-0 overflow-hidden shadow-2xl"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentImage.after}
                  alt="After"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 bg-red-600/90 backdrop-blur-md rounded-full px-3 py-1 sm:px-4 sm:py-2 shadow-lg">
                  <span className="font-bold text-white text-xs sm:text-sm">AFTER</span>
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform duration-200">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-red-600 rounded-full flex items-center justify-center">
                    <div className="flex space-x-0.5">
                      <div className="w-0.5 h-2 sm:h-2.5 lg:h-3 bg-white rounded-full"></div>
                      <div className="w-0.5 h-2 sm:h-2.5 lg:h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-md rounded-full px-3 sm:px-4 lg:px-6 py-1 sm:py-2 shadow-lg">
                <span className="text-white text-xs sm:text-sm">← Drag to compare →</span>
              </div>

              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-3 lg:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full p-2 sm:p-2.5 lg:p-3 transition-all duration-200 z-20 shadow-lg hover:shadow-red-600/50"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-3 lg:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full p-2 sm:p-2.5 lg:p-3 transition-all duration-200 z-20 shadow-lg hover:shadow-red-600/50"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              </button>
            </div>

            <div className="p-4 sm:p-6 text-center">
              <h3 className="font-bold text-lg sm:text-xl text-white mb-2">
                {currentImage.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">
                {currentImage.description}
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-4 sm:mt-6 space-x-2">
            {gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
                  index === activeIndex ? 'bg-red-600 scale-125' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={scrollToGallery}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50 hover:scale-105 text-sm sm:text-base relative overflow-hidden group"
            >
              <span className="relative z-10">View Full Gallery</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
          </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
