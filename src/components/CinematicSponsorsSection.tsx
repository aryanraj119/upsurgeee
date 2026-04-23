"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Star, X, Globe, MessageSquare, Award, Crown, Shield, Gem } from 'lucide-react';

const sponsors = {
  title: [
    { id: 1, name: 'TECHCORP', tier: 'title', description: 'Global leader in advanced robotics and AI defense systems. Forging the future of autonomous security.', website: 'techcorp.com' },
    { id: 2, name: 'INNOVATE', tier: 'title', description: 'Pioneering sustainable energy solutions for the next generation of mega-cities.', website: 'innovate.tech' },
  ],
  platinum: [
    { id: 3, name: 'NEXUS', tier: 'platinum', description: 'Hyper-speed data processing and neural link interfaces.', website: 'nexus.io' },
    { id: 4, name: 'QUANTUM', tier: 'platinum', description: 'Quantum computing architecture for complex war simulations.', website: 'quantum.sys' },
    { id: 5, name: 'CIPHER', tier: 'platinum', description: 'Unbreakable encryption protocols for high-stakes communication.', website: 'cipher.net' },
  ],
  gold: [
    { id: 6, name: 'VERTEX', tier: 'gold', description: 'Precision aerospace engineering and orbital logistics.', website: 'vertex.space' },
    { id: 7, name: 'PULSE', tier: 'gold', description: 'Next-gen biometric monitoring and health tech.', website: 'pulse.med' },
    { id: 8, name: 'APEX', tier: 'gold', description: 'High-performance computing and graphics processing.', website: 'apex.gpu' },
    { id: 9, name: 'NOVA', tier: 'gold', description: 'Specialized materials science for advanced armor.', website: 'nova.mat' },
    { id: 10, name: 'SPARK', tier: 'gold', description: 'Incubating the next wave of tech-warrior startups.', website: 'spark.vc' },
  ],
};

interface Sponsor {
  id: number;
  name: string;
  tier: string;
  description: string;
  website: string;
}

