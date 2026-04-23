"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthPortal } from '@/components/AuthPortal';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    const navLinks = [
      { name: 'About', href: '#about' },
      { name: 'Events', href: '#events' },
      { name: 'Hackathons', href: '#hackathons' },
      { name: 'Workshops', href: '#workshops' },
      { name: 'Sponsors', href: '#sponsors' },
      { name: 'Team', href: '#team' },
      { name: 'Gallery', href: '#gallery' },
      { name: 'FAQ', href: '#faq' },
    ];

    return (
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-gold/10' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-28 md:h-36">
                {/* Logo Area */}
                  <Link href="/" className="flex-shrink-0 z-50 group mt-22 md:mt-24 -ml-40">
                    <div className="relative w-70 h-70 md:w-80 md:h-80 group-hover:scale-105 transition-transform duration-500">
                      <Image
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/adc612bc-29ab-4dfb-9767-f1bc2f496693/Gemini_Generated_Image_a1ur9ga1ur9ga1ur__1_-removebg-preview-1768117507624.png?width=8000&height=8000&resize=contain"
                      alt="YASH 26 Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm lg:text-base font-space uppercase tracking-widest text-white/80 hover:text-gold transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                ))}
                <AuthPortal>
                  <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black font-cinzel tracking-widest cursor-pointer px-4 py-4 text-base">
                    <Ticket className="mr-2 h-4 w-4" />
                    REGISTER
                  </Button>
                </AuthPortal>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-gold p-2 focus:outline-none"
                >
                  {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}

          <AnimatePresence>
            {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-black/95 backdrop-blur-lg border-b border-gold/10 overflow-hidden"
                >
                <div className="px-4 pt-2 pb-6 space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block text-lg font-space uppercase tracking-widest text-white/80 hover:text-gold"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                  <AuthPortal>
                    <Button className="w-full bg-gold text-black hover:bg-gold-light font-cinzel tracking-widest">
                      REGISTER NOW
                    </Button>
                  </AuthPortal>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      );
    };
