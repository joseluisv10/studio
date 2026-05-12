"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Youtube, Flame, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-christ');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.4]);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.6, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const scrollToContent = () => {
    const element = document.getElementById('oraciones');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToJoin = () => {
    const element = document.getElementById('unirse');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="inicio" ref={containerRef} className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
      {/* Immersive Fullscreen Background Layers */}
      <motion.div style={{ scale: imgScale, opacity: imgOpacity }} className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Refugio espiritual'}
          fill
          className="object-cover"
          priority
          data-ai-hint="Jesus silhouette golden light rays"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-1/2 light-bloom opacity-30 animate-divine-pulse" />
      </motion.div>

      {/* Volumetric Fog Effect */}
      <div className="absolute inset-0 z-[1] fog-overlay pointer-events-none" />

      {/* Floating Ambient Particles */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-primary/10 rounded-full blur-[2px]"
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 2,
              opacity: 0 
            }}
            animate={{ 
              y: [`${Math.random() * 100}%`, `${Math.random() * 100 - 10}%`],
              opacity: [0, 0.3, 0],
              scale: [1, 1.8, 1]
            }}
            transition={{ 
              duration: 30 + Math.random() * 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ width: '2px', height: '2px' }}
          />
        ))}
      </div>

      {/* Premium Editorial Layout - Enhanced spacing for hierarchy */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 container mx-auto px-6 pt-64 md:pt-80"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center md:items-start text-center md:text-left gap-12 md:gap-24">
          <div className="space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] font-headline text-white leading-[0.95] md:leading-[0.85] tracking-tighter"
            >
              Refugio de <br className="hidden md:block" />
              <span className="text-primary italic text-glow">paz infinita</span>.
            </motion.h1>
          </div>
          
          <div className="space-y-12 md:space-y-16 w-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center md:justify-start gap-4 md:gap-8"
            >
              <div className="h-px w-12 md:w-32 bg-primary/30" />
              <span className="text-primary/60 text-[10px] md:text-base font-bold uppercase tracking-[0.6em] md:tracking-[1em] font-headline italic whitespace-nowrap">
                Establecido en la Eternidad
              </span>
              <div className="h-px w-12 md:hidden bg-primary/30" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-10 md:space-y-16"
            >
              <p className="text-lg md:text-4xl text-white/70 font-body max-w-3xl mx-auto md:mx-0 leading-relaxed font-light italic">
                "Donde las sombras del mundo se disuelven ante la majestuosidad de Su presencia sanadora."
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6 md:gap-10 pt-4">
                <Button 
                  onClick={scrollToJoin}
                  size="lg" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground h-16 md:h-22 px-12 md:px-16 rounded-full text-lg md:text-2xl font-bold cinematic-glow transition-all hover:scale-105 active:scale-95"
                >
                  <Flame className="mr-3 h-6 w-6 fill-primary-foreground" /> Iniciar Viaje
                </Button>
                <Button 
                  asChild
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto border-white/10 hover:bg-white/10 backdrop-blur-md text-white/90 h-16 md:h-22 px-12 md:px-16 rounded-full text-lg md:text-2xl font-medium transition-all hover:scale-105 active:scale-95"
                >
                  <a href="https://youtube.com/@fortalezadelalma" target="_blank" rel="noopener noreferrer">
                    <Youtube className="mr-3 h-6 w-6" /> Ver Prédicas
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 3.5, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={scrollToContent}
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary h-6 w-6 md:h-10 md:w-10 stroke-[1px]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
