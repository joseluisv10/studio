
"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Youtube, Instagram, MessageCircle, Heart, Flame } from 'lucide-react';

export const Hero: React.FC = () => {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-christ');

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Mask */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Refugio espiritual'}
          fill
          className="object-cover opacity-60 scale-110 blur-[2px]"
          priority
          data-ai-hint="Jesus silhouette golden light rays"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center space-y-12 animate-fade-in">
        <div className="space-y-6 max-w-4xl mx-auto">
          <span className="inline-block text-primary tracking-[0.3em] uppercase text-sm font-medium mb-4 opacity-0 animate-[fade-in_1s_ease-out_0.2s_forwards]">
            Fortaleza del Alma
          </span>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-headline text-white leading-tight drop-shadow-2xl">
            Un refugio de <span className="text-primary italic text-glow">fe</span>, esperanza y fortaleza.
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 font-body max-w-2xl mx-auto leading-relaxed">
            Explora la profundidad de tu espíritu a través de la sabiduría bíblica y la conexión divina en la era moderna.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 pt-8 opacity-0 animate-[fade-in_1s_ease-out_0.6s_forwards]">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-7 rounded-full text-base font-semibold cinematic-glow transition-all hover:scale-105">
            <Flame className="mr-2" /> Oraciones
          </Button>
          <Button variant="outline" className="border-primary/30 hover:bg-primary/10 text-primary px-8 py-7 rounded-full text-base transition-all hover:scale-105">
            Reflexiones
          </Button>
          <Button variant="ghost" className="text-foreground/70 hover:text-primary transition-all">
            <Youtube className="mr-2 h-5 w-5" /> YouTube
          </Button>
          <Button variant="ghost" className="text-foreground/70 hover:text-primary transition-all">
            <MessageCircle className="mr-2 h-5 w-5" /> Comunidad
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs uppercase tracking-widest">Explorar</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};