export function CinematicSponsorsSection() {
  const [selectedSponsor, setSelectedSponsor] = useState<Sponsor | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const tierConfig = {
    title: { icon: Crown, color: 'from-amber-400 to-yellow-600', borderColor: 'border-amber-500/60', glowColor: 'rgba(245,158,11,0.4)' },
    platinum: { icon: Shield, color: 'from-slate-300 to-slate-500', borderColor: 'border-slate-400/50', glowColor: 'rgba(148,163,184,0.3)' },
    gold: { icon: Gem, color: 'from-amber-600 to-amber-800', borderColor: 'border-amber-700/40', glowColor: 'rgba(180,83,9,0.25)' },
  };

  return (
    <section
      ref={sectionRef}
      id="sponsors"
      className="py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#030305]" />
      
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <motion.div 
              className="h-px w-16 bg-gradient-to-r from-transparent to-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <Star className="text-gold fill-gold h-5 w-5" />
            <motion.div 
              className="h-px w-16 bg-gradient-to-l from-transparent to-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black golden-text mb-4 tracking-tight font-cinzel">
            The Royal Alliance
          </h2>
          <p className="text-white/50 font-space uppercase tracking-[0.3em] text-sm">
            Our Distinguished Partners
          </p>
        </motion.div>

        <div className="space-y-16">
          {(['title', 'platinum', 'gold'] as const).map((tier, tierIndex) => {
            const config = tierConfig[tier];
            const TierIcon = config.icon;
            const tierSponsors = sponsors[tier];
            
            return (
              <motion.div
                key={tier}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
                transition={{ duration: 0.8, delay: tierIndex * 0.2 }}
              >
                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className={`h-px flex-1 max-w-32 bg-gradient-to-r from-transparent ${tier === 'title' ? 'to-amber-500/50' : tier === 'platinum' ? 'to-slate-400/50' : 'to-amber-700/50'}`} />
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${config.borderColor} bg-black/50 backdrop-blur-sm`}>
                    <TierIcon className={`h-4 w-4 bg-gradient-to-r ${config.color} bg-clip-text`} style={{ color: tier === 'title' ? '#f59e0b' : tier === 'platinum' ? '#94a3b8' : '#b45309' }} />
                    <span className={`text-xs font-space uppercase tracking-widest bg-gradient-to-r ${config.color} bg-clip-text text-transparent font-semibold`}>
                      {tier} {tier === 'title' ? 'Sponsor' : 'Partners'}
                    </span>
                  </div>
                  <div className={`h-px flex-1 max-w-32 bg-gradient-to-l from-transparent ${tier === 'title' ? 'to-amber-500/50' : tier === 'platinum' ? 'to-slate-400/50' : 'to-amber-700/50'}`} />
                </div>

                <div className={`grid gap-6 ${tier === 'title' ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' : tier === 'platinum' ? 'grid-cols-1 sm:grid-cols-3 max-w-5xl mx-auto' : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5'}`}>
                  {tierSponsors.map((sponsor, index) => (
                    <motion.div
                      key={sponsor.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.9 }}
                      transition={{ duration: 0.5, delay: tierIndex * 0.2 + index * 0.1 }}
                      onHoverStart={() => setHoveredId(sponsor.id)}
                      onHoverEnd={() => setHoveredId(null)}
                      onClick={() => setSelectedSponsor(sponsor)}
                      className="group cursor-pointer"
                    >
                      <motion.div
                        className={`relative ${tier === 'title' ? 'h-40' : tier === 'platinum' ? 'h-32' : 'h-24'} rounded-lg border ${config.borderColor} bg-gradient-to-br from-white/[0.03] to-transparent backdrop-blur-sm overflow-hidden`}
                        animate={{
                          boxShadow: hoveredId === sponsor.id ? `0 0 40px ${config.glowColor}` : '0 0 0px transparent',
                          borderColor: hoveredId === sponsor.id ? (tier === 'title' ? 'rgba(245,158,11,0.8)' : tier === 'platinum' ? 'rgba(148,163,184,0.8)' : 'rgba(180,83,9,0.6)') : undefined,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                          initial={{ x: '-100%' }}
                          animate={{ x: hoveredId === sponsor.id ? '100%' : '-100%' }}
                          transition={{ duration: 0.6 }}
                        />

                        <div className="absolute inset-0 flex items-center justify-center p-4">
                          <motion.span 
                            className={`font-cinzel font-black uppercase tracking-wider text-center ${tier === 'title' ? 'text-2xl md:text-3xl' : tier === 'platinum' ? 'text-xl' : 'text-sm'}`}
                            animate={{
                              color: hoveredId === sponsor.id ? (tier === 'title' ? '#fbbf24' : tier === 'platinum' ? '#e2e8f0' : '#d97706') : 'rgba(255,255,255,0.4)',
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            {sponsor.name}
                          </motion.span>
                        </div>

                        <motion.div
                          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${config.color}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: hoveredId === sponsor.id ? 1 : 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ transformOrigin: 'left' }}
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-white/30 text-sm font-space">
            Interested in partnering with YASH 26?
          </p>
          <button className="mt-4 px-8 py-3 border border-gold/30 text-gold font-cinzel text-sm tracking-widest hover:bg-gold/10 transition-all">
            BECOME A PARTNER
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedSponsor && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedSponsor(null)}
            />
            
            <motion.div
              className="relative w-full max-w-2xl bg-[#0a0a0c] border border-gold/30 p-8 md:p-12 overflow-hidden"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold/40" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/40" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/40" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/40" />

              <button
                onClick={() => setSelectedSponsor(null)}
                className="absolute top-6 right-6 text-gold/60 hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-2">
                  <div className="px-3 py-1 text-[10px] font-space uppercase tracking-widest border border-gold/30 text-gold/80 bg-gold/5">
                    {selectedSponsor.tier} partner
                  </div>
                  <div className="h-px flex-grow bg-gradient-to-r from-gold/30 to-transparent" />
                </div>

                <h3 className="text-4xl md:text-6xl font-black text-white font-cinzel mb-6 tracking-tighter">
                  {selectedSponsor.name}
                </h3>

                <p className="text-white/70 font-space text-lg leading-relaxed mb-10 italic">
                  &quot;{selectedSponsor.description}&quot;
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Globe className="text-gold" size={20} />
                    </div>
                    <div>
                      <h4 className="text-gold font-cinzel text-xs uppercase tracking-widest mb-1">Website</h4>
                      <p className="text-white/40 text-sm font-space">{selectedSponsor.website}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Award className="text-gold" size={20} />
                    </div>
                    <div>
                      <h4 className="text-gold font-cinzel text-xs uppercase tracking-widest mb-1">Tier</h4>
                      <p className="text-white/40 text-sm font-space">{selectedSponsor.tier.toUpperCase()} LEVEL</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-gold text-black font-cinzel py-4 text-sm tracking-widest hover:bg-gold-light transition-all flex items-center justify-center gap-2 group">
                    VISIT WEBSITE
                    <Globe size={16} className="group-hover:rotate-12 transition-transform" />
                  </button>
                  <button className="flex-1 border border-gold/30 text-gold font-cinzel py-4 text-sm tracking-widest hover:bg-gold/5 transition-all flex items-center justify-center gap-2">
                    CONNECT
                    <MessageSquare size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
