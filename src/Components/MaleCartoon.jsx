import React from 'react';
import { motion } from 'framer-motion';

const MaleCartoon = ({ isLogin }) => {
  return (
    <motion.div 
      className="relative h-96 w-full flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Cartoon Character */}
      <motion.div className="relative">
        {/* Head */}
        <motion.div 
          className="w-32 h-32 bg-blue-400 rounded-full mx-auto mb-4 relative"
          animate={{ 
            rotate: isLogin ? [0, -5, 5, 0] : [0, 5, -5, 0],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          {/* Eyes */}
          <div className="absolute top-8 left-6 w-6 h-6 bg-white rounded-full">
            <motion.div 
              className="w-3 h-3 bg-black rounded-full absolute top-1 left-1"
              animate={{ x: isLogin ? 0 : 6 }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="absolute top-8 right-6 w-6 h-6 bg-white rounded-full">
            <motion.div 
              className="w-3 h-3 bg-black rounded-full absolute top-1 left-1"
              animate={{ x: isLogin ? 0 : 6 }}
              transition={{ duration: 0.3 }}
            />
          </div>
          
          {/* Smile */}
          <motion.div 
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-12 h-6 border-b-4 border-black rounded-b-full"
            animate={{ scaleX: isLogin ? 1 : 1.2 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Body */}
        <motion.div 
          className="w-40 h-48 bg-blue-500 rounded-3xl mx-auto relative"
          animate={{ y: isLogin ? [0, -10, 0] : [0, 10, 0] }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          {/* Arms */}
          <motion.div 
            className="absolute -left-4 top-16 w-8 h-20 bg-blue-400 rounded-full"
            animate={{ rotate: isLogin ? [0, 20, 0] : [0, -20, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          <motion.div 
            className="absolute -right-4 top-16 w-8 h-20 bg-blue-400 rounded-full"
            animate={{ rotate: isLogin ? [0, -20, 0] : [0, 20, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />

          {/* Chat Bubble */}
          <motion.div 
            className="absolute -top-30 -right-30 bg-white p-4 rounded-3xl shadow-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.p className="text-sm font-medium">
              {isLogin ? "Welcome back! 👋" : "Nice to meet you! 🎉"}
            </motion.p>
            <div className="absolute bottom-0 left-6 w-4 h-4 bg-white transform rotate-45 translate-y-2" />
          </motion.div>
        </motion.div>

        {/* Floating elements */}
        <motion.div 
          className="absolute -top-10 -left-10 w-8 h-8 bg-yellow-400 rounded-full"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div 
          className="absolute -bottom-10 -right-10 w-6 h-6 bg-green-400 rounded-full"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default MaleCartoon;