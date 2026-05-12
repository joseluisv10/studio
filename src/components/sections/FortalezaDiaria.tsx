"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, CheckCircle2, Heart } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';

export const FortalezaDiaria: React.FC = () => {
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
    <section ref={ref} className="py-24 md:py-40 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.05)_0%,_transparent_70%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto glass-card border-white/5 p-12 md:p-32 rounded-[3rem] md:rounded-[4rem] text-center space-y-12 relative"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full" />

          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 md:w-28 md:h-28 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-primary/20 cinematic-glow"
          >
            <Heart className="h-10 w-10 md:h-12 md:w-12 text-primary fill-primary/20" />
          </motion.div>
          
          <div className="space-y-6">
            <h2 className="text-4xl md:text-8xl font-headline text-white leading-tight">Fortaleza Diaria</h2>
            <p className="text-lg md:text-2xl text-foreground/50 max-w-2xl mx-auto italic font-light leading-relaxed">
              Recibe cada amanecer una dosis de sabiduría eterna. Una pausa sagrada para elevar tu espíritu antes de que el mundo despierte.
            </p>
          </div>

          {!submitted ? (
            <motion.form 
              onSubmit={handleSubmit} 
              className="flex flex-col md:flex-row gap-4 md:gap-6 max-w-2xl mx-auto pt-10"
            >
              <Input 
                type="email" 
                placeholder="Tu esencia (email)..." 
                className="bg-black/60 border-white/5 h-16 md:h-20 rounded-full md:rounded-[2.5rem] px-8 md:px-10 text-lg md:text-xl focus:ring-primary focus:border-primary/50 transition-all backdrop-blur-3xl text-white/80 placeholder:text-white/20"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="bg-primary hover:bg-primary/80 text-primary-foreground h-16 md:h-20 px-10 md:px-14 rounded-full md:rounded-[2.5rem] text-lg md:text-xl font-bold tracking-widest uppercase transition-all hover:scale-105 cinematic-glow">
                Consagrar
              </Button>
            </motion.form>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-6 pt-10 text-primary"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                <CheckCircle2 className="h-20 w-20 md:h-24 md:w-24 relative" />
              </div>
              <div className="text-3xl md:text-4xl font-headline italic text-white/90">Bienvenido al Refugio.</div>
              <p className="text-primary/60 font-medium tracking-widest uppercase text-[10px] md:text-xs">Tu viaje comienza con el primer rayo de sol.</p>
            </motion.div>
          )}
          
          <div className="pt-8 md:pt-16 flex flex-col items-center gap-4">
            <div className="h-px w-24 bg-white/10" />
            <p className="text-[9px] md:text-[10px] text-foreground/20 uppercase tracking-[0.4em] md:tracking-[0.6em] font-black">
              Privacidad Sagrada • Sin Interrupciones • Solo Luz
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
