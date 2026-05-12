
"use client";

import React from 'react';
import Image from 'next/image';
import { Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const STORIES = [
  {
    name: "María Elena R.",
    role: "Miembro de la Comunidad",
    content: "Perdí mi trabajo y caí en una depresión profunda. Las oraciones de Fortaleza del Alma fueron mi ancla. Hoy tengo un nuevo empleo y una fe más fuerte que nunca.",
    avatarId: "portrait-elena",
    hint: "cinematic woman portrait warm light"
  },
  {
    name: "Carlos M.",
    role: "Seguidor desde 2024",
    content: "La ansiedad me paralizaba. No podía salir de mi casa. A través de las reflexiones diarias y las oraciones, encontré una paz que no entiendo pero que siento profundamente.",
    avatarId: "portrait-marcos",
    hint: "cinematic man portrait warm light"
  },
  {
    name: "Sofía V.",
    role: "Restaurada en Fe",
    content: "Llevaba años alejada de Dios por heridas del pasado. Aquí encontré un refugio sin juicios, solo amor y verdad. Mi corazón finalmente ha vuelto a casa.",
    avatarId: "portrait-claudia",
    hint: "cinematic elder woman portrait"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center mb-32 space-y-10"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.4em] font-black">
              <Sparkles className="h-3 w-3" />
              <span>Testimonios de Transformación</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-headline text-white leading-tight">
              Vidas que Han Sido <span className="text-primary italic">Tocadas</span>
            </h2>
            <p className="text-xl md:text-2xl text-foreground/40 max-w-3xl mx-auto font-light leading-relaxed italic">
              Historias reales de personas que encontraron esperanza y fortaleza a través de la fe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {STORIES.map((t, i) => {
              const imgData = PlaceHolderImages.find(img => img.id === t.avatarId);
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row gap-8 bg-[#0d0d0d]/80 backdrop-blur-3xl border border-white/5 p-10 rounded-[2.5rem] group hover:border-primary/20 transition-all duration-700 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative shrink-0">
                    <div className="w-48 h-48 md:w-56 md:h-56 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <Image 
                        src={imgData?.imageUrl || ''} 
                        alt={t.name}
                        width={600}
                        height={600}
                        className="object-cover w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                        data-ai-hint={t.hint}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between py-2">
                    <div className="space-y-6">
                      <Quote className="h-10 w-10 text-primary/40" />
                      <p className="text-xl md:text-2xl font-body italic text-white/80 leading-relaxed font-light">
                        "{t.content}"
                      </p>
                    </div>
                    
                    <div className="mt-8 space-y-1">
                      <div className="text-2xl font-headline text-white/90 font-medium">{t.name}</div>
                      <div className="text-[10px] text-primary/50 uppercase tracking-[0.3em] font-black">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-32 text-center"
          >
            <div className="h-px w-24 bg-primary/20 mx-auto mb-12" />
            <p className="text-[10px] text-foreground/20 uppercase tracking-[0.6em] font-black">
              Cada historia es un milagro escrito por Su mano.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
