"use client";

import React, { useState } from 'react';
import { generatePersonalizedReflection } from '@/ai/flows/generate-personalized-reflection';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Sparkles, Loader2, BookOpen, Quote } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';

export const Reflectify: React.FC = () => {
  const [emotion, setEmotion] = useState('');
  const [scripture, setScripture] = useState('');
  const [reflection, setReflection] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { ref, isVisible } = useReveal();

  const handleGenerate = async () => {
    if (!emotion && !scripture) {
      toast({
        title: "Petición requerida",
        description: "Por favor, cuéntanos cómo te sientes o danos un versículo.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await generatePersonalizedReflection({
        emotionalState: emotion,
        scriptureInput: scripture,
      });
      setReflection(result);
    } catch (error) {
      toast({
        title: "Sin conexión",
        description: "No pudimos conectar con la sabiduría divina en este momento. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden bg-secondary/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2 }}
          className="max-w-4xl mx-auto text-center mb-12 md:mb-24 space-y-4 md:space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 md:px-6 py-1.5 md:py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold">
            <Sparkles className="h-3 w-3" />
            <span>Reflexiones del Alma</span>
          </div>
          <h2 className="text-3xl md:text-7xl font-headline text-white italic">Sabiduría Divina</h2>
          <p className="text-base md:text-xl text-foreground/50 max-w-2xl mx-auto font-light leading-relaxed">
            Convierte tus sentimientos en fortaleza. Sintoniza con principios bíblicos para encontrar la paz que sobrepasa todo entendimiento.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-20 items-stretch max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Card className="glass-card p-6 md:p-10 space-y-6 md:space-y-8 h-full flex flex-col justify-between">
              <div className="space-y-6 md:space-y-8">
                <div className="space-y-3 md:space-y-4">
                  <label className="text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] block opacity-70">¿Cómo está tu corazón hoy?</label>
                  <Textarea 
                    placeholder="Ej. Me siento abrumado por las dudas..." 
                    className="bg-black/40 border-white/5 focus:border-primary/30 min-h-[120px] md:min-h-[140px] text-base md:text-lg p-5 md:p-6 rounded-2xl resize-none transition-all placeholder:text-white/10"
                    value={emotion}
                    onChange={(e) => setEmotion(e.target.value)}
                  />
                </div>
                
                <div className="space-y-3 md:space-y-4">
                  <label className="text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] block opacity-70">Versículo Clave (Opcional)</label>
                  <div className="relative">
                    <BookOpen className="absolute left-5 md:left-6 top-1/2 -translate-y-1/2 h-4 md:h-5 w-4 md:w-5 text-primary/30" />
                    <Input 
                      placeholder="Filipenses 4:13" 
                      className="bg-black/40 border-white/5 focus:border-primary/30 pl-12 md:pl-14 h-14 md:h-16 rounded-2xl text-base md:text-lg transition-all placeholder:text-white/10"
                      value={scripture}
                      onChange={(e) => setScripture(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/80 text-primary-foreground h-14 md:h-20 rounded-2xl cinematic-glow text-base md:text-lg font-bold tracking-widest uppercase mt-6 md:mt-0"
              >
                {loading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : <Sparkles className="mr-2 h-5 w-5" />}
                {loading ? 'Consultando...' : 'Generar Reflexión'}
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative min-h-[300px] md:min-h-[500px] flex items-center justify-center glass-card rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {reflection ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6 md:space-y-12 text-center"
                >
                  <div className="relative">
                    <Quote className="absolute -top-6 md:-top-12 left-1/2 -translate-x-1/2 h-8 w-8 md:h-16 md:w-16 text-primary/10" />
                    <div className="text-lg md:text-3xl font-headline text-white leading-relaxed italic px-2">
                      {reflection}
                    </div>
                  </div>
                  <Button variant="ghost" className="text-primary hover:text-white uppercase tracking-[0.4em] text-[9px] md:text-[10px] font-black" onClick={() => setReflection(null)}>
                    Nueva Consulta
                  </Button>
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center space-y-6 md:space-y-8 opacity-20"
                >
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-dashed border-primary/50 flex items-center justify-center mx-auto animate-slow-rotate">
                    <Sparkles className="h-6 w-6 md:h-10 md:w-10 text-primary" />
                  </div>
                  <p className="text-base md:text-xl font-headline italic">Tu reflexión aparecerá aquí...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
