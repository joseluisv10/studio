"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Share2, Eye } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';
import { motion } from 'framer-motion';

const PRAYERS = [
  {
    title: "Fortaleza en la Tormenta",
    category: "Protección",
    excerpt: "Padre, en los momentos de incertidumbre, sé mi roca inamovible...",
    color: "from-blue-500/20 to-transparent"
  },
  {
    title: "Gratitud por el Nuevo Día",
    category: "Mañana",
    excerpt: "Gracias por el aire que respiro y la luz que ilumina mi senda...",
    color: "from-amber-500/20 to-transparent"
  },
  {
    title: "Sanidad del Corazón",
    category: "Sanidad",
    excerpt: "Sana las heridas que no se ven, restaura mi espíritu con tu paz...",
    color: "from-red-500/20 to-transparent"
  },
  {
    title: "Sabiduría en Decisiones",
    category: "Dirección",
    excerpt: "Guía mis pasos para que mis elecciones honren tu propósito...",
    color: "from-emerald-500/20 to-transparent"
  }
];

export const PrayerCards: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className="py-32 md:py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-24 md:mb-32 gap-10 text-center md:text-left"
        >
          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-headline text-white leading-tight">Cartas de Oración</h2>
            <p className="text-foreground/50 max-w-lg text-xl italic font-light">
              Una colección sagrada para cada latido de tu vida, diseñada para elevar tu espíritu en la intimidad.
            </p>
          </div>
          <button className="px-14 py-4 rounded-full border border-primary/30 text-primary text-sm font-bold tracking-[0.3em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-700 hover:scale-105 active:scale-95">
            Explorar Archivo
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {PRAYERS.map((prayer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="group glass-card overflow-hidden hover:border-primary/50 transition-all duration-700 hover:-translate-y-6 cinematic-glow">
                <div className={`h-1.5 w-full bg-gradient-to-r ${prayer.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                <CardContent className="p-10 md:p-14 space-y-10">
                  <span className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-primary font-black opacity-60 group-hover:opacity-100 transition-opacity">{prayer.category}</span>
                  <h3 className="text-3xl md:text-4xl font-headline text-white group-hover:text-primary transition-colors duration-700 leading-snug">{prayer.title}</h3>
                  <p className="text-foreground/50 italic leading-relaxed text-lg font-light">
                    "{prayer.excerpt}"
                  </p>
                  <div className="pt-8 flex items-center justify-between border-t border-white/5">
                    <div className="flex gap-8">
                      <button className="text-foreground/30 hover:text-primary hover:scale-125 transition-all duration-500">
                        <Heart className="h-6 w-6" />
                      </button>
                      <button className="text-foreground/30 hover:text-primary hover:scale-125 transition-all duration-500">
                        <Share2 className="h-6 w-6" />
                      </button>
                    </div>
                    <button className="flex items-center gap-3 text-[10px] md:text-[12px] uppercase tracking-[0.3em] text-primary/40 group-hover:text-primary transition-all duration-500 font-bold">
                      Abrir <Eye className="h-4 w-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};