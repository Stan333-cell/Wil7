import { Phone, MapPin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-red-600/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
              WILSON'S <span className="text-red-600">DETAILING</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Southport's premier automotive detailing specialists.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-2">
              <a
                href="tel:07375799265"
                className="flex items-center text-gray-400 hover:text-red-600 transition-colors text-sm"
              >
                <Phone className="w-4 h-4 mr-2" />
                07375 799265
              </a>
              <div className="flex items-center text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                Southport
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">
              Follow
            </h4>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gray-400 hover:text-red-600 transition-colors text-sm"
            >
              <Instagram className="w-4 h-4 mr-2" />
              @wilsonsdetailing
            </a>
          </div>
        </div>

        <div className="border-t border-red-600/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © 2024 Wilson's Detailing. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Fully Insured</span>
            <span className="text-red-600/30">•</span>
            <span>Certified Detailers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
