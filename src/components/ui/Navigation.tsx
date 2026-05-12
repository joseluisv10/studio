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
      setIsScrolled(window.scrollY > 50);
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
      const offset = 80; // Compensación por el header fijo
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
      isScrolled ? "py-4 bg-background/90 backdrop-blur-3xl border-b border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" : "py-8 md:py-12 bg-transparent"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 md:gap-4 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-primary/20 flex items-center justify-center text-primary transition-all duration-700 group-hover:scale-110 group-hover:bg-primary/30 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <Flame className="h-5 w-5 md:h-6 md:w-6 fill-primary" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg md:text-3xl font-headline font-light tracking-[0.2em] text-[#F5F5F5] uppercase">
              Fortaleza
            </span>
            <span className="text-lg md:text-3xl font-headline italic tracking-tighter text-primary">
              del Alma
            </span>
          </div>
        </motion.div>

        {/* Navegación Desktop */}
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
                className="text-[10px] font-bold text-foreground/50 hover:text-primary tracking-[0.4em] uppercase transition-all hover:translate-y-[-2px]"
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
            <a href="#unirse" onClick={(e) => handleLinkClick(e, '#unirse')} className="text-foreground/30 hover:text-primary transition-all hover:scale-110 group">
              <Flame className="h-5 w-5 group-hover:fill-primary transition-colors" />
            </a>
          </motion.div>
        </div>

        {/* Botón Toggle Móvil */}
        <button 
          className="md:hidden relative z-[60] text-primary p-2 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 active:scale-90 transition-transform" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                transition={{ duration: 0.4 }}
              >
                <X size={32} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                transition={{ duration: 0.4 }}
              >
                <Menu size={32} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Menú Móvil Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 w-full h-screen bg-background/98 backdrop-blur-[40px] md:hidden overflow-hidden z-50 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col gap-8 text-center w-full px-12 mt-10">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="text-4xl font-headline italic text-white hover:text-primary transition-all active:scale-95"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="pt-12 mt-8 border-t border-white/5 flex flex-col items-center gap-6"
              >
                <a 
                  href="#unirse" 
                  onClick={(e) => handleLinkClick(e, '#unirse')} 
                  className="flex items-center gap-4 text-primary text-sm font-black tracking-[0.4em] uppercase py-5 px-10 rounded-full bg-primary/10 border border-primary/20 cinematic-glow"
                >
                  <Flame className="h-6 w-6 fill-primary" /> Unirse al Refugio
                </a>
              </motion.div>
            </div>
            
            {/* Decoración de fondo para el menú móvil */}
            <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/10 blur-[120px] rounded-full animate-divine-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 blur-[120px] rounded-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
