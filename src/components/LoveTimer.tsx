'use client';

import { useState, useEffect } from 'react';

// TANGGAL JADIAN: 22 Maret 2022
const START_DATE = '2022-03-22T00:00:00'; 

export default function LoveTimer() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setInterval(() => {
      const start = new Date(START_DATE).getTime();
      const now = new Date().getTime();
      const difference = now - start;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTime({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="flex gap-4 text-xs md:text-sm text-white/40 tracking-widest font-mono mt-2 z-50">
      <div className="flex flex-col items-center">
        <span className="font-bold text-white text-lg">{time.days}</span>
        <span>DAYS</span>
      </div>
      <span className="text-lg">:</span>
      <div className="flex flex-col items-center">
        <span className="font-bold text-white text-lg">{time.hours}</span>
        <span>HRS</span>
      </div>
      <span className="text-lg">:</span>
      <div className="flex flex-col items-center">
        <span className="font-bold text-white text-lg">{time.minutes}</span>
        <span>MIN</span>
      </div>
      <span className="text-lg">:</span>
      <div className="flex flex-col items-center">
        <span className="font-bold text-white text-lg w-8 text-center">{time.seconds}</span>
        <span>SEC</span>
      </div>
    </div>
  );
}