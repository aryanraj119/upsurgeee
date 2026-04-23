"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, Github, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Footer = () => {
  return (
    <footer className="bg-black/90 border-t border-gold/20 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-cinzel font-bold golden-text mb-6">YASH 26</h3>
            <p className="text-white/60 text-sm font-space leading-relaxed mb-6">
              The grandest techfest where cinema meets technology. Experience the magic of Bollywood and the power of innovation.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-gold/60 hover:text-gold transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-lg text-gold mb-6">Quick Links</h4>
            <ul className="space-y-4 font-space text-sm text-white/60">
              {['Home', 'About', 'Workshops', 'Hackathons', 'Events', 'Team'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-cinzel text-lg text-gold mb-6">Contact Us</h4>
            <ul className="space-y-4 font-space text-sm text-white/60">
              <li className="flex items-center">
                <Mail className="text-gold mr-3" size={16} />
                contact@yash26.com
              </li>
              <li className="flex items-center">
                <Phone className="text-gold mr-3" size={16} />
                +91 98765 43210
              </li>
              <li className="flex items-center">
                <MapPin className="text-gold mr-3" size={16} />
                Tech Arena, Cinema City, Mumbai
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-cinzel text-lg text-gold mb-6">Newsletter</h4>
            <p className="text-white/60 text-sm font-space mb-4">
              Subscribe for the latest updates and film releases.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Email Address" 
                className="bg-white/5 border-gold/30 text-white placeholder:text-white/30 focus:border-gold"
              />
              <Button className="bg-gold text-black hover:bg-gold-light">
                JOIN
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gold/10 text-center">
          <p className="text-white/30 text-xs font-space uppercase tracking-widest">
            © 2026 YASH 26 Techfest. All Rights Reserved. Designed with ❤️ for Cinema & Tech.
          </p>
        </div>
      </div>
    </footer>
  );
};
