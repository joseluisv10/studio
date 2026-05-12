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
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.6, 0.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const fogY = useTransform(scrollYProgress, [0, 1], [0, -100]);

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
        {/* Dynamic Bloom & Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-1/2 light-bloom opacity-40 animate-pulse" />
      </motion.div>

      {/* Volumetric Fog Effect */}
      <motion.div style={{ y: fogY }} className="absolute inset-0 z-[1] fog-overlay pointer-events-none" />

      {/* Floating Ambient Particles (Subtle) */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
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
              opacity: [0, 0.3, 0],
              scale: [1, 1.5, 1]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ width: '4px', height: '4px' }}
          />
        ))}
      </div>

      {/* Luxury Content Layout */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10 max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ delay: 0.5, duration: 2 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-16 bg-primary/30" />
            <span className="text-primary text-[10px] md:text-xs font-bold uppercase">
              Establecido en la Eternidad
            </span>
            <div className="h-px w-16 bg-primary/30" />
          </motion.div>

          <h1 className="text-7xl md:text-9xl font-headline text-white leading-[0.9] tracking-tighter drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            Un refugio de <br />
            <span className="text-primary italic text-glow">paz infinita</span>.
          </h1>
          
          <p className="text-xl md:text-3xl text-foreground/60 font-body max-w-3xl mx-auto leading-relaxed font-light italic">
            "Donde las sombras del mundo se disuelven ante la majestuosidad de Su presencia sanadora."
          </p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="flex flex-wrap justify-center gap-8 pt-12"
          >
            <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground px-12 py-10 rounded-full text-xl font-bold cinematic-glow transition-all hover:scale-105 active:scale-95">
              <Flame className="mr-3 h-6 w-6 fill-primary-foreground" /> Iniciar Viaje
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 backdrop-blur-md text-white px-12 py-10 rounded-full text-xl font-medium transition-all hover:scale-105 active:scale-95">
              <Youtube className="mr-3 h-6 w-6" /> Ver Prédicas
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-black text-primary/80">Descender</span>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary h-8 w-8 stroke-[1px]" />
        </motion.div>
      </motion.div>
    </section>
  );
};