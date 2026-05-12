
"use client";

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const CinematicBackground: React.FC = () => {
  const [particles, setParticles] = useState<{ x: number; y: number; size: number; duration: number; delay: number }[]>([]);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * -20,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      {/* Deep Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(212,175,55,0.05)_0%,_transparent_50%)]" />
      
      {/* Volumetric God Rays */}
      <motion.div 
        style={{ y }}
        className="absolute -top-[20%] -left-[10%] w-[120%] h-[150%] opacity-20"
      >
        <div className="absolute top-0 left-1/4 w-[20%] h-full god-ray rotate-[-15deg] opacity-60" />
        <div className="absolute top-0 left-1/2 w-[15%] h-full god-ray rotate-[-10deg] opacity-40" />
        <div className="absolute top-0 right-1/4 w-[10%] h-full god-ray rotate-[-5deg] opacity-20" />
      </motion.div>

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-primary/30 rounded-full blur-[1px]"
          initial={{ y: `${p.y}%`, x: `${p.x}%`, opacity: 0 }}
          animate={{ 
            y: [`${p.y}%`, `${p.y - 10}%`, `${p.y}%`],
            opacity: [0.2, 0.5, 0.2]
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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.4)_70%,_rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      
      {/* Static Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};
