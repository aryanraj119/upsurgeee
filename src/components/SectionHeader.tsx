"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => {
  return (
    <div className="text-center mb-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-block"
      >
        <div className="flex items-center justify-center space-x-4 mb-2">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold" />
          <Star className="text-gold fill-gold h-4 w-4" />
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold" />
        </div>
        <h2 className="text-4xl md:text-5xl font-black golden-text mb-4 tracking-tighter drop-shadow-lg">
          {title}
        </h2>
        {subtitle && (
          <p className="text-white/60 font-space uppercase tracking-widest text-sm max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        <div className="flex items-center justify-center space-x-4 mt-4">
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>
      </motion.div>
    </div>
  );
};
