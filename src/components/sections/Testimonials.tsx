"use client";

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const STORIES = [
  {
    name: "Elena Rodriguez",
    role: "Restauración Emocional",
    content: "Llegué a este refugio con el corazón fragmentado por la ansiedad. Aquí encontré más que palabras; encontré una paz que sobrepasa todo entendimiento. Mi vida ha sido reconstruida desde los cimientos.",
    avatar: "https://picsum.photos/seed/face-1/200/200"
  },
  {
    name: "Marcos Valenzuela",
    role: "Líder de Familia",
    content: "Como padre, sentía que estaba perdiendo el rumbo. Fortaleza del Alma me devolvió la visión espiritual para guiar a los míos. El diseño y la profundidad de cada palabra son un bálsamo para el alma moderna.",
    avatar: "https://picsum.photos/seed/face-2/200/200"
  },
  {
    name: "Claudia Soto",
    role: "Sanidad de Fe",
    content: "Después de años de sequía espiritual, estas reflexiones fueron la lluvia que mi desierto necesitaba. He sanado heridas que cargué por décadas. Finalmente, me siento en casa.",
    avatar: "https://picsum.photos/seed/face-3/200/200"
  },
  {
    name: "Javier M.",
    role: "Renovación Mental",
    content: "La presión del mundo laboral me estaba consumiendo. Encontrar un espacio que une la excelencia visual con la verdad bíblica cambió mi perspectiva. Ahora camino con fortaleza, no con miedo.",
    avatar: "https://picsum.photos/seed/face-4/200/200"
  },
  {
    name: "Lucía Paredes",
    role: "Esperanza Recobrada",
    content: "Perdí la esperanza tras una pérdida profunda. Este santuario digital me recordó que Dios está en los detalles y que mi historia aún no termina. Cada amanecer es una nueva oportunidad.",
    avatar: "https://picsum.photos/seed/face-5/200/200"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-40 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(212,175,55,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.4em] font-bold">
              <Sparkles className="h-3 w-3" />
              <span>Voces de Luz</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-headline italic text-white">Historias de Esperanza</h2>
            <p className="text-xl text-foreground/40 max-w-2xl mx-auto font-light leading-relaxed">
              Testimonios de transformación, sanidad y el poder de una fe renovada en tiempos modernos.
            </p>
          </motion.div>

          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {STORIES.map((t, i) => (
                <CarouselItem key={i}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="p-8 md:p-20 text-center space-y-12 glass-card rounded-[3rem] mx-2 relative overflow-hidden"
                  >
                    <Quote className="h-20 w-20 text-primary/10 absolute -top-4 left-1/2 -translate-x-1/2" />
                    
                    <p className="text-2xl md:text-5xl font-headline text-white/90 leading-tight italic px-4 md:px-12 relative z-10">
                      "{t.content}"
                    </p>
                    
                    <div className="flex flex-col items-center gap-6 relative z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
                        <Avatar className="h-24 w-24 border-2 border-primary/30 relative">
                          <AvatarImage src={t.avatar} className="object-cover" />
                          <AvatarFallback className="bg-secondary text-primary">{t.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-headline text-primary font-medium tracking-wide">{t.name}</div>
                        <div className="text-xs text-foreground/30 uppercase tracking-[0.3em] font-bold">{t.role}</div>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="flex justify-center gap-8 mt-16">
              <CarouselPrevious className="static translate-y-0 h-16 w-16 border-primary/20 hover:bg-primary/10 text-primary bg-transparent" />
              <CarouselNext className="static translate-y-0 h-16 w-16 border-primary/20 hover:bg-primary/10 text-primary bg-transparent" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};