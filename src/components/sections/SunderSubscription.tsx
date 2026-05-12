
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, CheckCircle2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';

export const SunderSubscription: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { ref, isVisible } = useReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setSubmitted(true);
    toast({
      title: "Pacto de Luz Iniciado",
      description: "Recibirás tu primera fortaleza mañana al amanecer.",
    });
  };

  return (
    <section ref={ref} className="py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto glass-card border-white/5 p-16 md:p-32 rounded-[4rem] text-center space-y-12 relative"
        >
          {/* Decorative Corner Glows */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full" />

          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/20 cinematic-glow"
          >
            <Send className="h-10 w-10 text-primary" />
          </motion.div>
          
          <div className="space-y-6">
            <h2 className="text-5xl md:text-8xl font-headline text-white leading-tight">Sunder</h2>
            <p className="text-xl md:text-2xl text-foreground/50 max-w-2xl mx-auto italic font-light leading-relaxed">
              Recibe cada amanecer una dosis de fortaleza eterna. Una pausa sagrada en el ruido del mundo.
            </p>
          </div>

          {!submitted ? (
            <motion.form 
              onSubmit={handleSubmit} 
              className="flex flex-col md:flex-row gap-6 max-w-2xl mx-auto pt-10"
            >
              <Input 
                type="email" 
                placeholder="tu@esencia.com" 
                className="bg-black/40 border-white/5 h-20 rounded-[2rem] px-10 text-xl focus:ring-primary focus:border-primary/50 transition-all backdrop-blur-xl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="bg-primary hover:bg-primary/80 text-primary-foreground h-20 px-14 rounded-[2rem] text-xl font-black tracking-widest uppercase transition-all hover:scale-105 active:scale-95 cinematic-glow">
                Suscribirme
              </Button>
            </motion.form>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-6 pt-10 text-primary"
            >
              <CheckCircle2 className="h-20 w-20" />
              <div className="text-3xl font-headline italic">Bienvenido al Refugio.</div>
            </motion.div>
          )}
          
          <p className="text-[10px] text-foreground/20 uppercase tracking-[0.5em] pt-12 font-bold">
            Privacidad sagrada. Sin interrupciones. Solo luz.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
