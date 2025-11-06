import React from 'react';
import { Star } from 'lucide-react';

const TrustedBrands = () => {
  const brands = [
    'https://logo.clearbit.com/microsoft.com',
    'https://logo.clearbit.com/google.com',
    'https://logo.clearbit.com/amazon.com',
    'https://logo.clearbit.com/apple.com',
    'https://logo.clearbit.com/facebook.com',
    'https://logo.clearbit.com/netflix.com',
    'https://logo.clearbit.com/spotify.com',
    'https://logo.clearbit.com/airbnb.com',
    'https://logo.clearbit.com/uber.com',
    'https://logo.clearbit.com/tesla.com',
  ];

  return (
    <div className="bg-white py-16 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Trusted by 20,000+ clients</h3>
          <div className="flex justify-center items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        {/* Infinite scroll animation */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {/* First set */}
            {brands.map((brand, index) => (
              <div
                key={`brand-1-${index}`}
                className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  className="h-12 w-auto object-contain"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/120x48?text=Brand${index + 1}`;
                  }}
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {brands.map((brand, index) => (
              <div
                key={`brand-2-${index}`}
                className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  className="h-12 w-auto object-contain"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/120x48?text=Brand${index + 1}`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default TrustedBrands;