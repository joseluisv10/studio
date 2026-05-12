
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
    content: "Llegué a este refugio con el corazón fragmentado por la ansiedad crónica. Aquí encontré más que palabras; encontré una paz que sobrepasa todo entendimiento. Mi vida ha sido reconstruida desde los cimientos de Su amor.",
    avatar: "https://picsum.photos/seed/face-99/400/400",
    hint: "cinematic portrait woman peaceful"
  },
  {
    name: "Marcos Valenzuela",
    role: "Líder de Familia",
    content: "Como padre, sentía que estaba perdiendo el rumbo y la conexión con mis hijos. Fortaleza del Alma me devolvió la visión espiritual para guiar a los míos con gracia. El diseño y la profundidad de cada palabra son un bálsamo necesario.",
    avatar: "https://picsum.photos/seed/face-88/400/400",
    hint: "cinematic portrait man father"
  },
  {
    name: "Claudia Soto",
    role: "Sanidad de Fe",
    content: "Después de años de sequía espiritual, estas reflexiones fueron la lluvia que mi desierto necesitaba. He sanado heridas profundas que cargué por décadas en silencio. Finalmente, después de tanto tiempo, me siento en casa.",
    avatar: "https://picsum.photos/seed/face-77/400/400",
    hint: "cinematic portrait elder woman wise"
  },
  {
    name: "Javier Mendoza",
    role: "Renovación Mental",
    content: "La presión del mundo laboral me estaba consumiendo vivo. Encontrar un espacio que une la excelencia visual con la verdad bíblica innegociable cambió mi perspectiva por completo. Ahora camino con fortaleza, no con miedo.",
    avatar: "https://picsum.photos/seed/face-66/400/400",
    hint: "cinematic portrait professional man peace"
  },
  {
    name: "Lucía Paredes",
    role: "Esperanza Recobrada",
    content: "Perdí la esperanza tras una pérdida profunda que nubló mi juicio. Este santuario digital me recordó que Dios está en los detalles más pequeños y que mi historia aún no termina. Cada amanecer es una promesa cumplida.",
    avatar: "https://picsum.photos/seed/face-55/400/400",
    hint: "cinematic portrait young woman hope"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(212,175,55,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center mb-32 space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.5em] font-black">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>Voces de Transformación</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-headline italic text-white leading-tight">Historias de Esperanza</h2>
            <p className="text-2xl text-foreground/40 max-w-2xl mx-auto font-light leading-relaxed italic">
              Relatos humanos de sanidad, restauración y el poder inmenso de una fe renovada.
            </p>
          </motion.div>

          <Carousel className="w-full" opts={{ loop: true, dragFree: false }}>
            <CarouselContent>
              {STORIES.map((t, i) => (
                <CarouselItem key={i}>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="p-12 md:p-32 text-center space-y-16 glass-card rounded-[4rem] mx-4 relative overflow-hidden border-white/5"
                  >
                    <Quote className="h-32 w-32 text-primary/5 absolute top-10 left-1/2 -translate-x-1/2 -z-0" />
                    
                    <p className="text-3xl md:text-5xl font-headline text-white/90 leading-[1.2] italic px-4 relative z-10">
                      "{t.content}"
                    </p>
                    
                    <div className="flex flex-col items-center gap-8 relative z-10">
                      <div className="relative group">
                        <div className="absolute inset-0 bg-primary/40 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                        <Avatar className="h-32 w-32 border-2 border-primary/20 relative scale-100 group-hover:scale-110 transition-transform duration-700 shadow-2xl">
                          <AvatarImage src={t.avatar} className="object-cover" data-ai-hint={t.hint} />
                          <AvatarFallback className="bg-secondary text-primary font-headline text-2xl">{t.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="space-y-2">
                        <div className="text-3xl font-headline text-primary font-medium tracking-wide">{t.name}</div>
                        <div className="text-[10px] text-foreground/30 uppercase tracking-[0.4em] font-black">{t.role}</div>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="flex justify-center gap-12 mt-20">
              <CarouselPrevious className="static translate-y-0 h-20 w-20 border-primary/20 hover:bg-primary/10 text-primary bg-transparent rounded-full hover:scale-110 transition-all duration-500" />
              <CarouselNext className="static translate-y-0 h-20 w-20 border-primary/20 hover:bg-primary/10 text-primary bg-transparent rounded-full hover:scale-110 transition-all duration-500" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};
