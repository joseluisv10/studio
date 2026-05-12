"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { PinterestIcon } from '@/components/ui/icons/PinterestIcon';
import { useReveal } from '@/hooks/use-reveal';
import { Sparkles, ArrowUpRight } from 'lucide-react';

const INSPIRATION_ITEMS = [
  {
    id: "inspiration-1",
    title: "Paz en la Altura",
    verse: "Salmos 121:1",
    text: "Alzaré mis ojos a los montes...",
    size: "row-span-2 col-span-1"
  },
  {
    id: "inspiration-2",
    title: "La Verdad Revelada",
    verse: "Salmos 119:105",
    text: "Lámpara es a mis pies tu palabra...",
    size: "row-span-1 col-span-1"
  },
  {
    id: "inspiration-3",
    title: "Esperanza Eterna",
    verse: "Lamentaciones 3:22",
    text: "Sus misericordias son nuevas cada mañana.",
    size: "row-span-1 col-span-1"
  },
  {
    id: "inspiration-4",
    title: "Luz en la Oscuridad",
    verse: "Juan 8:12",
    text: "Yo soy la luz del mundo.",
    size: "row-span-2 col-span-1"
  },
  {
    id: "inspiration-5",
    title: "Refugio Sagrado",
    verse: "Salmos 91:1",
    text: "El que habita al abrigo del Altísimo...",
    size: "row-span-1 col-span-1"
  },
  {
    id: "inspiration-6",
    title: "Conexión Divina",
    verse: "Mateo 7:7",
    text: "Pedid, y se os dará; buscad, y hallaréis.",
    size: "row-span-1 col-span-1"
  }
];

export const InspirationGrid: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="inspiracion" ref={ref} className="py-24 md:py-48 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full -z-10 opacity-30" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-accent/5 blur-[100px] rounded-full -z-10 opacity-20" />

      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5 }}
          className="text-center mb-20 md:mb-32 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.3em] font-black mx-auto">
            <Sparkles className="h-3 w-3 fill-primary" />
            <span>Inspiración para el Alma</span>
          </div>
          <h2 className="text-4xl md:text-8xl font-headline text-white leading-tight">
            Belleza que <span className="text-primary italic text-glow">eleva el espíritu</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/40 max-w-2xl mx-auto font-light leading-relaxed italic">
            Una colección curada de arte sagrado y verdades eternas para nutrir tu vista y tu fe.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[250px] md:auto-rows-[350px]">
          {INSPIRATION_ITEMS.map((item, i) => {
            const imgData = PlaceHolderImages.find(img => img.id === item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1, delay: i * 0.1 }}
                className={`${item.size} group relative rounded-[2rem] overflow-hidden border border-white/5 cinematic-glow`}
              >
                <Image
                  src={imgData?.imageUrl || ''}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-[3s] group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                  data-ai-hint={imgData?.imageHint}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <span className="text-primary font-bold text-[10px] uppercase tracking-[0.4em] mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    {item.verse}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-headline text-white mb-2 italic">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm italic font-light line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-100">
                    "{item.text}"
                  </p>
                  
                  <div className="mt-6 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-200">
                    <div className="h-px flex-1 bg-primary/30" />
                    <ArrowUpRight className="h-5 w-5 text-primary" />
                  </div>
                </div>

                {/* Luxury border glow on hover */}
                <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 transition-colors duration-1000 rounded-[2rem] pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="mt-20 md:mt-32 text-center"
        >
          <Button 
            asChild
            variant="outline"
            className="h-16 md:h-20 px-10 md:px-14 rounded-full border-white/10 bg-white/5 hover:bg-primary/20 hover:text-primary transition-all duration-700 group"
          >
            <a href="https://www.pinterest.com/fortalezadelalmaoficial/" target="_blank" rel="noopener noreferrer">
              <PinterestIcon className="mr-3 h-5 w-5" />
              <span className="text-sm md:text-lg font-bold tracking-[0.3em] uppercase">Explorar en Pinterest</span>
              <ArrowUpRight className="ml-3 h-4 w-4 opacity-40 group-hover:opacity-100 transition-opacity" />
            </a>
          </Button>
          <p className="mt-8 text-[10px] text-foreground/20 uppercase tracking-[0.5em] font-medium">
            Imágenes de alta resolución para tu santuario digital
          </p>
        </motion.div>
      </div>
    </section>
  );
};