import React from 'react';
import { Workflow, LineChart, Rocket, Target, Users2, Zap } from 'lucide-react';

const KeyAspectsSection = () => {
  const aspects = [
    {
      icon: Workflow,
      title: 'Make workflow smooth',
      description: "Think of automation as a dedicated marketing assistant who's always on the job, never taking a break or a day off.",
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop',
    },
    {
      icon: LineChart,
      title: 'Data-driven optimization',
      description: 'By providing valuable insights, marketing automation platforms facilitate data-driven planning for future campaigns.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    },
    {
      icon: Rocket,
      title: 'Expand your efforts',
      description: 'With business expansion comes greater marketing needs. It helps you amplify your efforts without expanding your team.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    },
    {
      icon: Target,
      title: 'Personalized Content Delivery',
      description: 'Boosts the effectiveness of your marketing efforts by reaching the right audience with the right content at the perfect time.',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
    },
    {
      icon: Users2,
      title: 'Support marketing team',
      description: 'It serves as an invaluable ally for marketers who drive results, enhance customer experiences of the modern marketing.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    },
    {
      icon: Zap,
      title: 'Automate boring tasks',
      description: 'Automation reduces the time spent on repetitive tasks, allowing marketers to focus on strategy and creativity.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-600 mb-3 uppercase tracking-wide">Key Aspects</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">Achieve more with less effort</h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            This effective tool is designed to simplify your workflow, boost operational efficiency, and enhance your marketing ROI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aspects.map((aspect, index) => {
            const Icon = aspect.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={aspect.image}
                    alt={aspect.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                    <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{aspect.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{aspect.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyAspectsSection;