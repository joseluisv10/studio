"use client";

import React, { useEffect, useState } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Oraciones', href: '#oraciones' },
    { name: 'Reflexiones', href: '#reflexiones' },
    { name: 'Versículos', href: '#versiculos' },
    { name: 'Esperanza', href: '#esperanza' },
    { name: 'Misión', href: '#mision' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-1000 ease-in-out",
      isScrolled ? "py-4 bg-background/95 backdrop-blur-3xl border-b border-white/5 shadow-2xl" : "py-8 md:py-12 bg-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary transition-all duration-700 group-hover:scale-110 group-hover:bg-primary/30">
            <Flame className="h-5 w-5 md:h-6 md:w-6 fill-primary" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl md:text-3xl font-headline font-light tracking-[0.2em] text-[#F5F5F5] uppercase">
              Fortaleza
            </span>
            <span className="text-xl md:text-3xl font-headline italic tracking-tighter text-primary">
              del Alma
            </span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-16">
          <div className="flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] font-medium text-foreground/50 hover:text-primary tracking-[0.3em] uppercase transition-all hover:translate-y-[-2px] active:translate-y-[0px]"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex items-center gap-6 ml-6 border-l border-white/10 pl-12"
          >
            <a href="#unirse" onClick={(e) => handleLinkClick(e, '#unirse')} className="text-foreground/30 hover:text-primary transition-all hover:scale-110">
              <Flame className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary p-2 rounded-full bg-white/5 active:scale-90 transition-transform" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[76px] w-full bg-background/98 backdrop-blur-3xl md:hidden overflow-y-auto z-40 border-t border-white/5"
          >
            <div className="flex flex-col gap-10 p-12 pt-24 text-center">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  className="text-4xl font-headline italic text-white hover:text-primary transition-all active:scale-95"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="pt-16 border-t border-white/5 flex justify-center gap-10"
              >
                <a href="#unirse" onClick={(e) => handleLinkClick(e, '#unirse')} className="flex items-center gap-3 text-primary text-sm font-bold tracking-widest uppercase">
                  <Flame className="h-6 w-6" /> Unirse al Refugio
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
