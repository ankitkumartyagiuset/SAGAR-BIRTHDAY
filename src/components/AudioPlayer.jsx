import React, { useRef, useState, useEffect } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

export default function AudioPlayer({ currentPage }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.currentTime = 50; // Cut to best part of the song (intro drop)
      audioRef.current.play().catch(e => {
        console.log("Auto-play blocked:", e);
        setIsPlaying(false);
      });
    }
  }, []);

  useEffect(() => {
    // When video page (Index 2) is active, pause for 7 seconds
    if (currentPage === 2 && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);

      const timer = setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch(e => console.log("Play blocked", e));
          setIsPlaying(true);
        }
      }, 7000);
      
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="absolute top-6 right-6 z-50 flex gap-3">
      <audio 
        ref={audioRef} 
        src="/Suzume no Tojimari.mp3" 
        loop
      />
      
      <button 
        onClick={togglePlay}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all text-white/80 hover:text-white"
      >
        {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} className="ml-1" />}
      </button>

      <button 
        onClick={toggleMute}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all text-white/80 hover:text-white"
      >
        {isMuted ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
      </button>
    </div>
  );
}
