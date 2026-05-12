"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Youtube, MessageCircle, Instagram, Users } from 'lucide-react';
import { PinterestIcon } from '@/components/ui/icons/PinterestIcon';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';
import { toast } from '@/hooks/use-toast';

export const PropheticHub: React.FC = () => {
  const hubImg = PlaceHolderImages.find(img => img.id === 'community-gathering');
  const { ref, isVisible } = useReveal();

  const handleComingSoon = (e: React.MouseEvent) => {
    const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (href === '#' || !href) {
      e.preventDefault();
      toast({
        title: "Próximamente",
        description: "Estamos preparando este espacio sagrado para ti. Muy pronto estará disponible.",
      });
    }
  };

  const communityLinks = [
    { 
      icon: <Youtube className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Canal próximamente", 
      subtitle: "YOUTUBE",
      href: "#",
      isReady: false
    },
    { 
      icon: <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Comunidad próximamente", 
      subtitle: "WHATSAPP",
      href: "#",
      isReady: false
    },
    { 
      icon: <Instagram className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Instagram próximamente", 
      subtitle: "INSTAGRAM",
      href: "#",
      isReady: false
    },
    { 
      icon: <PinterestIcon className="h-5 w-5 md:h-6 md:w-6" />, 
      title: "Tableros de Fe", 
      subtitle: "PINTEREST",
      href: "https://www.pinterest.com/fortalezadelalmaoficial/",
      isReady: true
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
                  onClick={!item.isReady ? handleComingSoon : undefined}
                  className="h-16 md:h-24 justify-start gap-4 md:gap-6 border-white/5 hover:border-primary/30 bg-[#0d0d0d] rounded-2xl group transition-all duration-500 hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] cursor-pointer"
                >
                  <a href={item.href} target={item.isReady ? "_blank" : undefined} rel={item.isReady ? "noopener noreferrer" : undefined}>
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