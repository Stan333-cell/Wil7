import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToPackages = () => {
    const element = document.getElementById('packages');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1920')",
            }}
          />
        </div>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Southport's Premier
            <br />
            <span className="text-red-600">Detailing Specialists</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 tracking-wide font-light"
        >
          Mobile & Unit Based. Precision for the Obsessed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button
            onClick={scrollToPackages}
            className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-lg text-lg font-bold tracking-wide transition-all hover:shadow-2xl hover:shadow-red-600/50 transform hover:scale-105"
          >
            Get a Quote
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-full px-4"
      >
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-8 tracking-wide">
            We partner with these companies
          </p>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            <img
              src="/images/yianni.png"
              alt="Yiannimize"
              className="h-12 object-contain opacity-70 hover:opacity-100 transition-opacity"
            />
            <img
              src="/images/dubai.png"
              alt="Luxury Supercar Rental Dubai"
              className="h-12 object-contain opacity-70 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
