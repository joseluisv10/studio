
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Youtube, MessageCircle, Instagram, Facebook, Users } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';
import { toast } from '@/hooks/use-toast';

export const PropheticHub: React.FC = () => {
  const hubImg = PlaceHolderImages.find(img => img.id === 'community-gathering');
  const { ref, isVisible } = useReveal();

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
      title: "Próximamente",
      description: "Estamos preparando este espacio sagrado para ti. Muy pronto estará disponible.",
    });
  };

  const communityLinks = [
    { 
      icon: <Youtube className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Canal próximamente", 
      subtitle: "YOUTUBE",
      href: "#" 
    },
    { 
      icon: <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Comunidad próximamente", 
      subtitle: "WHATSAPP",
      href: "#" 
    },
    { 
      icon: <Instagram className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Instagram próximamente", 
      subtitle: "INSTAGRAM",
      href: "#" 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true">
          <path d="M12 2c-5.52 0-10 4.48-10 10 0 4.25 2.65 7.87 6.4 9.32.1-.8.2-2.03.41-2.9.2-.81 1.25-5.32 1.25-5.32s-.32-.63-.32-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.25-.87 3.5-.25 1.05.52 1.9 1.55 1.9 1.87 0 3.3-1.97 3.3-4.81 0-2.51-1.81-4.27-4.38-4.27-2.99 0-4.74 2.24-4.74 4.56 0 .9.35 1.87.78 2.39.09.1.1.18.07.28l-.3 1.22c-.05.2-.16.24-.37.14-1.39-.65-2.25-2.68-2.25-4.31 0-3.5 2.55-6.72 7.34-6.72 3.85 0 6.84 2.75 6.84 6.41 0 3.83-2.41 6.91-5.76 6.91-1.13 0-2.19-.58-2.55-1.28l-.7 2.64c-.25.97-.93 2.18-1.39 2.92A10 10 0 1 0 12 2z" />
        </svg>
      ), 
      title: "Tableros próximamente", 
      subtitle: "PINTEREST",
      href: "#" 
    },
  ];

  return (
    <section id="mision" ref={ref} className="py-20 md:py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 md:space-y-16"
          >
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-3 md:gap-4">
                <Users className="text-primary h-5 w-5 md:h-6 md:w-6" />
                <span className="text-primary font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[9px] md:text-xs">Unión Sagrada</span>
              </div>
              <h2 className="text-3xl md:text-8xl font-headline text-white leading-tight tracking-tighter">Comunidad de Fe</h2>
              <p className="text-lg md:text-2xl text-foreground/50 leading-relaxed max-w-xl italic font-light">
                No caminas solo. Únete a una hermandad que busca la verdad, la sanidad y la elevación espiritual a través de la conexión divina diaria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {communityLinks.map((item, i) => (
                <Button 
                  key={i} 
                  asChild
                  variant="outline" 
                  onClick={handleComingSoon}
                  className="h-16 md:h-24 justify-start gap-4 md:gap-6 border-white/5 hover:border-primary/30 bg-[#0d0d0d] rounded-2xl group transition-all duration-500 hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] cursor-pointer"
                >
                  <a href={item.href}>
                    <div className="p-2.5 md:p-4 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform shrink-0">
                      {item.icon}
                    </div>
                    <div className="text-left overflow-hidden">
                      <div className="font-bold text-sm md:text-lg text-white/90 truncate">{item.title}</div>
                      <div className="text-[7px] md:text-[9px] text-primary/40 uppercase tracking-widest font-black truncate">{item.subtitle}</div>
                    </div>
                  </a>
                </Button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-12 md:mt-0"
          >
            <div className="aspect-[3/4] rounded-[2rem] md:rounded-[4rem] overflow-hidden relative border border-white/10 shadow-2xl cinematic-glow">
              <Image 
                src={hubImg?.imageUrl || ''} 
                alt="Encuentro Espiritual" 
                fill 
                className="object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-[3s]"
                data-ai-hint="heavenly light spiritual gathering"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
              
              <div className="absolute bottom-4 md:bottom-10 left-4 md:left-6 right-4 md:right-6 p-6 md:p-10 bg-[#0a0a0a]/80 backdrop-blur-3xl border border-white/10 rounded-[1.5rem] md:rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.9)] cinematic-glow">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 md:w-16 h-10 md:h-16 bg-primary/20 blur-2xl rounded-full" />
                <p className="text-base md:text-3xl italic font-headline mb-4 md:mb-8 text-white/90 leading-relaxed text-center">
                  "Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos."
                </p>
                <div className="flex items-center justify-center gap-3 md:gap-6">
                  <div className="h-px w-8 md:w-16 bg-primary/30" />
                  <div className="text-[7px] md:text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] text-primary font-black">Mateo 18:20</div>
                  <div className="h-px w-8 md:w-16 bg-primary/30" />
                </div>
              </div>
            </div>
            
            <div className="absolute -top-8 -right-8 md:-top-24 md:-right-24 w-48 md:w-96 h-48 md:h-96 bg-primary/10 blur-[80px] md:blur-[150px] rounded-full pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
