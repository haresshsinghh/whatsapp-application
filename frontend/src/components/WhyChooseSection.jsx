import React from 'react';
import { Building2, Users, Headphones } from 'lucide-react';

const WhyChooseSection = () => {
  const features = [
    {
      icon: Building2,
      title: 'Ideal for any business size',
      description: 'Our digital marketing platform is ideal for businesses of all sizes. From cost-effective solutions for small businesses to comprehensive tools for large enterprises, it accommodates a wide range of requirements.',
    },
    {
      icon: Users,
      title: 'User-friendly platform for beginners',
      description: 'The platform includes an intuitive design and straightforward dashboards. It has various resources, such as tutorials, webinars, and responsive customer support to ensure a smooth learning experience.',
    },
    {
      icon: Headphones,
      title: 'Our support is available to assist you',
      description: 'Our support services include 24/7 live chat for immediate help, email support for detailed inquiries and follow-ups, and a comprehensive knowledge base that offers a wealth of information and resources.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-600 mb-3 uppercase tracking-wide">Why Choose Us</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            Manage all your marketing through one centralized dashboard
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            It is the best solution for Individuals, Small or Large Companies, Software Companies, and Digital Marketers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop"
            alt="Team collaboration"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;