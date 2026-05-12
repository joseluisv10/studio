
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
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.6, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const fogY = useTransform(scrollYProgress, [0, 1], [0, -80]);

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
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-1/2 light-bloom opacity-40 animate-pulse" />
      </motion.div>

      {/* Volumetric Fog Effect */}
      <motion.div style={{ y: fogY }} className="absolute inset-0 z-[1] fog-overlay pointer-events-none" />

      {/* Floating Ambient Particles */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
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
              duration: 20 + Math.random() * 15, 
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
        className="relative z-10 container mx-auto px-6 pt-24"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-7xl md:text-[10rem] font-headline text-white leading-[0.85] tracking-tighter"
            >
              Refugio de <br />
              <span className="text-primary italic text-glow">paz infinita</span>.
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 2 }}
              className="flex items-center gap-6"
            >
              <div className="h-px w-12 bg-primary/30" />
              <span className="text-primary/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.5em]">
                Establecido en la Eternidad
              </span>
            </motion.div>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.2, duration: 2 }}
            className="text-xl md:text-3xl text-white font-body max-w-3xl leading-relaxed font-light italic"
          >
            "Donde las sombras del mundo se disuelven ante la majestuosidad de Su presencia sanadora."
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.5 }}
            className="flex flex-wrap gap-8 pt-8"
          >
            <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground px-12 py-10 rounded-full text-xl font-bold cinematic-glow transition-all hover:scale-105 active:scale-95">
              <Flame className="mr-3 h-6 w-6 fill-primary-foreground" /> Iniciar Viaje
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 backdrop-blur-md text-white px-12 py-10 rounded-full text-xl font-medium transition-all hover:scale-105 active:scale-95">
              <Youtube className="mr-3 h-6 w-6" /> Ver Prédicas
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary h-8 w-8 stroke-[1px]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
