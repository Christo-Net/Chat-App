import React from 'react';
import { motion } from 'framer-motion';
import { useAppTranslation } from '../hooks/useTranslation';
import ChatAreaImg from '../assets/chatArea.png';
import VideoCall from '../assets/videocall.mp4';
import { useNavigate } from 'react-router-dom';

const Features = () => {
  const navigate = useNavigate()

  const { t } = useAppTranslation();

  // Animation variants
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

  const cardVariants = {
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
      boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.1)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.98
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  return (
    <div id='Features' className='grid items-center'>
      {/* Features Section */}
      <motion.div 
        className='grid justify-center items-center gap-8 md:gap-15 px-4 sm:px-6 md:px-11 py-16 md:py-24 lg:py-32 bg-gray-200'
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div 
          className='text-2xl sm:text-3xl font-bold flex justify-center text-center px-4'
          variants={itemVariants}
        >
          <h2>{t('features.title')}</h2>     
        </motion.div>
        
        <motion.div 
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-6 md:gap-8 lg:gap-15 w-full max-w-7xl mx-auto px-4'
          variants={containerVariants}
        >
          {/* End-to-End Encryption Card */}
          <motion.div 
            className='flex flex-col items-center bg-white rounded-3xl shadow-2xl p-5 w-full max-w-xs md:max-w-sm lg:max-w-md h-72'
            variants={cardVariants}
            whileHover="hover"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-3 md:p-4 rounded-full flex justify-center items-center">
                <span className="fas fa-key text-blue-600 text-xl md:text-2xl"></span>
              </div>
            </div>
            <h3 className='font-bold text-lg mb-2 text-center'>{t('features.encryption.title')}</h3>
            <p className='text-gray-600 text-center text-sm md:text-base'>{t('features.encryption.description')}</p>
          </motion.div>  

          {/* Enhanced Video Chatting Card */}
          <motion.div 
            className='flex flex-col items-center bg-white rounded-3xl shadow-2xl p-5 w-full max-w-xs md:max-w-sm lg:max-w-md h-72'
            variants={cardVariants}
            whileHover="hover"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 md:p-4 rounded-full flex justify-center items-center">
                <span className="fas fa-video text-green-600 text-xl md:text-2xl"></span>
              </div>
            </div>
            <h3 className='font-bold text-lg mb-2 text-center'>{t('features.video.title')}</h3>
            <p className='text-gray-600 text-center text-sm md:text-base'>{t('features.video.description')}</p>
          </motion.div> 

          {/* Quick Replies From AI Card */}
          <motion.div 
            className='flex flex-col items-center bg-white rounded-3xl shadow-2xl p-5 w-full max-w-xs md:max-w-sm lg:max-w-md h-72'
            variants={cardVariants}
            whileHover="hover"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-purple-100 p-3 md:p-4 rounded-full flex justify-center items-center">
                <span className="fas fa-comment-dots text-purple-600 text-xl md:text-2xl"></span>
              </div>
            </div>
            <h3 className='font-bold text-lg mb-2 text-center'>{t('features.ai.title')}</h3>
            <p className='text-gray-600 text-center text-sm md:text-base'>{t('features.ai.description')}</p>
          </motion.div>       
        </motion.div>
      </motion.div>

      {/* Chat Area Section */}
      <div className='bg-gradient-to-br from-blue-50 to-indigo-100'>
          <motion.div 
          className='py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-15 justify-items-center items-center max-w-7xl mx-auto'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={imageVariants} className="w-full max-w-md lg:max-w-lg">
            <motion.img 
              className='shadow-2xl rounded-lg w-full'
              src={ChatAreaImg} 
              alt={t('features.chatArea.imageAlt')}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            />
          </motion.div>

          <motion.div 
            className='flex flex-col justify-center gap-6 md:gap-10 w-full max-w-md lg:max-w-lg text-center lg:text-left'
            variants={contentVariants}
          >
            <motion.h1 
              className='font-bold text-2xl sm:text-3xl'
              variants={itemVariants}
            >
              {t('features.chatArea.title')}
            </motion.h1>
            <motion.p 
              className='text-gray-600 text-sm md:text-base'
              variants={itemVariants}
            >
              {t('features.chatArea.description')}
            </motion.p>
            <motion.button 
              onClick={() => navigate('/login')}
              className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg transition duration-300 ease-in-out shadow-md py-2 px-4 mx-auto lg:mx-0"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {t('features.chatArea.button')}
            </motion.button>   
          </motion.div>
        </motion.div>
      </div>
     

      {/* Video Call Section */}
      <div className='bg-gray-100'>
          <motion.div 
          className='py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-10 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-15 justify-items-center items-center max-w-7xl mx-auto'
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div 
            className='grid items-center gap-6 md:gap-10 w-full max-w-md lg:max-w-lg text-center lg:text-left order-2 lg:order-1'
            variants={contentVariants}
          >
            <motion.h1 
              className='text-2xl sm:text-3xl font-bold'
              variants={itemVariants}
            >
              {t('features.videoCall.title')}
            </motion.h1>
            <motion.p 
              className='text-gray-600 text-sm md:text-base'
              variants={itemVariants}
            >
              {t('features.videoCall.description')}
            </motion.p>
            <motion.button 
              onClick={() => navigate('/login')}
              className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg transition duration-300 ease-in-out shadow-md py-2 px-4 mx-auto lg:mx-0"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {t('features.videoCall.button')}
            </motion.button>
          </motion.div>

          <motion.div variants={imageVariants} className="w-full max-w-md lg:max-w-lg order-1 lg:order-2">
            <motion.video 
              src={VideoCall} 
              type='video/mp4' 
              autoPlay 
              loop 
              muted 
              playsInline 
              className='rounded-lg shadow-xl w-full'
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

export default Features;