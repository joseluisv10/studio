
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

      {/* Premium Editorial Layout with significant top padding to separate from Nav */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 container mx-auto px-6 pt-64 md:pt-80"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-start gap-32">
          <div className="space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="text-7xl md:text-[11rem] font-headline text-white leading-[0.85] tracking-tighter"
            >
              Refugio de <br />
              <span className="text-primary italic text-glow">paz infinita</span>.
            </motion.h1>
          </div>
          
          <div className="space-y-16">
            {/* Tagline as editorial signature with significant luxury space */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 2 }}
              className="flex items-center gap-6"
            >
              <div className="h-px w-20 bg-primary/40" />
              <span className="text-primary/70 text-xs md:text-sm font-bold uppercase tracking-[0.8em] font-headline italic">
                Establecido en la Eternidad
              </span>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.8, duration: 2 }}
              className="text-xl md:text-3xl text-white font-body max-w-2xl leading-relaxed font-light italic"
            >
              "Donde las sombras del mundo se disuelven ante la majestuosidad de Su presencia sanadora."
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 1.5 }}
              className="flex flex-wrap gap-8"
            >
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground px-12 py-10 rounded-full text-xl font-bold cinematic-glow transition-all hover:scale-105 active:scale-95">
                <Flame className="mr-3 h-6 w-6 fill-primary-foreground" /> Iniciar Viaje
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 backdrop-blur-md text-white px-12 py-10 rounded-full text-xl font-medium transition-all hover:scale-105 active:scale-95">
                <Youtube className="mr-3 h-6 w-6" /> Ver Prédicas
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 3.5, duration: 1.5 }}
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
