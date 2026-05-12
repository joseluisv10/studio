
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Youtube, MessageCircle, Instagram, Heart, Users } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';

export const PropheticHub: React.FC = () => {
  const hubImg = PlaceHolderImages.find(img => img.id === 'community-gathering');
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-16"
          >
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <Users className="text-primary h-6 w-6" />
                <span className="text-primary font-bold tracking-[0.5em] uppercase text-xs">Unión Sagrada</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-headline text-white leading-tight tracking-tighter">Comunidad de Fe</h2>
              <p className="text-2xl text-foreground/50 leading-relaxed max-w-xl italic font-light">
                No caminas solo. Únete a una hermandad que busca la verdad, la sanidad y la elevación espiritual a través de la conexión divina diaria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Youtube className="h-6 w-6" />, title: "Palabra Viva", subtitle: "YouTube Sanctuary" },
                { icon: <MessageCircle className="h-6 w-6" />, title: "Apoyo Fraterno", subtitle: "WhatsApp Group" },
                { icon: <Instagram className="h-6 w-6" />, title: "Luz Cotidiana", subtitle: "Instagram Faith" },
                { icon: <Heart className="h-6 w-6" />, title: "Pacto de Fe", subtitle: "Donations" },
              ].map((item, i) => (
                <Button key={i} variant="outline" className="h-24 justify-start gap-6 border-white/5 hover:border-primary/30 bg-[#0d0d0d] rounded-2xl group transition-all duration-500 hover:bg-white/[0.04]">
                  <div className="p-4 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-lg text-white/90">{item.title}</div>
                    <div className="text-[9px] text-primary/40 uppercase tracking-widest font-black">{item.subtitle}</div>
                  </div>
                </Button>
              ))}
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
                className="object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-[3s]"
                data-ai-hint="spiritual gathering warm cinematic lighting silhouettes"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
              
              {/* Dark Luxury Verse Card Overlay */}
              <div className="absolute bottom-10 left-6 right-6 p-10 bg-[#0a0a0a]/80 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.9)] cinematic-glow">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary/20 blur-2xl rounded-full" />
                <p className="text-2xl md:text-3xl italic font-headline mb-8 text-white/90 leading-relaxed text-center">
                  "Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos."
                </p>
                <div className="flex items-center justify-center gap-6">
                  <div className="h-px w-16 bg-primary/30" />
                  <div className="text-[10px] uppercase tracking-[0.5em] text-primary font-black">Mateo 18:20</div>
                  <div className="h-px w-16 bg-primary/30" />
                </div>
              </div>
            </div>
            
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
