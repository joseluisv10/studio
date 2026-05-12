
"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#' },
    { name: 'Oraciones', href: '#' },
    { name: 'Reflexiones', href: '#' },
    { name: 'Versículos', href: '#' },
    { name: 'Esperanza', href: '#' },
    { name: 'Misión', href: '#' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-700",
      isScrolled ? "py-4 bg-background/90 backdrop-blur-2xl border-b border-white/5" : "py-8 bg-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary transition-all duration-500 group-hover:scale-110">
            <Flame className="h-5 w-5 fill-primary" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl md:text-2xl font-headline font-light tracking-widest text-[#F5F5F5] uppercase">
              Fortaleza
            </span>
            <span className="text-xl md:text-2xl font-headline italic tracking-tighter text-primary">
              del Alma
            </span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a 
                key={link.name} 
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.5 }}
                className="text-[10px] font-medium text-foreground/60 hover:text-primary tracking-[0.2em] uppercase transition-all"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
          <div className="flex items-center gap-6 ml-4 border-l border-white/10 pl-10">
            <a href="#" className="text-foreground/40 hover:text-primary transition-colors"><Flame className="h-4 w-4" /></a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-3xl border-b border-white/5 overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-8 p-12 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-2xl font-headline italic text-white hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
