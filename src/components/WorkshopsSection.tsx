"use client";

import React, { useState, Suspense } from "react";
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GauntletAnimation } from '@/components/GauntletAnimation';
import { SectionHeader } from '@/components/SectionHeader';
import { AuthPortal } from '@/components/AuthPortal';
import { WORKSHOPS_DATA as WORKSHOPS } from '@/lib/workshops-data';

const InteractiveGlobe = dynamic(
  () => import('@/components/InteractiveGlobe'),
  { ssr: false }
);

export function WorkshopsSection() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<typeof WORKSHOPS[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (selectedWorkshop && listRef.current) {
      const element = document.getElementById(`workshop-${selectedWorkshop.id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedWorkshop]);

  const filteredWorkshops = activeFilter === 'All' 
    ? WORKSHOPS 
    : WORKSHOPS.filter(w => w.domain === activeFilter);

  const handleWorkshopSelect = (workshop: any) => {
    setSelectedWorkshop(workshop);
    if (workshop) {
      setActiveFilter(workshop.domain);
    }
  };

  return (
    <section id="workshops" className="py-24 bg-black/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <GauntletAnimation />
        <SectionHeader 
          title="Training Grounds" 
          subtitle="Master the arts of warfare in technology"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              {['All', 'AI/ML', 'Web Dev', 'Robotics', 'IoT'].map((filter) => (
                <Button 
                  key={filter} 
                  variant="outline" 
                  onClick={() => {
                    setActiveFilter(filter);
                    if (filter !== 'All' && selectedWorkshop?.domain !== filter) {
                      setSelectedWorkshop(null);
                    }
                  }}
                  className={`border-gold/30 rounded-none font-space uppercase tracking-widest text-xs transition-all ${
                    activeFilter === filter 
                      ? 'bg-gold text-black border-gold' 
                      : 'text-gold hover:bg-gold hover:text-black'
                  }`}
                >
                  {filter}
                </Button>
              ))}
            </div>

              <div 
                ref={listRef}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar scroll-smooth"
              >
                <AnimatePresence mode="popLayout">
                  {filteredWorkshops.map((workshop) => (
                    <motion.div
                      key={workshop.id}
                      id={`workshop-${workshop.id}`}
                      layout

                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedWorkshop(selectedWorkshop?.id === workshop.id ? null : workshop)}
                    className={`group relative bg-[#001d3d] border overflow-hidden cursor-pointer transition-all duration-500 ${
                      selectedWorkshop?.id === workshop.id 
                        ? 'border-gold shadow-[0_0_30px_rgba(212,175,55,0.4)] ring-2 ring-gold/50' 
                        : 'border-gold/20 hover:border-gold/60'
                    }`}
                  >
                    <div className="relative h-36 overflow-hidden">
                      <Image 
                        src={workshop.image} 
                        alt={workshop.title} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#001d3d] via-transparent to-transparent" />
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-gold text-black text-[8px] px-1.5 py-0 min-h-0 leading-tight">{workshop.domain}</Badge>
                        </div>
                        {selectedWorkshop?.id === workshop.id && (
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-white text-black text-[8px] px-1.5 py-0 min-h-0 leading-tight animate-pulse">VIEWING</Badge>
                          </div>
                        )}
                    </div>
                    <div className="p-4">
                      <h4 className={`text-base font-cinzel mb-1 transition-colors ${
                        selectedWorkshop?.id === workshop.id ? 'text-gold' : 'text-white group-hover:text-gold'
                      }`}>
                        {workshop.title}
                      </h4>
                      <div className="flex items-center text-white/50 text-[10px] font-space mb-3 space-x-3">
                        <span>{workshop.instructor}</span>
                        <span className="flex items-center">
                          <Calendar size={10} className="mr-1" /> {workshop.duration}
                        </span>
                      </div>
                      <Button 
                        size="sm"
                        className={`w-full rounded-none text-xs py-2 transition-all ${
                          selectedWorkshop?.id === workshop.id 
                            ? 'bg-gold text-black hover:bg-gold-light' 
                            : 'bg-transparent border border-gold/40 text-gold hover:bg-gold hover:text-black'
                        }`}
                      >
                        {selectedWorkshop?.id === workshop.id ? 'SELECTED' : 'SELECT'}
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="order-1 lg:order-2 h-[500px] lg:h-[600px] relative">
            <div className="absolute inset-0 border border-gold/20 bg-black/20">
                <Suspense fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-gold font-space text-sm animate-pulse">Loading Globe...</div>
                  </div>
                }>
                  <InteractiveGlobe 
                    onWorkshopSelect={handleWorkshopSelect} 
                    selectedId={selectedWorkshop?.id || null}
                    activeFilter={activeFilter}
                  />
                </Suspense>
            </div>

            <AnimatePresence>
              {selectedWorkshop && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-xl border border-gold p-4 z-20"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <Image 
                        src={selectedWorkshop.image} 
                        alt={selectedWorkshop.title} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                      <div className="flex-grow">
                        <Badge className="bg-gold text-black text-[8px] px-1.5 py-0 min-h-0 leading-tight mb-1">{selectedWorkshop.domain}</Badge>
                        <h4 className="text-gold font-cinzel text-lg">{selectedWorkshop.title}</h4>
                      <p className="text-white/60 font-space text-xs">
                        By {selectedWorkshop.instructor} • {selectedWorkshop.duration}
                      </p>
                    </div>
                      <AuthPortal>
                        <Button 
                          size="sm"
                          className="bg-gold text-black hover:bg-gold-light rounded-none text-xs"
                        >
                          RESERVE
                        </Button>
                      </AuthPortal>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
