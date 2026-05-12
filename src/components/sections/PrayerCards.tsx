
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
    <section ref={ref} className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 text-center md:text-left"
        >
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-headline text-white leading-tight">Cartas de Oración</h2>
            <p className="text-foreground/50 max-w-md text-lg italic">
              Una colección sagrada para cada latido de tu vida.
            </p>
          </div>
          <button className="px-10 py-3 rounded-full border border-primary/30 text-primary text-sm font-bold tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500">
            Explorar Archivo
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PRAYERS.map((prayer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
            >
              <Card className="group glass-card overflow-hidden hover:border-primary/50 transition-all duration-700 hover:-translate-y-4">
                <div className={`h-1.5 w-full bg-gradient-to-r ${prayer.color}`} />
                <CardContent className="p-10 space-y-8">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-black opacity-60">{prayer.category}</span>
                  <h3 className="text-3xl font-headline text-white group-hover:text-primary transition-colors duration-500 leading-snug">{prayer.title}</h3>
                  <p className="text-foreground/50 italic leading-relaxed text-base">
                    "{prayer.excerpt}"
                  </p>
                  <div className="pt-6 flex items-center justify-between border-t border-white/5">
                    <div className="flex gap-6">
                      <button className="text-foreground/30 hover:text-primary hover:scale-125 transition-all">
                        <Heart className="h-5 w-5" />
                      </button>
                      <button className="text-foreground/30 hover:text-primary hover:scale-125 transition-all">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary/40 group-hover:text-primary transition-all font-bold">
                      Abrir <Eye className="h-3 w-3" />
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
