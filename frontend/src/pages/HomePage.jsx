import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import TrustedBrands from '../components/TrustedBrands';
import BenefitsSection from '../components/BenefitsSection';
import WhyChooseSection from '../components/WhyChooseSection';
import KeyAspectsSection from '../components/KeyAspectsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <TrustedBrands />
      <BenefitsSection />
      <WhyChooseSection />
      <KeyAspectsSection />
      <TestimonialsSection />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default HomePage;
