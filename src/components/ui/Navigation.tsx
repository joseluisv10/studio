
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
    { name: 'Comunidad', href: '#' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-700",
      isScrolled ? "py-4 bg-background/80 backdrop-blur-2xl border-b border-white/5" : "py-8 bg-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 cinematic-glow">
            <Flame className="h-6 w-6 fill-primary-foreground" />
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline md:gap-2">
            <span className="text-2xl font-headline font-light tracking-tight text-[#f5f5f5]">
              Fortaleza
            </span>
            <span className="text-xl font-headline italic tracking-wide text-primary">
              del Alma
            </span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-14">
          <div className="flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a 
                key={link.name} 
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                className="text-[10px] font-black text-foreground/40 hover:text-primary tracking-[0.4em] uppercase transition-all hover:scale-110"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <Button className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20 rounded-full px-10 h-11 text-xs font-bold tracking-widest transition-all hover:scale-105 active:scale-95">
              UNIRSE
            </Button>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-3xl border-b border-white/5 p-12 md:hidden"
          >
            <div className="flex flex-col gap-10 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-4xl font-headline italic text-white hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button className="bg-primary text-primary-foreground rounded-full h-20 text-xl font-bold cinematic-glow">
                Empezar ahora
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
