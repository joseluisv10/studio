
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
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
      {/* Immersive Fullscreen Background */}
      <motion.div style={{ scale: imgScale, opacity: imgOpacity }} className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Refugio espiritual'}
          fill
          className="object-cover"
          priority
          data-ai-hint="Jesus silhouette golden light rays"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Luxury Content Layout */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-primary/50" />
            <span className="text-primary tracking-[0.5em] uppercase text-xs font-bold">
              Establecido en la Gracia
            </span>
            <div className="h-px w-12 bg-primary/50" />
          </motion.div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline text-white leading-[1.1] drop-shadow-2xl">
            Un refugio de <span className="text-primary italic text-glow">luz</span> para el alma.
          </h1>
          
          <p className="text-lg md:text-2xl text-foreground/70 font-body max-w-2xl mx-auto leading-relaxed font-light italic">
            "Donde las sombras se disuelven ante la majestuosidad de Su presencia."
          </p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="flex flex-wrap justify-center gap-6 pt-12"
          >
            <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground px-10 py-8 rounded-full text-lg font-bold cinematic-glow transition-all hover:scale-105 active:scale-95">
              <Flame className="mr-2 h-5 w-5 fill-primary-foreground" /> Iniciar Viaje
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 backdrop-blur-sm text-white px-10 py-8 rounded-full text-lg font-medium transition-all hover:scale-105 active:scale-95">
              <Youtube className="mr-2 h-5 w-5" /> Ver Prédicas
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Descender</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary h-6 w-6" />
        </motion.div>
      </motion.div>
    </section>
  );
};
