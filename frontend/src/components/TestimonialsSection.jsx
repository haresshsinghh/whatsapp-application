import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Michael Smith',
      role: 'Digital Marketing Manager',
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      text: 'The interface is user-friendly, making it easy for even beginners to navigate. Highly recommend it for any business serious about scaling their online presence!',
      rating: 5,
    },
    {
      name: 'Emily Johnson',
      role: 'SEO Specialist',
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      text: 'Switching to this platform was the best decision we made this year. Our ROI has seen a 40% increase. A must-have tool for any digital marketer.',
      rating: 5,
    },
    {
      name: 'Samantha Brown',
      role: 'Social Media Strategist',
      image: 'https://randomuser.me/api/portraits/women/3.jpg',
      text: 'This platform offers everything we need in one place. The integration capabilities with other software we use are seamless, saving us time and effort.',
      rating: 5,
    },
    {
      name: 'David Lee',
      role: 'Content Marketing Coordinator',
      image: 'https://randomuser.me/api/portraits/men/4.jpg',
      text: "We've tried several digital marketing platforms over the years, but this one stands out. The ability to track customer journeys and segment audiences has allowed us to personalize our messaging like never before.",
      rating: 5,
    },
    {
      name: 'Jessica Taylor',
      role: 'PPC Campaign Manager',
      image: 'https://randomuser.me/api/portraits/women/5.jpg',
      text: 'The variety of features available on this platform is impressive. From detailed analytics to customizable dashboards, it has everything a digital marketer could ask for. What sets it apart, though, is the exceptional customer support.',
      rating: 5,
    },
    {
      name: 'Andrew Clark',
      role: 'Marketing Automation Specialist',
      image: 'https://randomuser.me/api/portraits/men/6.jpg',
      text: 'Finding a cost-effective yet powerful digital marketing platform was challenging as a small business owner until we discovered this one. The platform has helped us expand our reach and engage with our audience more effectively. Highly recommend!',
      rating: 5,
    },
  ];

  const itemsPerView = 3;
  const maxIndex = Math.ceil(testimonials.length / itemsPerView) - 1;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-blue-600 mb-3 uppercase tracking-wide">What our clients say</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            Our clients praise us for our great results
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            personable service and expert knowledge. Here are what just a few of them had to say.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full md:w-1/3 flex-shrink-0 px-4"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg h-full flex flex-col">
                    <div className="flex space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 flex-grow leading-relaxed">{testimonial.text}</p>
                    <div className="flex items-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <Button
              onClick={handlePrev}
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-2 border-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex space-x-2">
              {[...Array(maxIndex + 1)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentIndex === index ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <Button
              onClick={handleNext}
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full border-2 border-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center mt-8 space-x-4">
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(Math.floor(index / itemsPerView))}
              className="w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-blue-600 transition-all"
            >
              <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;