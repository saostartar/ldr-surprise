'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import FoldingMap from '@/components/FoldingMap';
import PhotoParticles from '@/components/PhotoParticles';
import Starfield from '@/components/Starfield'; // Import Bintang
import LoveTimer from '@/components/LoveTimer'; // Import Timer
import clsx from 'clsx';

// Sesuaikan jarak lagi kalau perlu
const MAX_DISTANCE = 2257; 

export default function Home() {
  const [distance, setDistance] = useState(MAX_DISTANCE);
  const [isHolding, setIsHolding] = useState(false);
  const [hasCollided, setHasCollided] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  
  const soundRef = useRef<Howl | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    soundRef.current = new Howl({
      src: ['/audio/here-with-me.mp3'], 
      loop: true,
      volume: 0.5,
    });

    return () => {
      soundRef.current?.unload();
    };
  }, []);

  const startAudio = () => {
    if (soundRef.current && !isAudioPlaying) {
      soundRef.current.play();
      soundRef.current.fade(0, 0.8, 3000); 
      setIsAudioPlaying(true);
    }
  };

  const startReducingDistance = () => {
    startAudio();
    setIsHolding(true);

    if (hasCollided) return;

    intervalRef.current = setInterval(() => {
      setDistance((prev) => {
        // Logika percepatan: makin dekat makin ngebut
        const reductionRate = prev < 500 ? 35 : 15; 
        const newDistance = prev - reductionRate;
        
        if (newDistance <= 0) {
          clearInterval(intervalRef.current!);
          setHasCollided(true);
          return 0;
        }
        return newDistance;
      });
    }, 30);
  };

  const stopReducingDistance = () => {
    setIsHolding(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  return (
    <main className="h-screen w-screen relative flex flex-col items-center justify-center bg-black overflow-hidden">
      
      {/* 1. BACKGROUND BINTANG (Selalu ada) */}
      <Starfield />

      {/* 2. TIMER (Hanya muncul sebelum tabrakan biar layar bersih pas foto muncul) */}
      {!hasCollided && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="absolute top-10 z-20 flex flex-col items-center"
          >
            <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-1">Time together</p>
            <LoveTimer />
          </motion.div>
      )}

      {/* PETA */}
      <AnimatePresence>
        {!hasCollided && (
           <motion.div
             exit={{ opacity: 0, scale: 2, filter: "blur(10px)" }} // Efek exit lebih dramatis
             transition={{ duration: 1 }}
             className="absolute inset-0"
           >
             <FoldingMap currentDistance={distance} />
           </motion.div>
        )}
      </AnimatePresence>

      {/* PARTIKEL FOTO */}
      {hasCollided && <PhotoParticles />}

      {/* TOMBOL */}
      {!hasCollided && (
        <div className="absolute bottom-20 z-20 flex flex-col items-center gap-3">
            <motion.button
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onPointerDown={startReducingDistance}
            onPointerUp={stopReducingDistance}
            onPointerLeave={stopReducingDistance}
            className={clsx(
                "px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 border backdrop-blur-sm",
                isHolding 
                ? "bg-white text-black scale-110 shadow-[0_0_50px_rgba(255,255,255,0.8)] border-white" 
                : "bg-white/5 text-white/90 border-white/20 hover:bg-white/10 hover:border-white/50"
            )}
            >
            {isHolding ? "HOLDING..." : "HOLD TO MEET"}
            </motion.button>
            
            {/* Instruksi kecil */}
            <motion.p 
                animate={{ opacity: isHolding ? 0 : 0.5 }}
                className="text-xs text-white tracking-widest"
            >
                LONG DISTANCE RELATIONSHIP
            </motion.p>
        </div>
      )}
    </main>
  );
}