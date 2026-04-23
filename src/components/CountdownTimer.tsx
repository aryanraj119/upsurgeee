"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-03-15T00:00:00');

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      if (difference < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-4 md:gap-8 justify-center items-center">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="relative">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-black/40 backdrop-blur-sm border-2 border-gold/40 rounded-lg flex items-center justify-center ornate-frame">
              <span className="text-2xl md:text-4xl font-bold golden-text">{item.value.toString().padStart(2, '0')}</span>
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full shadow-[0_0_10px_#D4AF37]" />
            <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-gold rounded-full shadow-[0_0_10px_#D4AF37]" />
          </div>
          <span className="text-[10px] md:text-xs font-space uppercase tracking-[0.2em] mt-2 text-white/60">{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
};
