
"use client";

import React from 'react';
import Image from 'next/image';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const STORIES = [
  {
    name: "María Elena R.",
    role: "Miembro de la Comunidad",
    content: "Perdí mi trabajo y caí en una depresión profunda. Las oraciones de Fortaleza del Alma fueron mi ancla. Hoy tengo un nuevo empleo y una fe más fuerte que nunca.",
    avatarId: "portrait-elena",
    hint: "cinematic woman portrait side warm lighting"
  },
  {
    name: "Carlos M.",
    role: "Seguidor desde 2024",
    content: "La ansiedad me paralizaba. No podía salir de mi casa. A través de las reflexiones diarias y las oraciones, encontré una paz que no entiendo pero que siento profundamente.",
    avatarId: "portrait-marcos",
    hint: "cinematic man portrait warm shadows"
  },
  {
    name: "Sofía V.",
    role: "Restaurada en Fe",
    content: "Llevaba años alejada de Dios por heridas del pasado. Aquí encontré un refugio sin juicios, solo amor y verdad. Mi corazón finalmente ha vuelto a casa.",
    avatarId: "portrait-claudia",
    hint: "cinematic elder woman peaceful expression"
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
            className="text-center mb-32 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.3em] font-bold">
              <Star className="h-3 w-3 fill-primary" />
              <span>Testimonios de Transformación</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-headline text-white leading-tight">
              Vidas que Han Sido <span className="text-primary">Tocadas</span>
            </h2>
            <p className="text-xl text-foreground/40 max-w-2xl mx-auto font-light leading-relaxed">
              Historias reales de personas que encontraron esperanza y fortaleza a través de la fe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {STORIES.map((t, i) => {
              const imgData = PlaceHolderImages.find(img => img.id === t.avatarId);
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row gap-10 bg-[#0a0a0a] border border-white/5 p-12 rounded-[2.5rem] group hover:border-primary/20 transition-all duration-700 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative shrink-0">
                    <div className="w-44 h-44 md:w-48 md:h-56 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
                      <Image 
                        src={imgData?.imageUrl || ''} 
                        alt={t.name}
                        fill
                        className="object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-110"
                        data-ai-hint={t.hint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between pt-2">
                    <div className="space-y-6">
                      <Quote className="h-10 w-10 text-primary/30" />
                      <p className="text-xl font-body italic text-white/80 leading-relaxed font-light">
                        "{t.content}"
                      </p>
                    </div>
                    
                    <div className="mt-10 space-y-1">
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
