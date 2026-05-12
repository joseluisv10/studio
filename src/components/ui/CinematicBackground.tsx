
"use client";

import React, { useEffect, useState } from 'react';

export const CinematicBackground: React.FC = () => {
  const [particles, setParticles] = useState<{ x: number; y: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      {/* Volumetric God Rays */}
      <div className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] god-ray opacity-20 pointer-events-none" />
      <div className="absolute -top-1/2 left-1/2 w-[100%] h-[100%] god-ray opacity-10 pointer-events-none rotate-45" />

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute bg-primary/20 rounded-full animate-float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            opacity: 0.3,
          }}
        />
      ))}

      {/* Subtle Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/80 pointer-events-none" />
    </div>
  );
};
