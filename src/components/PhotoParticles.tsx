/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

// FOTO-FOTO
const sourcePhotos = [
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
  "/photos/bebi.jpg",
  "/photos/bebi2.jpg",
  "/photos/bebi3.jpg",
];

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

interface PhotoParticle {
  id: number;
  src: string;
  x: number;
  y: number;
  rotation: number;
  delay: number;
  zIndex: number;
}

const randomInRange = (min: number, max: number) =>
  Math.random() * (max - min) + min;

export default function PhotoParticles() {
  const [showText, setShowText] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);
  const [explodedPhotos, setExplodedPhotos] = useState<PhotoParticle[]>([]);

  useEffect(() => {
    // 1. GENERATE DATA
    const newHearts: HeartParticle[] = Array.from({ length: 20 }).map(
      (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 100,
        duration: Math.random() * 5 + 5,
        delay: Math.random() * 5,
      }),
    );

    const newPhotos: PhotoParticle[] = sourcePhotos.map((src, i) => ({
      id: i,
      src,
      x: randomInRange(-600, 600),
      y: randomInRange(-600, 600),
      rotation: randomInRange(-30, 30),
      delay: randomInRange(0, 0.5),
      zIndex: Math.floor(randomInRange(1, 10)),
    }));

    // 2. UPDATE STATE SECARA ASYNC (KUNCI PERBAIKAN DI SINI)
    // Kita pakai setTimeout 0ms agar tidak dianggap "Synchronous" oleh React
    const timer = setTimeout(() => {
      setHearts(newHearts);
      setExplodedPhotos(newPhotos);
      setShowText(true);
    }, 100); // Kasih delay dikit 100ms biar smooth render-nya

    // 3. EFEK KEMBANG API
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: [
          "#ff0000",
          "#ffa500",
          "#ffff00",
          "#008000",
          "#0000ff",
          "#4b0082",
          "#ee82ee",
        ],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: [
          "#ff0000",
          "#ffa500",
          "#ffff00",
          "#008000",
          "#0000ff",
          "#4b0082",
          "#ee82ee",
        ],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 flex items-center justify-center overflow-hidden">
      {/* 2. LAYERS HATI TERBANG */}
      {hearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          className="absolute text-pink-500/30 text-4xl"
          initial={{ x: heart.x, y: heart.y }}
          animate={{
            y: -100,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}>
          ❤️
        </motion.div>
      ))}

      {/* 3. FOTO-FOTO MELEDAK */}
      {explodedPhotos.map((photo) => (
        <motion.img
          key={photo.id}
          src={photo.src}
          alt="memory"
          className="absolute w-24 h-32 md:w-32 md:h-40 object-cover rounded-xl shadow-2xl border-2 border-white/30 cursor-grab active:cursor-grabbing" // Tambah cursor style
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={{
            x: photo.x,
            y: photo.y,
            scale: 1,
            opacity: 1,
            rotate: photo.rotation,
          }}
          transition={{
            duration: 2.5,
            ease: [0.22, 1, 0.36, 1],
            delay: photo.delay,
          }}
          style={{ zIndex: photo.zIndex }}
          // === TAMBAHAN BARU ===
          drag // Bikin bisa ditarik
          dragConstraints={{
            left: -1000,
            right: 1000,
            top: -1000,
            bottom: 1000,
          }} // Batas tarik
          dragElastic={0.2} // Efek pegas saat ditarik
          whileHover={{ scale: 1.1, zIndex: 100, cursor: "grab" }}
          whileDrag={{ scale: 1.2, zIndex: 101, cursor: "grabbing" }}
          // =====================
        />
      ))}

      {/* 4. KOTAK TEKS GLOWING */}
      {showText && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="z-50 p-8 md:p-12 rounded-3xl text-center border border-white/20 backdrop-blur-xl bg-black/40 shadow-[0_0_50px_rgba(236,72,153,0.3)] max-w-2xl mx-4">
          <motion.h1
            className="text-4xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-lg"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}>
            Happy 3.11 Years
          </motion.h1>

          <div className="text-lg md:text-2xl text-white/90 font-light leading-relaxed font-sans min-h-[60px]">
            <TypewriterText text="Setiap detik tanpamu rasanya setahun, tapi satu detik bersamamu cukup untuk mengobati semuanya. I love you more than words can say." />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
            className="mt-8 text-sm text-white/40 uppercase tracking-[0.3em]">
            ~ Forever & Always ~
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index === text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayedText}</span>;
}
