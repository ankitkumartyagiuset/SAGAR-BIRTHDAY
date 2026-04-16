import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function IntroPage({ onNext }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onNext) onNext();
    }, 6000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 select-none">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 drop-shadow-2xl">
          Happy Birthday Bhai!
        </h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-xl md:text-3xl text-pink-100/90 font-light tracking-wide max-w-2xl mx-auto leading-relaxed"
        >
          Shiv Sagar, tera special din aa gaya! Let the epic journey begin...
        </motion.p>
      </motion.div>
    </div>
  );
}
