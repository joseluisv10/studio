
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Bookmark, Heart, Share2, Eye } from 'lucide-react';

const PRAYERS = [
  {
    title: "Fortaleza en la Tormenta",
    category: "Protección",
    excerpt: "Padre, en los momentos de incertidumbre, sé mi roca inamovible...",
    color: "from-blue-500/10 to-transparent"
  },
  {
    title: "Gratitud por el Nuevo Día",
    category: "Mañana",
    excerpt: "Gracias por el aire que respiro y la luz que ilumina mi senda...",
    color: "from-amber-500/10 to-transparent"
  },
  {
    title: "Sanidad del Corazón",
    category: "Sanidad",
    excerpt: "Sana las heridas que no se ven, restaura mi espíritu con tu paz...",
    color: "from-red-500/10 to-transparent"
  },
  {
    title: "Sabiduría en Decisiones",
    category: "Dirección",
    excerpt: "Guía mis pasos para que mis elecciones honren tu propósito...",
    color: "from-emerald-500/10 to-transparent"
  }
];

export const PrayerCards: React.FC = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-headline text-white">Cartas de Oración</h2>
            <p className="text-foreground/60 max-w-md">
              Una colección sagrada para cada momento de tu vida. Guarda tus favoritas.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="px-6 py-2 rounded-full border border-primary/20 text-primary text-sm cursor-pointer hover:bg-primary/10 transition-colors">Ver Todas</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRAYERS.map((prayer, i) => (
            <Card key={i} className="group glass-card overflow-hidden hover:border-primary/40 transition-all duration-500 hover:-translate-y-2">
              <div className={`h-2 w-full bg-gradient-to-r ${prayer.color}`} />
              <CardContent className="p-8 space-y-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">{prayer.category}</span>
                <h3 className="text-2xl font-headline text-white group-hover:text-primary transition-colors">{prayer.title}</h3>
                <p className="text-foreground/60 italic leading-relaxed">
                  "{prayer.excerpt}"
                </p>
                <div className="pt-4 flex items-center justify-between border-t border-white/5">
                  <div className="flex gap-4">
                    <button className="text-foreground/40 hover:text-primary transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                    <button className="text-foreground/40 hover:text-primary transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 text-xs text-primary/60 hover:text-primary transition-colors">
                    <Eye className="h-3 w-3" /> Leer más
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
