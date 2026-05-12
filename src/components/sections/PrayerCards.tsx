"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Share2, Eye, X } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { cn } from '@/lib/utils';

const PRAYERS = [
  {
    id: "fortaleza-tormenta",
    title: "Fortaleza en la Tormenta",
    category: "Protección",
    excerpt: "Padre, en los momentos de incertidumbre, sé mi roca inamovible...",
    fullText: "Padre Celestial, en medio de los vientos de incertidumbre y las olas de la duda, vengo ante Ti buscando refugio. Sé mi roca inamovible y mi fortaleza segura. Que Tu paz, que sobrepasa todo entendimiento, guarde mi corazón y mis pensamientos en Cristo Jesús. No temeré, porque Tú estás conmigo; Tu vara y Tu cayado me infundirán aliento.",
    verse: "Salmos 46:1 - Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
    color: "from-blue-500/20 to-transparent"
  },
  {
    id: "gratitud-nuevo-dia",
    title: "Gratitud por el Nuevo Día",
    category: "Mañana",
    excerpt: "Gracias por el aire que respiro y la luz que ilumina mi senda...",
    fullText: "Señor, Te doy gracias por el regalo de este nuevo día. Gracias por el aire que respiro, por la luz del sol que ilumina mi camino y por Tu misericordia que se renueva cada mañana. Que mis acciones hoy glorifiquen Tu nombre y que pueda ser un reflejo de Tu amor para todos los que encuentre. Guía mis pasos y abre mis oídos a Tu voz.",
    verse: "Lamentaciones 3:22-23 - Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.",
    color: "from-amber-500/20 to-transparent"
  },
  {
    id: "sanidad-corazon",
    title: "Sanidad del Corazón",
    category: "Sanidad",
    excerpt: "Sana las heridas que no se ven, restaura mi espíritu con tu paz...",
    fullText: "Espíritu Santo, Tú que conoces lo más profundo de mi ser, Te entrego mis heridas, mis decepciones y mis dolores. Sana las cicatrices que no se ven, restaura mi espíritu con Tu bálsamo consolador. Ayúdame a perdonar como Tú perdonas y a encontrar en Tu amor la plenitud que mi alma anhela. Renueva mis fuerzas y devuélveme el gozo de Tu salvación.",
    verse: "Salmos 147:3 - Él sana a los quebrantados de corazón, y venda sus heridas.",
    color: "from-red-500/20 to-transparent"
  },
  {
    id: "sabiduria-decisiones",
    title: "Sabiduría en Decisiones",
    category: "Dirección",
    excerpt: "Guía mis pasos para que mis elecciones honren tu propósito...",
    fullText: "Padre de Sabiduría, me encuentro ante encrucijadas y necesito Tu luz. Guía mis pasos para que mis elecciones no solo sean acertadas, sino que honren Tu propósito eterno para mi vida. Abre mis ojos espirituales para ver las oportunidades que Tú pones y dame el valor para seguir el camino que has trazado. Que mi voluntad se alinee con la Tuya.",
    verse: "Santiago 1:5 - Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.",
    color: "from-emerald-500/20 to-transparent"
  }
];

