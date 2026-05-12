
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, CheckCircle2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const SunderSubscription: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate API call
    setSubmitted(true);
    toast({
      title: "Suscripción Exitosa",
      description: "Recibirás tu primera fortaleza mañana al amanecer.",
    });
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-card border-primary/20 p-12 md:p-20 rounded-[3rem] text-center space-y-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
            <Send className="h-8 w-8 text-primary" />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline text-white">Sunder Subscription</h2>
            <p className="text-lg text-foreground/60 max-w-xl mx-auto italic">
              Recibe cada mañana una dosis de fortaleza espiritual directamente en tu correo. Una pausa necesaria en un mundo ruidoso.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto pt-8">
              <Input 
                type="email" 
                placeholder="tu@email.com" 
                className="bg-black/50 border-white/10 h-14 rounded-full px-8 text-lg focus:ring-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 rounded-full text-lg font-bold transition-all hover:scale-105">
                Suscribirme
              </Button>
            </form>
          ) : (
            <div className="animate-fade-in flex flex-col items-center gap-4 pt-8 text-primary">
              <CheckCircle2 className="h-12 w-12" />
              <div className="text-xl font-headline italic">¡Bienvenido a la comunidad!</div>
            </div>
          )}
          
          <p className="text-[10px] text-foreground/30 uppercase tracking-[0.2em] pt-8">
            Sin spam. Solo luz. Cancela cuando quieras.
          </p>
        </div>
      </div>
    </section>
  );
};
