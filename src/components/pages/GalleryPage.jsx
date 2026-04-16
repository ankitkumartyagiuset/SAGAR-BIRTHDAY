import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  { id: 1, src: '/img1.jpg', caption: 'Kadak Memories 💯' },
  { id: 2, src: '/img2.jpg', caption: 'Bhaichara Zindabad 🫂' },
  { id: 3, src: '/img3.jpg', caption: 'Golden Time Bhai Ke Saath ✨' },
];

export default function GalleryPage({ onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= images.length - 1) {
          if (onNext) onNext();
          return prev;
        }
        return prev + 1;
      });
    }, 10000);
    return () => clearInterval(timer);
  }, [onNext]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center pt-20">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300 mb-8"
      >
        Kuch Yaadein, Kuch Baatein
      </motion.h2>

      <div className="relative w-full max-w-4xl h-[50vh] flex items-center justify-center perspective-[1200px]">
        <div className="relative w-72 md:w-96 h-full flex items-center justify-center preserve-3d">
          <AnimatePresence mode="popLayout">
            {images.map((img, index) => {
              if (index !== currentIndex) return null;
              return (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, rotateY: 90, scale: 0.8, z: -300 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1, z: 0 }}
                  exit={{ opacity: 0, rotateY: -90, scale: 0.8, z: -300 }}
                  transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="w-full h-full p-3 bg-white/10 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 overflow-hidden transform-gpu group cursor-pointer hover:shadow-[0_20px_60px_rgba(236,72,153,0.3)] transition-all">
                    <div className="w-full h-[calc(100%-3rem)] rounded-xl overflow-hidden relative">
                      <img 
                        src={img.src} 
                        alt={img.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="h-12 flex items-center justify-center">
                      <p className="text-xl font-medium tracking-wide text-white/90">{img.caption}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      <div className="mt-8 flex gap-3">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-pink-400 w-8' : 'bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}
