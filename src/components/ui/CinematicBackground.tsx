"use client";

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const CinematicBackground: React.FC = () => {
  const [particles, setParticles] = useState<{ x: number; y: number; size: number; duration: number; delay: number }[]>([]);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5, // Micro particles for premium feel
      duration: Math.random() * 25 + 15,
      delay: Math.random() * -25,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      {/* Deep Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(212,175,55,0.03)_0%,_transparent_60%)]" />
      
      {/* Volumetric God Rays - More subtle gold tones */}
      <motion.div 
        style={{ y }}
        className="absolute -top-[20%] -left-[10%] w-[120%] h-[150%] opacity-15"
      >
        <div className="absolute top-0 left-1/4 w-[25%] h-full god-ray rotate-[-18deg] opacity-40" />
        <div className="absolute top-0 left-1/2 w-[18%] h-full god-ray rotate-[-12deg] opacity-30" />
        <div className="absolute top-0 right-1/4 w-[12%] h-full god-ray rotate-[-6deg] opacity-15" />
      </motion.div>

      {/* Floating Particles - Golden and discrete */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-primary/20 rounded-full blur-[0.5px]"
          initial={{ y: `${p.y}%`, x: `${p.x}%`, opacity: 0 }}
          animate={{ 
            y: [`${p.y}%`, `${p.y - 8}%`, `${p.y}%`],
            opacity: [0.1, 0.4, 0.1]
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

      {/* Dynamic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.5)_75%,_rgba(0,0,0,0.9)_100%)] pointer-events-none" />
      
      {/* Cinematic Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </div>
  );
};
