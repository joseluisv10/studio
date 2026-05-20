"use client";

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const CinematicBackground: React.FC = () => {
  const [particles, setParticles] = useState<{ x: number; y: number; size: number; duration: number; delay: number }[]>([]);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  useEffect(() => {
    const newParticles = Array.from({ length: 65 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.8, // Slightly larger premium particles
      duration: Math.random() * 30 + 20,
      delay: Math.random() * -30,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      {/* Deep Background Gradient - Stronger contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(212,175,55,0.06)_0%,_transparent_65%)]" />
      
      {/* Volumetric God Rays - More visible gold tones */}
      <motion.div 
        style={{ y }}
        className="absolute -top-[20%] -left-[10%] w-[120%] h-[150%] opacity-25"
      >
        <div className="absolute top-0 left-1/4 w-[30%] h-full god-ray rotate-[-18deg] opacity-45" />
        <div className="absolute top-0 left-1/2 w-[22%] h-full god-ray rotate-[-12deg] opacity-35" />
        <div className="absolute top-0 right-1/4 w-[15%] h-full god-ray rotate-[-6deg] opacity-20" />
      </motion.div>

      {/* Floating Particles - Golden and discrete but noticeable */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-primary/30 rounded-full blur-[0.8px]"
          initial={{ y: `${p.y}%`, x: `${p.x}%`, opacity: 0 }}
          animate={{ 
            y: [`${p.y}%`, `${p.y - 12}%`, `${p.y}%`],
            opacity: [0.15, 0.5, 0.15]
          }}
          transition={{ 
            duration: p.duration, 
            repeat: Infinity, 
            delay: p.delay,
            ease: "easeInOut" 
          }}
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        />
      ))}

      {/* Dynamic Vignette - Stronger for cinematic depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.6)_80%,_rgba(0,0,0,0.95)_100%)] pointer-events-none" />
      
      {/* Cinematic Texture Overlay - More perceptible noise */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </div>
  );
};
