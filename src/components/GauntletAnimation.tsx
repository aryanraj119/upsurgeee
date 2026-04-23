"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const GauntletAnimation = () => {
  return (
    <div className="relative h-24 flex items-center justify-center mb-8 overflow-hidden">
        <motion.div
          initial={{ y: -100, opacity: 0, scale: 2 }}
          whileInView={{ 
            y: 0, 
            opacity: 1, 
            scale: 1,
            rotate: [0, -10, 0]
          }}
          viewport={{ once: true }}
          transition={{ 
            y: { type: "spring", damping: 12, stiffness: 200, delay: 0.2 },
            opacity: { type: "tween", duration: 0.5, delay: 0.2 },
            scale: { type: "spring", damping: 12, stiffness: 200, delay: 0.2 },
            rotate: { type: "tween", duration: 0.8, ease: "easeInOut", delay: 0.5 }
          }}
          className="relative z-10"
        >
          <div className="relative">
            {/* Outer Glow */}
            <motion.div 
              animate={{ 
                boxShadow: ["0 0 20px rgba(212,175,55,0.3)", "0 0 40px rgba(212,175,55,0.6)", "0 0 20px rgba(212,175,55,0.3)"]
              }}
              transition={{ duration: 2, repeat: Infinity, type: "tween" }}
              className="absolute inset-0 rounded-full blur-xl"
            />
            
            {/* Shockwave effect on "slam" */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ 
                scale: [0, 4],
                opacity: [0, 0.5, 0]
              }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1, type: "tween" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-2 border-gold rounded-full pointer-events-none"
            />
          </div>
        </motion.div>

      {/* Decorative particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 0, y: 0 }}
          whileInView={{ 
            opacity: [0, 1, 0],
            x: (i - 2.5) * 40,
            y: [0, -40, 0]
          }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.05, duration: 0.8 }}
          className="absolute w-1 h-1 bg-gold rounded-full"
        />
      ))}
    </div>
  );
};
