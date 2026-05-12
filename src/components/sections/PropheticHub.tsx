
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Youtube, MessageCircle, Instagram, Heart } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';

export const PropheticHub: React.FC = () => {
  const hubImg = PlaceHolderImages.find(img => img.id === 'community-worship');
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className="py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">Unión Sagrada</span>
              <h2 className="text-6xl md:text-8xl font-headline text-white leading-tight">Comunidad de Fe</h2>
              <p className="text-xl text-foreground/50 leading-relaxed max-w-xl italic font-light">
                No caminas solo. Únete a una hermandad que busca la verdad, la sanidad y la elevación espiritual a través de la conexión divina diaria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Button variant="outline" className="h-24 justify-start gap-6 border-white/5 hover:border-primary/30 bg-white/[0.02] rounded-3xl group transition-all duration-500 hover:bg-white/[0.05]">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Youtube className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-white/90">YouTube</div>
                  <div className="text-[10px] text-primary/40 uppercase tracking-widest font-black">Palabra Viva</div>
                </div>
              </Button>

              <Button variant="outline" className="h-24 justify-start gap-6 border-white/5 hover:border-primary/30 bg-white/[0.02] rounded-3xl group transition-all duration-500 hover:bg-white/[0.05]">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-white/90">WhatsApp</div>
                  <div className="text-[10px] text-primary/40 uppercase tracking-widest font-black">Apoyo Fraterno</div>
                </div>
              </Button>

              <Button variant="outline" className="h-24 justify-start gap-6 border-white/5 hover:border-primary/30 bg-white/[0.02] rounded-3xl group transition-all duration-500 hover:bg-white/[0.05]">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Instagram className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-white/90">Instagram</div>
                  <div className="text-[10px] text-primary/40 uppercase tracking-widest font-black">Luz Cotidiana</div>
                </div>
              </Button>

              <Button variant="outline" className="h-24 justify-start gap-6 border-white/5 hover:border-primary/30 bg-white/[0.02] rounded-3xl group transition-all duration-500 hover:bg-white/[0.05]">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Heart className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg text-white/90">Pacto de Fe</div>
                  <div className="text-[10px] text-primary/40 uppercase tracking-widest font-black">Donaciones</div>
                </div>
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-[4rem] overflow-hidden relative border border-white/10 shadow-2xl cinematic-glow">
              <Image 
                src={hubImg?.imageUrl || ''} 
                alt="Encuentro Espiritual" 
                fill 
                className="object-cover scale-110"
                data-ai-hint="spiritual gathering divine light silhouettes"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              
              {/* Refined Dark Cinematic Glass Overlay */}
              <div className="absolute bottom-12 left-12 right-12 p-10 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <p className="text-xl md:text-2xl italic font-headline mb-6 text-white/90 leading-relaxed">"Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos."</p>
                <div className="h-px w-16 bg-primary/40 mb-4" />
                <div className="text-[10px] uppercase tracking-[0.5em] text-primary font-black">Mateo 18:20</div>
              </div>
            </div>
            
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
