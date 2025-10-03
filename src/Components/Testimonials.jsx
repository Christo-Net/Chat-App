import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppTranslation } from '../hooks/useTranslation';

const Testimonials = () => {
  const { t } = useAppTranslation();
  const [activeCard, setActiveCard] = useState(0);
  const containerRef = useRef(null);
  const [containerDimensions, setContainerDimensions] = useState({ width: 0, height: 0 });

  // Update container dimensions on resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setContainerDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechSolutions Inc.",
      content: "BYCK transformed how we communicate with our customers. The AI quick replies save us hours each day, and the video calling feature has helped us build stronger relationships with our clients.",
      avatar: "👩‍💼"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Small Business Owner",
      content: "As a small business owner, I don't have a large support team. BYCK's automation features allow me to provide timely responses to my customers without being available 24/7.",
      avatar: "👨‍💼"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "E-commerce Manager",
      content: "The end-to-end encryption gives me peace of mind when discussing sensitive business matters. BYCK strikes the perfect balance between convenience and security.",
      avatar: "👩‍🎓"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Customer Support Director",
      content: "Our customer satisfaction scores increased by 35% after implementing BYCK. The seamless integration and intuitive interface made training our team a breeze.",
      avatar: "👨‍💻"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      role: "Freelance Consultant",
      content: "I love how BYCK helps me maintain a professional image even when I'm on the go. The mobile experience is just as smooth as the desktop version.",
      avatar: "👩‍⚖️"
    }
  ];

  // Calculate card positions in the stack
  const calculateCardStyle = (index) => {
    const total = testimonials.length;
    const position = (index - activeCard + total) % total;
    
    if (position === 0) {
      // Active card
      return {
        zIndex: total,
        scale: 1,
        y: 0,
        x: 0,
        rotate: 0,
        opacity: 1,
        filter: "blur(0px)"
      };
    } else if (position === 1) {
      // Next card
      return {
        zIndex: total - 1,
        scale: 0.9,
        y: -20,
        x: 0,
        rotate: 0,
        opacity: 0.9,
        filter: "blur(1px)"
      };
    } else if (position === 2) {
      // Second next card
      return {
        zIndex: total - 2,
        scale: 0.85,
        y: -40,
        x: 0,
        rotate: 0,
        opacity: 0.8,
        filter: "blur(2px)"
      };
    } else {
      // Other cards
      return {
        zIndex: total - position,
        scale: 0.8,
        y: -60,
        x: 0,
        rotate: 0,
        opacity: 0,
        filter: "blur(4px)"
      };
    }
  };

  // Handle next card
  const nextCard = () => {
    setActiveCard((prev) => (prev + 1) % testimonials.length);
  };

  // Handle previous card
  const prevCard = () => {
    setActiveCard((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Handle direct card selection
  const goToCard = (index) => {
    setActiveCard(index);
  };

  return (
    <div id='Testimonials' className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('testimonial.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('testimonial.subtitle')}
          </p>
        </motion.div>

        {/* Card Stack Container */}
        <div 
          ref={containerRef}
          className="relative h-96 md:h-[500px] w-full max-w-4xl mx-auto mb-16"
        >
          {testimonials.map((testimonial, index) => {
            const style = calculateCardStyle(index);
            
            return (
              <motion.div
                key={testimonial.id}
                className="absolute inset-0 bg-white rounded-3xl shadow-xl p-6 md:p-8 cursor-pointer"
                style={{
                  zIndex: style.zIndex,
                }}
                initial={false}
                animate={{
                  scale: style.scale,
                  y: style.y,
                  x: style.x,
                  rotate: style.rotate,
                  opacity: style.opacity,
                  filter: style.filter,
                }}
                transition={{
                  type: "spring",
                  damping: 25,
                  stiffness: 200,
                }}
                onClick={() => goToCard(index)}
                whileHover={{
                  scale: index === activeCard ? 1.02 : style.scale + 0.05,
                }}
              >
                <div className="h-full flex flex-col justify-between">
                  {/* Quote icon */}
                  <div className="text-8xl text-blue-500 opacity-80 mb-4">"</div>
                  
                  {/* Testimonial content */}
                  <p className="text-lg md:text-xl text-gray-700 mb-6 flex-1">
                    {testimonial.content}
                  </p>
                  
                  {/* Author info */}
                  <div className="flex items-center">
                    <div className="text-3xl mr-4">{testimonial.avatar}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                      <p className="text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <motion.div 
          className="flex justify-center items-center space-x-4 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <button
            onClick={prevCard}
            className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            aria-label="Previous testimonial"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Indicator dots */}
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToCard(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeCard ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          
          <button
            onClick={nextCard}
            className="p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
            aria-label="Next testimonial"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">95%</div>
            <div className="text-gray-600">Customer Satisfaction</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">10K+</div>
            <div className="text-gray-600">Active Users</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">85%</div>
            <div className="text-gray-600">Faster Response Time</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-600">Support Available</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;