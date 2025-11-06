import React from 'react';
import { DollarSign, TrendingUp, Zap, BarChart3, Layers, Eye } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Cost Reduction',
      description: 'Rather than navigating the complexity of multiple subscriptions, you can benefit from a unified structure. Additionally, the burden of managing several vendors is greatly reduced, simplifying budget planning.',
    },
    {
      icon: TrendingUp,
      title: 'Increased Productivity',
      description: 'Excessive use of applications can diminish productivity. Switching tasks between multiple apps consumes time and can lead to frustration within a digital marketing workflow.',
    },
    {
      icon: Zap,
      title: 'Seamless Integration',
      description: 'An all-in-one software solution stands out for its seamless integration, streamlining setup and reducing the likelihood of encountering unexpected software conflicts in the future.',
    },
    {
      icon: Eye,
      title: 'Better insights',
      description: 'By leveraging a contemporary data platform, you can access real-time operational insights that empower swift, informed decision-making, enabling proactive rather than reactive strategies.',
    },
    {
      icon: BarChart3,
      title: 'Increased Productivity',
      description: 'Excessive use of applications can diminish productivity. Switching tasks between multiple apps consumes time and can lead to frustration within a digital marketing workflow.',
    },
    {
      icon: Layers,
      title: 'Seamless Integration',
      description: 'An all-in-one software solution stands out for its seamless integration, streamlining setup and reducing the likelihood of encountering unexpected software conflicts in the future.',
    },
  ];

  return (
    <section className="py-20 bg-white" id="benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-600 mb-3 uppercase tracking-wide">Benefits</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">We understand what you need</h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer a complete suite of solutions carefully designed to meet your unique business needs, bringing everything together in one cohesive and user-friendly platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-600 transition-colors">
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h4>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;