export const PrayerCards: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const cardsRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedPrayer, setSelectedPrayer] = useState<typeof PRAYERS[0] | null>(null);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('fortaleza-favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading favorites", e);
      }
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('fortaleza-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(id);
      if (isFav) {
        toast({ title: "Removida", description: "Oración eliminada de tus favoritos." });
        return prev.filter(f => f !== id);
      } else {
        toast({ title: "Guardada", description: "Oración guardada en tu santuario personal." });
        return [...prev, id];
      }
    });
  };

  const handleShare = async (prayer: typeof PRAYERS[0]) => {
    const shareData = {
      title: `Fortaleza del Alma: ${prayer.title}`,
      text: `"${prayer.fullText}"\n\n— ${prayer.verse}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n\n${shareData.text}`);
        toast({ title: "Copiado", description: "Oración copiada al portapapeles para compartir." });
      }
    } catch (err) {
      console.error("Error sharing", err);
    }
  };

  const scrollToCards = () => {
    cardsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
          <button 
            onClick={scrollToCards}
            className="px-14 py-4 rounded-full border border-primary/30 text-primary text-sm font-bold tracking-[0.3em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-700 hover:scale-105 active:scale-95 cinematic-glow"
          >
            Ver Todas las Oraciones
          </button>
        </motion.div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 scroll-mt-32">
          {PRAYERS.map((prayer, i) => {
            const isFavorite = favorites.includes(prayer.id);
            return (
              <motion.div
                key={prayer.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="group glass-card overflow-hidden hover:border-primary/50 transition-all duration-700 hover:-translate-y-6 cinematic-glow h-full flex flex-col">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${prayer.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                  <CardContent className="p-8 md:p-10 space-y-8 flex flex-col flex-1">
                    <span className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-primary font-black opacity-60 group-hover:opacity-100 transition-opacity">{prayer.category}</span>
                    <h3 className="text-3xl font-headline text-white group-hover:text-primary transition-colors duration-700 leading-tight">{prayer.title}</h3>
                    <p className="text-foreground/50 italic leading-relaxed text-base font-light line-clamp-4">
                      "{prayer.excerpt}"
                    </p>
                    <div className="pt-6 mt-auto flex items-center justify-between border-t border-white/5">
                      <div className="flex gap-6">
                        <button 
                          onClick={() => toggleFavorite(prayer.id)}
                          className={cn(
                            "transition-all duration-500 hover:scale-125",
                            isFavorite ? "text-primary drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]" : "text-foreground/30 hover:text-primary"
                          )}
                        >
                          <Heart className={cn("h-5 w-5", isFavorite && "fill-primary")} />
                        </button>
                        <button 
                          onClick={() => handleShare(prayer)}
                          className="text-foreground/30 hover:text-primary hover:scale-125 transition-all duration-500"
                        >
                          <Share2 className="h-5 w-5" />
                        </button>
                      </div>
                      <button 
                        onClick={() => setSelectedPrayer(prayer)}
                        className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary/40 group-hover:text-primary transition-all duration-500 font-bold"
                      >
                        Abrir <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Prayer Details Modal */}
      <Dialog open={!!selectedPrayer} onOpenChange={(open) => !open && setSelectedPrayer(null)}>
        <DialogContent className="max-w-2xl bg-[#0a0a0a] border-white/10 p-0 overflow-hidden rounded-[2rem] md:rounded-[3rem]">
          <div className="relative p-8 md:p-16 space-y-10">
            {/* Background Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -z-10" />
            
            <DialogHeader className="space-y-4 text-center md:text-left">
              <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-black opacity-60">
                {selectedPrayer?.category}
              </span>
              <DialogTitle className="text-4xl md:text-6xl font-headline text-white italic leading-tight">
                {selectedPrayer?.title}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-8">
              <div className="text-lg md:text-2xl text-white/80 italic font-light leading-relaxed font-body">
                "{selectedPrayer?.fullText}"
              </div>
              
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5">
                <div className="h-px w-8 bg-primary/30 mt-3 hidden md:block" />
                <p className="text-sm md:text-lg text-primary/60 font-medium italic">
                  {selectedPrayer?.verse}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-6 border-t border-white/10">
              <button 
                onClick={() => selectedPrayer && toggleFavorite(selectedPrayer.id)}
                className={cn(
                  "flex-1 h-14 rounded-full border flex items-center justify-center gap-3 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500",
                  selectedPrayer && favorites.includes(selectedPrayer.id) 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-transparent text-primary border-primary/30 hover:bg-primary/10"
                )}
              >
                <Heart className={cn("h-4 w-4", selectedPrayer && favorites.includes(selectedPrayer.id) && "fill-primary-foreground")} />
                {selectedPrayer && favorites.includes(selectedPrayer.id) ? "Favorito" : "Guardar"}
              </button>
              <button 
                onClick={() => selectedPrayer && handleShare(selectedPrayer)}
                className="flex-1 h-14 rounded-full bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 flex items-center justify-center gap-3 text-xs font-bold tracking-[0.2em] uppercase transition-all"
              >
                <Share2 className="h-4 w-4" /> Compartir
              </button>
            </div>

            <DialogClose className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/40">
              <X className="h-6 w-6" />
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};