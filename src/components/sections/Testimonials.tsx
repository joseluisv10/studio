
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
    hint: "woman portrait"
  },
  {
    name: "Carlos M.",
    role: "Seguidor desde 2024",
    content: "La ansiedad me paralizaba. No podía salir de mi casa. A través de las reflexiones diarias y las oraciones, encontré una paz que no entiendo pero que siento profundamente.",
    avatarId: "portrait-marcos",
    hint: "young man"
  },
  {
    name: "Claudia S.",
    role: "Restaurada por Su Gracia",
    content: "Después de años de distanciamiento familiar, la palabra diaria me dio el valor para perdonar. Mi familia ha sido restaurada y mi corazón por fin descansa.",
    avatarId: "portrait-claudia",
    hint: "elderly woman"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-48 bg-[#080808] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="text-center mb-32 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.2em] font-bold mx-auto mb-4">
              <Star className="h-3 w-3 fill-primary" />
              <span>Historias de Esperanza</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-headline text-white leading-tight">
              Vidas que Han Sido <span className="text-primary italic">Tocadas</span>
            </h2>
            <p className="text-lg md:text-xl text-foreground/40 max-w-3xl mx-auto font-light leading-relaxed">
              Historias reales de personas que encontraron paz, restauración y propósito a través de la fe inquebrantable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {STORIES.map((t, i) => {
              const imgData = PlaceHolderImages.find(img => img.id === t.avatarId);
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row gap-8 bg-[#0D0D0D] border border-white/5 p-8 md:p-10 rounded-[2rem] group hover:border-primary/10 transition-all duration-700 shadow-2xl relative overflow-hidden"
                >
                  {/* Portrait Column */}
                  <div className="relative shrink-0 w-full md:w-48 lg:w-56">
                    <div className="aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-white/5 shadow-inner relative">
                      <Image 
                        src={imgData?.imageUrl || ''} 
                        alt={t.name}
                        fill
                        className="object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-[2s] scale-105"
                        data-ai-hint={t.hint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="flex flex-col justify-between pt-2">
                    <div className="space-y-6">
                      <Quote className="h-8 w-8 text-primary/40 fill-primary/10" />
                      <p className="text-lg md:text-xl font-body italic text-white/80 leading-relaxed font-light">
                        "{t.content}"
                      </p>
                    </div>
                    
                    <div className="mt-8 space-y-1">
                      <div className="text-xl font-headline text-white/90">{t.name}</div>
                      <div className="text-[9px] text-foreground/30 uppercase tracking-[0.3em] font-bold">{t.role}</div>
                    </div>
                  </div>
                  
                  {/* Subtle Background Glow */}
                  <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary/5 blur-[100px] rounded-full group-hover:bg-primary/10 transition-colors pointer-events-none" />
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-40 text-center"
          >
            <div className="h-px w-24 bg-primary/10 mx-auto mb-10" />
            <p className="text-[9px] text-foreground/20 uppercase tracking-[0.5em] font-medium max-w-md mx-auto leading-loose">
              Cada rostro es un testimonio viviente de que la fe puede restaurar lo que el mundo ha roto.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
