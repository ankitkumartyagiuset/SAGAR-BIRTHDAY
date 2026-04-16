import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VideoPage({ onNext, onPrev }) {
  const videoRef = useRef(null);

  // Auto-play might be restricted depending on browser policies unless muted,
  // but since the user has already interacted (clicked "Open Card"), it should play!
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Video autoplay blocked", e));
    }
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 pt-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-4xl flex flex-col items-center"
      >
        <h2 className="text-3xl md:text-5xl font-semibold mb-6 flex items-center gap-4 text-center">
          <span className="w-8 md:w-12 h-[2px] bg-pink-400"></span>
          Ek Special Paigam
          <span className="w-8 md:w-12 h-[2px] bg-pink-400"></span>
        </h2>

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(236,72,153,0.4)] border-2 border-white/10 bg-black/50 p-2">
          {/* Glass border wrapper */}
          <div className="w-full h-full rounded-2xl overflow-hidden relative group">
            <video
              ref={videoRef}
              src="/Video.mp4"
              controls
              onEnded={() => { if (onNext) onNext(); }}
              className="w-full h-full object-cover"
              controlsList="nodownload"
            />
            {/* Overlay shine effect */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-white/20 shadow-inner"></div>
            <div className="absolute -inset-1/2 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 rotate-12 transform-gpu pointer-events-none group-hover:translate-x-full transition-all duration-1000 ease-in-out"></div>
          </div>
        </div>
        
        <p className="mt-8 text-white/60 font-light text-center max-w-2xl text-lg">
          Video dekh le bhai, dosti ke ye pal hamesha yaad rahenge! ❤️
        </p>
      </motion.div>
    </div>
  );
}
