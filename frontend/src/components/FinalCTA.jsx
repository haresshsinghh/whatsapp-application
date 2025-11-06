import React from 'react';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Push your brand to next level.
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
          Sign up with our community today, and let us take care of your digital marketing strategy with improved efficiency
        </p>
        <Link to="/signup">
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold rounded-xl shadow-2xl hover:scale-105 transition-all group"
          >
            Get started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>

        <div className="mt-16 pt-16 border-t border-blue-400">
          <p className="text-2xl font-bold text-white mb-6">
            Join over 5,000 happy customers who trust us to elevate their digital marketing efforts.
          </p>
          <p className="text-lg text-blue-100">
            You can get started in mere minutes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;