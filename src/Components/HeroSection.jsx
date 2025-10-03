import React from 'react';
import { motion } from 'framer-motion';
import HeroImg from '../assets/heroimg-3.jpg';
import { useAppTranslation } from '../hooks/useTranslation';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate()

  const { t } = useAppTranslation(); // Use the translation hook

  // Animation variants (unchanged)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 5px 15px rgba(16, 185, 129, 0.4)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.98
    }
  };

  return (
    <div id='Home' className="min-h-screen flex items-center justify-center px-8 md:px-11 lg:px-11 py-25 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Text Content */}
        <motion.div 
          className="flex flex-col gap-6 items-center lg:items-start text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight"
            variants={itemVariants}
          >
            {t('hero.title')}{' '}
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              {t('hero.titleGradient')}
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl font-bold text-blue-500 flex flex-wrap justify-center lg:justify-start gap-2"
            variants={itemVariants}
          >
            {t('hero.byck', { returnObjects: true }).map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
              >
                {word}
              </motion.span>
            ))}
          </motion.p>
          
          <motion.div variants={itemVariants}>
            <motion.button 
              onClick={() => navigate('/login')}
              className="w-full lg:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {t('hero.button')}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Image Content */}
        <motion.div 
          className="flex justify-center lg:justify-end"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="relative"
            whileHover={{ 
              rotate: 1,
              transition: { duration: 0.5 }
            }}
          >
            <div className="absolute -inset-3 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-2xl opacity-20 blur-lg"></div>
            <motion.img 
              className="w-full max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl shadow-2xl relative"
              src={HeroImg} 
              alt={t('hero.imageAlt')} 
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;