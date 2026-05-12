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

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.6, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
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
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-1/2 light-bloom opacity-40 animate-pulse" />
      </motion.div>

      {/* Volumetric Fog Effect */}
      <div className="absolute inset-0 z-[1] fog-overlay pointer-events-none" />

      {/* Floating Ambient Particles */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-primary/20 rounded-full blur-[2px]"
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 2,
              opacity: 0 
            }}
            animate={{ 
              y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              opacity: [0, 0.4, 0],
              scale: [1, 1.5, 1]
            }}
            transition={{ 
              duration: 25 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ width: '3px', height: '3px' }}
          />
        ))}
      </div>

      {/* Premium Editorial Layout */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 container mx-auto px-6 pt-20 md:pt-64"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center md:items-start text-center md:text-left gap-8 md:gap-24">
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-9xl lg:text-[11rem] font-headline text-white leading-[0.95] md:leading-[0.9] tracking-tighter"
            >
              Refugio de <br className="hidden md:block" />
              <span className="text-primary italic text-glow">paz infinita</span>.
            </motion.h1>
          </div>
          
          <div className="space-y-8 md:space-y-16 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="flex items-center justify-center md:justify-start gap-4 md:gap-6"
            >
              <div className="h-px w-8 md:w-20 bg-primary/40" />
              <span className="text-primary/70 text-[9px] md:text-sm font-bold uppercase tracking-[0.5em] md:tracking-[0.8em] font-headline italic whitespace-nowrap">
                Establecido en la Eternidad
              </span>
              <div className="h-px w-8 md:hidden bg-primary/40" />
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="text-base md:text-3xl text-white font-body max-w-2xl mx-auto md:mx-0 leading-relaxed font-light italic"
            >
              "Donde las sombras del mundo se disuelven ante la majestuosidad de Su presencia sanadora."
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.2 }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 md:gap-8 pt-4"
            >
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/80 text-primary-foreground h-16 md:h-20 px-10 md:px-12 rounded-full text-base md:text-xl font-bold cinematic-glow transition-all">
                <Flame className="mr-3 h-5 w-5 md:h-6 md:w-6 fill-primary-foreground" /> Iniciar Viaje
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/10 hover:bg-white/5 backdrop-blur-md text-white h-16 md:h-20 px-10 md:px-12 rounded-full text-base md:text-xl font-medium transition-all">
                <Youtube className="mr-3 h-5 w-5 md:h-6 md:w-6" /> Ver Prédicas
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary h-5 w-5 md:h-8 md:w-8 stroke-[1px]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
