"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Ticket, Play, Star, Calendar, MapPin, Sparkles, Cpu, Bot, Terminal, Zap, Monitor, Code, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Fireworks } from '@/components/Fireworks';
import { CountdownTimer } from '@/components/CountdownTimer';
import { SectionHeader } from '@/components/SectionHeader';
import { AuthPortal } from '@/components/AuthPortal';
import { Badge } from '@/components/ui/badge';
import { WorkshopsSection } from '@/components/WorkshopsSection';
import { CinematicSponsorsSection } from '@/components/CinematicSponsorsSection';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { IntroVideo } from '@/components/IntroVideo';
import { HeroBackgroundVideo } from '@/components/HeroBackgroundVideo';
import { AnimatePresence } from 'framer-motion';

export default function HomePage() {
  const [mounted, setMounted] = React.useState(false);
  const [showIntro, setShowIntro] = React.useState(true);
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [currentBattleIndex, setCurrentBattleIndex] = React.useState(0);

  const battles = [
    {
      id: 1,
      title: 'THE DIGITAL CRUSADE',
      subtitle: '36-HOUR CHALLENGE',
      description: 'Deploy your code in the ultimate testing ground. From autonomous drone swarms to deep-learning defense systems, forge the future of technological warfare.',
      prize: '₹ 5,00,000',
      team: '2-4 Techs',
      location: 'Main Lab',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/adc612bc-29ab-4dfb-9767-f1bc2f496693/Gemini_Generated_Image_a1ur9ga1ur9ga1ur__1_-removebg-preview-1768117507624.png?width=8000&height=8000&resize=contain',
      icon: <Cpu size={120} className="text-gold" />,
      smallIcon: <Cpu size={24} />
    },
    {
      id: 2,
      title: 'AUTONOMOUS SWARM',
      subtitle: '24-HOUR CHALLENGE',
      description: 'Program autonomous drone clusters to navigate complex environments and execute coordinated tactical maneuvers in real-time.',
      prize: '₹ 2,00,000',
      team: '2-3 Techs',
      location: 'Hangar 7',
      image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200',
      icon: <Zap size={120} className="text-gold" />,
      smallIcon: <Zap size={24} />
    },
    {
      id: 3,
      title: 'ROBOTIC SIEGE',
      subtitle: '48-HOUR CHALLENGE',
      description: 'Construct and code heavy-duty robotic engines capable of breaching digital and physical fortifications using advanced AI.',
      prize: '₹ 3,00,000',
      team: '3-5 Techs',
      location: 'The Foundry',
      image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=1200',
      icon: <Bot size={120} className="text-gold" />,
      smallIcon: <Bot size={24} />
    },
    {
      id: 4,
      title: 'NEURAL TACTICS',
      subtitle: '12-HOUR SPRINT',
      description: 'Develop predictive analytics models for real-time war strategy and battlefield optimization using neural networks.',
      prize: '₹ 1,50,000',
      team: '1-2 Techs',
      location: 'Data Core',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
      icon: <Code size={120} className="text-gold" />,
      smallIcon: <Code size={24} />
    }
  ];

  const nextBattle = () => setCurrentBattleIndex((prev) => (prev + 1) % battles.length);
  const prevBattle = () => setCurrentBattleIndex((prev) => (prev - 1 + battles.length) % battles.length);

  React.useEffect(() => {
    const interval = setInterval(nextBattle, 5000);
    return () => clearInterval(interval);
  }, []);

  const categories = ['All', 'Mega Shows', 'Gaming', 'Sports', 'Cultural', 'Technical'];
  
  const events = [
    { 
      id: 1, 
      category: 'Mega Shows', 
      title: 'Mahishmati Symphony', 
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800', 
      prize: 'N/A',
      description: 'An epic musical concert featuring legendary artists under the stars.'
    },
    { 
      id: 2, 
      category: 'Cultural', 
      title: 'Natya Warriors', 
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 40,000',
      description: 'The grand group dance competition where rhythms ignite the stage.'
    },
    { 
      id: 3, 
      category: 'Sports', 
      title: 'Lagaan 2.0', 
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 50,000',
      description: 'The ultimate cricket face-off where every run counts for glory.'
    },
    { 
      id: 4, 
      category: 'Mega Shows', 
      title: 'The Royal Jester', 
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 15,000',
      description: 'A night of laughter and wit with the finest standup comics.'
    },
    { 
      id: 5, 
      category: 'Gaming', 
      title: 'Cyber Throne', 
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 25,000',
      description: 'A high-stakes esports tournament for the masters of the digital arena.'
    },
    { 
      id: 6, 
      category: 'Technical', 
      title: 'Code Conquest', 
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 30,000',
      description: 'The ultimate coding battle for the warriors of logic and syntax.'
    },
    { 
      id: 7, 
      category: 'Mega Shows', 
      title: 'Queen\'s Attire', 
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 35,000',
      description: 'The grand fashion showcase blending royalty with modern style.'
    },
    { 
      id: 8, 
      category: 'Technical', 
      title: 'AI Battlefront', 
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800', 
      prize: '₹ 20,000',
      description: 'Forge the future with intelligence in this AI innovation challenge.'
    }
  ];

  const filteredEvents = activeCategory === 'All' 
    ? events 
    : events.filter(e => e.category === activeCategory);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <AnimatePresence>
        {showIntro && (
          <IntroVideo onVideoEnd={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <Fireworks />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-[184px] pb-24 overflow-hidden">
        {/* YouTube Video Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          <div className={`absolute inset-0 transition-opacity duration-1000 ${showIntro ? 'opacity-0' : 'opacity-100'}`}>
            <HeroBackgroundVideo shouldPlay={!showIntro} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-1" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-1" />
        </div>
        
        {/* Valorant HUD Elements */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {/* Top Left Corner */}
          <div className="absolute top-40 md:top-64 left-12 w-48 h-48 border-l-2 border-t-2 border-gold/40" />
          <div className="absolute top-[170px] md:top-[260px] left-[60px] text-[12px] text-gold/60 font-space tracking-widest uppercase">
            System: Active // Sector: Arena
          </div>

          {/* Bottom Right Corner */}
          <div className="absolute bottom-12 right-8 w-48 h-2 border-r-2 border-b-2 border-gold/40" />
          <div className="absolute bottom-16 right-10 text-[10px] text-gold/60 font-space tracking-[0.5em] uppercase text-right">
            Protocol: Yash_26_V.01<br />
            Status: Initializing...
          </div>

          {/* Vertical Scan Lines */}
          <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gold/10 hidden lg:block" />
          <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gold/10 hidden lg:block" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="text-left"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-0.5 w-12 bg-gold" />
                <span className="text-gold font-space uppercase tracking-[0.4em] text-xs font-bold italic">The Eternal War of Tech & Innovation</span>
              </div>

              <h1 className="text-6xl md:text-9xl font-black mb-4 golden-text tracking-tighter leading-[0.8] italic uppercase">
                YASH 26
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <Badge className="bg-gold text-black rounded-none px-4 py-1 font-space text-xs font-bold skew-x-[-15deg]">
                  <span className="skew-x-[15deg] inline-block">MUMBAI_ARENA</span>
                </Badge>
                <div className="text-gold/60 font-space text-xs tracking-widest uppercase">
                  Level 01 // Combat Ready
                </div>
              </div>

              <p className="text-xl md:text-2xl text-white/80 font-space font-medium italic mb-10 max-w-xl border-l-4 border-gold/40 pl-6 leading-tight">
                "Rise Like Warriors. Code Like Legends. Conquer the Arena."
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                <div className="flex flex-col">
                  <div className="flex items-center text-white font-space tracking-widest uppercase text-xs mb-1">
                    <Calendar className="text-gold mr-2" size={16} />
                    Deployment Date
                  </div>
                  <div className="text-2xl font-black text-gold font-space italic">MARCH 15-17</div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center text-white font-space tracking-widest uppercase text-xs mb-1">
                    <MapPin className="text-gold mr-2" size={16} />
                    Battle Sector
                  </div>
                  <div className="text-2xl font-black text-gold font-space italic">GRAND THEATER</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <AuthPortal>
                  <Button size="lg" className="bg-gold text-black hover:bg-gold-light font-space font-black text-xl px-12 py-10 rounded-none border-b-4 border-r-4 border-black/20 skew-x-[-15deg] group overflow-hidden relative">
                    <span className="skew-x-[15deg] flex items-center relative z-10">
                      <Ticket className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                      REGISTER_NOW
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Button>
                </AuthPortal>
                <Button size="lg" variant="outline" className="border-gold/50 text-gold hover:bg-gold hover:text-black font-space font-bold text-xl px-12 py-10 rounded-none transition-all skew-x-[-15deg] group">
                  <span className="skew-x-[15deg] flex items-center">
                    <Play className="mr-3 h-6 w-6" />
                    WATCH_TEASER
                  </span>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
              className="hidden lg:flex flex-col items-center justify-center relative"
            >
              <div className="relative z-10 w-full max-w-[500px]">
                {/* HUD Overlay for Logo */}
                <div className="absolute -inset-16 border border-gold/20 rounded-full animate-[spin_25s_linear_infinite]" />
                <div className="absolute -inset-24 border-t-2 border-b-2 border-gold/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                
                {/* Animated Corners */}
                <div className="absolute -top-16 -left-16 w-32 h-32 border-l-2 border-t-2 border-gold/60" />
                <div className="absolute -bottom-16 -right-16 w-32 h-32 border-r-2 border-b-2 border-gold/60" />

                <div className="relative overflow-hidden group">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/adc612bc-29ab-4dfb-9767-f1bc2f496693/Gemini_Generated_Image_a1ur9ga1ur9ga1ur__1_-removebg-preview-1768117507624.png?width=8000&height=8000&resize=contain"
                    alt="YASH 26 Logo"
                    width={800}
                    height={800}
                    unoptimized
                    className="w-full aspect-square object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Scanning Line Effect */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.8)] animate-[scan_4s_linear_infinite] z-20" />
                </div>

                <div className="mt-12 w-full">
                  <CountdownTimer />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative Stars */}
        {mounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-gold/20 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.2, 1],
              x: Math.random() * 2000 - 1000,
              y: Math.random() * 1000 - 500
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Star size={Math.random() * 10 + 5} fill="currentColor" />
          </motion.div>
        ))}
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="The Epic Saga" 
            subtitle="Where warriors of code unite to forge legends"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0 }}
              whileInView={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="ornate-frame group"
            >
              <div className="relative aspect-video overflow-hidden border-2 border-gold/40">
                <Image 
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2070" 
                  alt="Techfest Atmosphere"
                  fill
                  className="object-cover opacity-70 scale-125 group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <Badge className="bg-gold text-black font-cinzel text-[8px] px-1.5 py-0 min-h-0 leading-tight">ESTD 2026</Badge>
                  </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.2,
                    delayChildren: 0.3
                  }
                }
              }}
              className="space-y-6"
            >
              <motion.h3 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="text-3xl font-cinzel golden-text"
              >
                A Legendary Tech Odyssey
              </motion.h3>
              
              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="text-white/70 font-space text-lg leading-relaxed"
              >
                YASH 26 is not just another techfest; it's an epic battleground where the might of innovation meets the glory of technology. Our vision is to create an arena where engineers are the warriors, and code is the weapon that shapes destiny.
              </motion.p>
              
              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="text-white/70 font-space text-lg leading-relaxed"
              >
                From high-intensity hackathons that feel like legendary battles to workshops that unlock the secrets of ancient wisdom meets modern tech, YASH 26 promises an experience that is truly eternal.
              </motion.p>
              
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 }
                }}
                className="grid grid-cols-2 gap-8 pt-8"
              >
                <div>
                  <h4 className="text-gold font-cinzel text-4xl font-bold mb-2">50+</h4>
                  <p className="text-white/50 font-space uppercase tracking-widest text-xs">Events & Shows</p>
                </div>
                <div>
                  <h4 className="text-gold font-cinzel text-4xl font-bold mb-2">10K+</h4>
                  <p className="text-white/50 font-space uppercase tracking-widest text-xs">Participants</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-24 bg-[#0a0a0a] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="War Council Events" 
            subtitle="The legendary arena of talent and conquest"
          />

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 font-cinzel text-sm tracking-widest transition-all duration-300 border-2 ${
                  activeCategory === cat 
                    ? 'bg-gold text-black border-gold shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
                    : 'text-gold border-gold/30 hover:border-gold hover:bg-gold/10'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event) => (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-[400px] overflow-hidden border-2 border-gold/20 hover:border-gold/50 transition-colors"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image 
                      src={event.image} 
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <Badge className="w-fit mb-3 bg-gold/20 text-gold border-gold/30 font-space text-[10px] tracking-widest">
                      {event.category.toUpperCase()}
                    </Badge>
                    <h4 className="text-2xl font-cinzel text-white mb-2 group-hover:text-gold transition-colors">
                      {event.title}
                    </h4>
                    <p className="text-white/60 text-sm font-space mb-4 line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {event.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <p className="text-gold font-cinzel text-xs tracking-widest">PRIZE POOL</p>
                        <p className="text-white font-bold">{event.prize}</p>
                      </div>
                      <AuthPortal>
                        <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black font-cinzel text-xs px-4 py-2 rounded-none transition-all">
                          ENTER
                        </Button>
                      </AuthPortal>
                    </div>
                  </div>

                  {/* Ornate Frame Detail */}
                  <div className="absolute top-2 left-2 right-2 bottom-2 border border-gold/10 pointer-events-none" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Hackathons Section */}
      <section id="hackathons" className="py-24 relative overflow-hidden bg-black">
        {/* Tech Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader 
            title="The Forge of Innovation" 
            subtitle="Engines of War: Robots, Drones, and Cybernetic Systems"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Slideshow Card */}
            <div className="lg:col-span-2 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBattleIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-br from-royal-blue/20 via-black to-black p-8 md:p-12 border-2 border-gold/30 relative overflow-hidden group min-h-[500px] flex flex-col justify-center"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <Image 
                      src={battles[currentBattleIndex].image}
                      alt={battles[currentBattleIndex].title}
                      fill
                      className="object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-700"
                    />
                    {/* Scanning Line Effect for Battles */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.6)] animate-[scan_6s_linear_infinite] z-10" />
                  </div>
                  
                  {/* Floating Icon */}
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity z-10">
                    {battles[currentBattleIndex].icon}
                  </div>
                  
                  <div className="relative z-10">
                    <Badge className="bg-gold text-black mb-4 text-[10px] px-3 py-1 font-space tracking-widest uppercase">
                      {battles[currentBattleIndex].subtitle}
                    </Badge>
                    <h3 className="text-4xl md:text-5xl font-cinzel golden-text mb-6">
                      {battles[currentBattleIndex].title}
                    </h3>
                    <p className="text-white/80 font-space text-lg mb-8 leading-relaxed max-w-2xl">
                      {battles[currentBattleIndex].description}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                      <div className="bg-white/5 p-6 border border-gold/20 backdrop-blur-sm">
                        <Zap className="text-gold mb-3" size={24} />
                        <h5 className="text-gold/60 font-space text-xs uppercase tracking-widest mb-1">WAR CHEST</h5>
                        <p className="text-2xl font-bold text-white">{battles[currentBattleIndex].prize}</p>
                      </div>
                      <div className="bg-white/5 p-6 border border-gold/20 backdrop-blur-sm">
                        <Bot className="text-gold mb-3" size={24} />
                        <h5 className="text-gold/60 font-space text-xs uppercase tracking-widest mb-1">UNIT SIZE</h5>
                        <p className="text-2xl font-bold text-white">{battles[currentBattleIndex].team}</p>
                      </div>
                      <div className="bg-white/5 p-6 border border-gold/20 backdrop-blur-sm">
                        <Terminal size={24} className="text-gold mb-3" />
                        <h5 className="text-gold/60 font-space text-xs uppercase tracking-widest mb-1">LOCALE</h5>
                        <p className="text-2xl font-bold text-white">{battles[currentBattleIndex].location}</p>
                      </div>
                    </div>

                      <div className="flex flex-wrap gap-4">
                        <AuthPortal>
                          <Button className="bg-gold text-black font-cinzel px-10 py-7 text-lg rounded-none hover:bg-gold-light border-2 border-gold shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                            INITIALIZE DEPLOYMENT
                          </Button>
                        </AuthPortal>
                        <Button variant="outline" className="border-gold/30 text-gold font-cinzel px-10 py-7 text-lg rounded-none hover:bg-gold/10">
                          VIEW SCHEMATICS
                        </Button>
                      </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="absolute bottom-4 right-4 flex gap-2 z-20">
                <Button 
                  onClick={(e) => { e.stopPropagation(); prevBattle(); }}
                  variant="outline" 
                  size="icon" 
                  className="border-gold/30 text-gold hover:bg-gold hover:text-black rounded-none"
                >
                  <ChevronLeft size={20} />
                </Button>
                <Button 
                  onClick={(e) => { e.stopPropagation(); nextBattle(); }}
                  variant="outline" 
                  size="icon" 
                  className="border-gold/30 text-gold hover:bg-gold hover:text-black rounded-none"
                >
                  <ChevronRight size={20} />
                </Button>
              </div>
            </div>

            {/* Battle Themes & Tech Specs */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-black border border-gold/20 p-8 h-full flex flex-col">
                <h4 className="font-cinzel text-2xl text-gold mb-6 border-b border-gold/20 pb-4 flex items-center">
                  <Monitor className="mr-3" size={24} />
                  Battle Vectors
                </h4>
                
                <div className="space-y-4 flex-grow">
                  {battles.map((battle, i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrentBattleIndex(i)}
                      className={`w-full text-left group relative overflow-hidden border transition-all duration-300 ${
                        currentBattleIndex === i ? 'border-gold bg-gold/10' : 'border-gold/10 hover:border-gold/30'
                      }`}
                    >
                      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                        <Image src={battle.image} alt={battle.title} fill className="object-cover" />
                      </div>
                      <div className="relative z-10 flex items-center space-x-4 p-4">
                        <div className={`p-2 transition-all duration-300 ${
                          currentBattleIndex === i ? 'bg-gold text-black' : 'bg-gold/10 text-gold group-hover:bg-gold group-hover:text-black'
                        }`}>
                          {React.cloneElement(battle.smallIcon as React.ReactElement, { size: 18 })}
                        </div>
                        <div>
                          <p className={`font-cinzel text-sm tracking-wide transition-colors ${
                            currentBattleIndex === i ? 'text-gold' : 'text-white group-hover:text-gold'
                          }`}>
                            {battle.title}
                          </p>
                          <p className="text-white/40 font-space text-[10px] leading-tight mt-1 uppercase tracking-widest">
                            {battle.subtitle}
                          </p>
                        </div>
                        {currentBattleIndex === i && (
                          <motion.div 
                            layoutId="active-indicator"
                            className="ml-auto w-1 h-8 bg-gold"
                          />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gold/10">
                  <div className="flex items-center justify-between text-white/40 font-space text-[10px] tracking-widest mb-4">
                    <span>SYSTEM STATUS</span>
                    <span className="text-green-500 animate-pulse uppercase">
                      ACTIVE: {battles[currentBattleIndex].title}
                    </span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      key={currentBattleIndex}
                      className="h-full bg-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <WorkshopsSection />

      {/* Sponsors Section */}
      <CinematicSponsorsSection />

      {/* Team Section */}
      <section id="team" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="The Warriors" subtitle="Meet the Commanders Behind YASH 26" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Amarendra Baahubali', role: 'Supreme Commander', img: 'https://c4.wallpaperflare.com/wallpaper/749/56/104/baahubali-2-the-conclusion-prabhas-men-landscape-wallpaper-preview.jpg' },
              { name: 'Bhallaladeva', role: 'Military Strategist', img: 'https://c4.wallpaperflare.com/wallpaper/434/960/794/baahubali-2-the-conclusion-rana-daggubati-landscape-men-wallpaper-preview.jpg' },
              { name: 'Kattappa', role: 'Chief of Security', img: 'https://c4.wallpaperflare.com/wallpaper/878/337/871/sathyaraj-baahubali-2-the-conclusion-kattappa-men-wallpaper-preview.jpg' },
              { name: 'Devasena', role: 'Royal Advisor', img: 'https://c4.wallpaperflare.com/wallpaper/144/278/155/anushka-shetty-devasena-baahubali-2-the-conclusion-wallpaper-preview.jpg' }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden border-2 border-gold/20 mb-4 ornate-frame p-0">
                  <Image src={member.img} alt={member.name} fill className="object-cover transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-xl font-cinzel text-white group-hover:text-gold transition-colors">{member.name}</h4>
                <p className="text-white/40 text-sm font-space uppercase tracking-widest">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 relative overflow-hidden bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Hall of Legends" 
            subtitle="Relive the glory of previous YASH editions"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square overflow-hidden border-2 border-gold/20 group"
              >
                <Image 
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 1000000}?auto=format&fit=crop&q=80&w=800`} 
                  alt={`Gallery Image ${i}`}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="text-white fill-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Warrior Queries" subtitle="Frequently Asked Questions" />
          
          <Accordion type="single" collapsible className="space-y-4">
            {[
              { q: 'Who can participate in YASH 26?', a: 'YASH 26 is open to all college students (UG/PG) across the country. Just bring your valid ID card!' },
              { q: 'Is there a registration fee?', a: 'Registration fees vary by event. Workshops and Hackathons have nominal fees, while the Main Stage shows require separate tickets.' },
              { q: 'How do I reach the venue?', a: 'The Grand Theater is located in the heart of Mumbai. Detailed directions will be sent to registered participants.' },
              { q: 'Can I participate in multiple workshops?', a: 'Yes, as long as the schedules don\'t overlap. Check the timetable carefully!' }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-gold/20 bg-black/40 px-6">
                <AccordionTrigger className="text-gold font-cinzel hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-white/60 font-space">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Send a Raven" subtitle="Get in touch with the war council" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="ornate-frame p-8">
                <h4 className="text-2xl font-cinzel text-gold mb-6">Send us a Message</h4>
                <form className="space-y-4">
                  <input placeholder="Your Name" className="w-full bg-white/5 border border-gold/30 p-4 text-white focus:outline-none focus:border-gold font-space" />
                  <input placeholder="Your Email" className="w-full bg-white/5 border border-gold/30 p-4 text-white focus:outline-none focus:border-gold font-space" />
                  <textarea placeholder="Your Inquiry" rows={4} className="w-full bg-white/5 border border-gold/30 p-4 text-white focus:outline-none focus:border-gold font-space" />
                  <Button className="w-full bg-gold text-black font-cinzel py-6 text-lg rounded-none hover:bg-gold-light transition-all">
                    DISPATCH MESSAGE
                  </Button>
                </form>
              </div>
            </div>

            <div className="space-y-8">
              <div className="h-[400px] border-2 border-gold/30 relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15083.5658604739!2d72.844754!3d19.068424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91130392c07%3A0x3c4ae8f3498939c3!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
                  allowFullScreen 
                  loading="lazy"
                />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gold text-black text-[8px] px-1.5 py-0 min-h-0 leading-tight">LOCATION</Badge>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
