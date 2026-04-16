import React from 'react';
import { motion } from 'framer-motion';

export default function OutroPage() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative pointer-events-none">
      
      {/* Glow behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/30 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.5 }}
        className="relative z-10 pointer-events-auto flex flex-col items-center"
      >
        <h1 className="text-5xl md:text-8xl font-black mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-yellow-200 via-pink-400 to-purple-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]">
          Party Kab Hai Bhai? 🍻
        </h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p className="text-2xl md:text-4xl font-light text-white mb-6">
            Hamesha khush reh mere bhai, machata reh! To many more years of happiness and success.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/70 max-w-lg mx-auto italic font-serif">
            "Bhai jaisa dost, aur dost jaisa bhai!" Happy Birthday Shiv Sagar! 🎂
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
