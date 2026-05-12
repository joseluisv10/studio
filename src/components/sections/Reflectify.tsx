"use client";

import React, { useState } from 'react';
import { generatePersonalizedReflection } from '@/ai/flows/generate-personalized-reflection';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Sparkles, Loader2, BookOpen, Quote, Share2 } from 'lucide-react';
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
    if (!emotion.trim() && !scripture.trim()) {
      toast({
        title: "Petición requerida",
        description: "Por favor, cuéntanos cómo te sientes o danos un versículo para reflexionar.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setReflection(null);
    try {
      const result = await generatePersonalizedReflection({
        emotionalState: emotion,
        scriptureInput: scripture,
      });
      setReflection(result);
      toast({
        title: "Luz recibida",
        description: "Tu reflexión personalizada ha sido generada con éxito.",
      });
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
    <section id="reflexiones" ref={ref} className="py-24 md:py-48 relative overflow-hidden bg-secondary/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center mb-16 md:mb-32 space-y-6 md:space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] md:text-[12px] uppercase tracking-[0.4em] font-bold">
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span>Reflexiones del Alma</span>
          </div>
          <h2 className="text-4xl md:text-8xl font-headline text-white italic">Sabiduría Divina</h2>
          <p className="text-lg md:text-2xl text-foreground/50 max-w-3xl mx-auto font-light leading-relaxed italic">
            Convierte tus sentimientos en fortaleza. Sintoniza con principios bíblicos para encontrar la paz que sobrepasa todo entendimiento.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-24 items-stretch max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="glass-card p-8 md:p-14 space-y-10 md:space-y-12 h-full flex flex-col justify-between border-white/10">
              <div className="space-y-10 md:space-y-12">
                <div className="space-y-4 md:space-y-6">
                  <label className="text-[10px] md:text-[12px] font-black text-primary uppercase tracking-[0.4em] block opacity-80">¿Cómo está tu corazón hoy?</label>
                  <Textarea 
                    placeholder="Ej. Me siento abrumado por las dudas..." 
                    className="bg-black/40 border-white/10 focus:border-primary/50 min-h-[160px] md:min-h-[200px] text-lg md:text-xl p-6 md:p-8 rounded-[2rem] resize-none transition-all placeholder:text-white/10"
                    value={emotion}
                    onChange={(e) => setEmotion(e.target.value)}
                  />
                </div>
                
                <div className="space-y-4 md:space-y-6">
                  <label className="text-[10px] md:text-[12px] font-black text-primary uppercase tracking-[0.4em] block opacity-80">Versículo Clave (Opcional)</label>
                  <div className="relative">
                    <BookOpen className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 h-5 md:h-6 w-5 md:w-6 text-primary/40" />
                    <Input 
                      placeholder="Filipenses 4:13" 
                      className="bg-black/40 border-white/10 focus:border-primary/50 pl-16 md:pl-20 h-16 md:h-20 rounded-[2rem] text-lg md:text-xl transition-all placeholder:text-white/10"
                      value={scripture}
                      onChange={(e) => setScripture(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-16 md:h-24 rounded-[2rem] cinematic-glow text-lg md:text-2xl font-bold tracking-widest uppercase mt-10 md:mt-0 transition-all hover:scale-[1.02] active:scale-95"
              >
                {loading ? <Loader2 className="animate-spin mr-3 h-6 w-6" /> : <Sparkles className="mr-3 h-6 w-6" />}
                {loading ? 'Consultando...' : 'Generar Reflexión'}
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[400px] md:min-h-[600px] flex items-center justify-center glass-card rounded-[3rem] p-8 md:p-16 overflow-hidden border-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {reflection ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8 md:space-y-10 text-center relative z-10 w-full"
                >
                  <div className="relative">
                    <Quote className="absolute -top-10 md:-top-16 left-1/2 -translate-x-1/2 h-10 w-10 md:h-20 md:w-20 text-primary/10" />
                    <div className="text-base md:text-xl font-body text-white/90 leading-relaxed italic px-4 md:px-8 max-h-[450px] overflow-y-auto whitespace-pre-wrap text-left custom-scrollbar">
                      {reflection}
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col md:flex-row gap-4 justify-center items-center"
                  >
                    <Button 
                      variant="ghost" 
                      className="text-primary hover:text-white uppercase tracking-[0.4em] text-[10px] md:text-[11px] font-black transition-all" 
                      onClick={() => setReflection(null)}
                    >
                      Nueva Consulta
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-primary/20 text-primary hover:bg-primary/10 uppercase tracking-[0.4em] text-[10px] md:text-[11px] font-black rounded-full px-6"
                      onClick={() => {
                        navigator.clipboard.writeText(reflection);
                        toast({ title: "Copiado", description: "La reflexión se ha copiado al portapapeles." });
                      }}
                    >
                      <Share2 className="mr-2 h-4 w-4" /> Compartir
                    </Button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center space-y-10 md:space-y-12 opacity-30"
                >
                  <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border border-dashed border-primary/50 flex items-center justify-center mx-auto animate-slow-rotate">
                    <Sparkles className="h-8 w-8 md:h-12 md:w-12 text-primary" />
                  </div>
                  <p className="text-xl md:text-3xl font-headline italic tracking-wide">Tu reflexión aparecerá aquí...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
