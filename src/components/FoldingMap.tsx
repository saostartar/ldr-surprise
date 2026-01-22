'use client';

import { motion } from 'framer-motion';

// Jarak awal dalam KM (visual saja)
const MAX_DISTANCE = 2257;

interface FoldingMapProps {
  currentDistance: number; // Jarak yang sedang berjalan (1850 -> 0)
}

export default function FoldingMap({ currentDistance }: FoldingMapProps) {
  // Menghitung persentase progres (0 = awal, 1 = selesai/bertemu)
  const progress = 1 - currentDistance / MAX_DISTANCE;

  // Mengatur posisi X berdasarkan jarak.
  // Semakin kecil jarak, semakin mendekat ke 0 (tengah).
  // Kita bagi 5 agar pergerakannya tidak terlalu lebar di layar.
  const mapOffset = currentDistance / 5;

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden z-10 pointer-events-none">
      {/* Garis Penghubung */}
      <motion.div
        className="absolute h-[2px] bg-blue-500/50"
        style={{ width: `${mapOffset * 2}px` }}
        animate={{ opacity: progress > 0.9 ? 0 : 1 }} // Hilang saat hampir tabrakan
      />

      {/* Titik Manado (Kiri) */}
      <motion.div
        className="absolute flex flex-col items-center"
        animate={{
          x: -mapOffset,
          scale: progress > 0.8 ? 1.5 : 1, // Membesar sedikit sebelum tabrakan
          opacity: progress > 0.95 ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <div className="w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
        <span className="mt-4 text-sm uppercase tracking-widest text-blue-300 font-bold">
          Manado
        </span>
      </motion.div>

      {/* Titik Surabaya (Kanan) */}
      <motion.div
        className="absolute flex flex-col items-center"
        animate={{
          x: mapOffset,
          scale: progress > 0.8 ? 1.5 : 1,
          opacity: progress > 0.95 ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <div className="w-6 h-6 rounded-full bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.8)]" />
        <span className="mt-4 text-sm uppercase tracking-widest text-pink-300 font-bold">
          Surabaya
        </span>
      </motion.div>

      {/* Counter Jarak di Tengah */}
      <motion.div
        className="absolute top-1/4 text-2xl font-bold text-white/80"
        animate={{ opacity: progress > 0.9 ? 0 : 1 }}
      >
        {Math.floor(currentDistance)} KM
      </motion.div>
    </div>
  );
}