import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import IntroPage from './components/pages/IntroPage';
import GalleryPage from './components/pages/GalleryPage';
import VideoPage from './components/pages/VideoPage';
import OutroPage from './components/pages/OutroPage';
import Scene from './components/Scene';
import AudioPlayer from './components/AudioPlayer';

const pages = [
  { id: 'intro', Component: IntroPage },
  { id: 'gallery', Component: GalleryPage },
  { id: 'video', Component: VideoPage },
  { id: 'outro', Component: OutroPage }
];

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [started, setStarted] = useState(false);

  const next = () => setCurrentPage((p) => Math.min(p + 1, pages.length - 1));
  const prev = () => setCurrentPage((p) => Math.max(p - 1, 0));

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      {/* 3D Background / Environment */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <Scene currentPage={currentPage} started={started} />
        </Canvas>
      </div>

      {/* Audio Player */}
      {started && <AudioPlayer currentPage={currentPage} />}

      {/* Start Overlay */}
      {!started && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
           <motion.button 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-2xl font-bold shadow-[0_0_20px_rgba(236,72,153,0.5)] cursor-pointer tracking-wider"
             onClick={() => setStarted(true)}
           >
             Open Card 🎁
           </motion.button>
        </div>
      )}

      {/* Pages UI Layer */}
      {started && (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col">
          <AnimatePresence mode="wait">
            {pages.map((page, index) => {
              if (index === currentPage) {
                const PageComponent = page.Component;
                return (
                  <motion.div
                    key={page.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="flex-1 pointer-events-auto"
                  >
                    <PageComponent onNext={next} onPrev={prev} />
                  </motion.div>
                );
              }
              return null;
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Navigation Controls */}
      {started && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 items-center pointer-events-auto">
          {pages.map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentPage ? 'bg-pink-500 scale-125' : 'bg-white/30'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
