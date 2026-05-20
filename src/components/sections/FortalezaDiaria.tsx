"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Heart, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

export const FortalezaDiaria: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState<boolean | null>(null);
  const { ref, isVisible } = useReveal();

  const ALLOWED_DOMAINS = [
    'gmail.com', 
    'hotmail.com', 
    'outlook.com', 
    'yahoo.com', 
    'icloud.com', 
    'live.com', 
    'msn.com', 
    'aol.com', 
    'protonmail.com'
  ];

  const validateEmailStrict = (email: string) => {
    const trimmed = email.toLowerCase().trim();
    
    // 1. Basic format regex
    const formatRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!formatRegex.test(trimmed)) return false;

    // 2. Block invalid characters/patterns
    if (trimmed.includes(' ') || trimmed.includes('..') || trimmed.endsWith('.')) return false;

    // 3. Domain whitelist
    const parts = trimmed.split('@');
    if (parts.length !== 2) return false;
    
    const domain = parts[1];
    return ALLOWED_DOMAINS.includes(domain);
  };

  useEffect(() => {
    if (email.length > 0) {
      setIsEmailValid(validateEmailStrict(email));
    } else {
      setIsEmailValid(null);
    }
  }, [email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Integración real de email pendiente para producción.
    
    const trimmedEmail = email.toLowerCase().trim();

    if (!trimmedEmail) {
      toast({
        title: "Campo requerido",
        description: "Por favor ingresa un correo.",
        variant: "destructive",
      });
      return;
    }

    if (!validateEmailStrict(trimmedEmail)) {
      setIsEmailValid(false);
      toast({
        title: "Correo no admitido",
        description: "Por favor ingresa un correo válido de uso común (Gmail, Hotmail, etc).",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Simulamos un breve retraso para dar sensación de procesamiento premium
    setTimeout(() => {
      setSubmitted(true);
      setEmail('');
      setLoading(false);
      setIsEmailValid(null);
      toast({
        title: "Solicitud Recibida",
        description: "Gracias por unirte a Fortaleza del Alma. Hemos recibido tu solicitud correctamente.",
      });
    }, 600);
  };

  return (
    <section ref={ref} className="py-20 md:py-40 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.03)_0%,_transparent_75%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto glass-card border-white/5 p-8 md:p-32 rounded-[2rem] md:rounded-[4rem] text-center space-y-8 md:space-y-12 relative"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 md:w-64 h-32 md:h-64 bg-primary/5 blur-[60px] md:blur-[100px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-32 md:w-64 h-32 md:h-64 bg-accent/5 blur-[60px] md:blur-[100px] rounded-full" />

          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 md:w-28 md:h-28 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-10 border border-primary/20 cinematic-glow"
          >
            <Heart className="h-8 w-8 md:h-12 md:w-12 text-primary fill-primary/20" />
          </motion.div>
          
          <div className="space-y-4 md:space-y-6 relative">
            {/* Subtle radial illumination behind title */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-32 md:h-64 title-radial-glow pointer-events-none -z-10" />
            
            <h2 className="text-4xl md:text-8xl font-headline text-white leading-tight">Fortaleza Diaria</h2>
            <p className="text-base md:text-2xl text-foreground/50 max-w-2xl mx-auto italic font-light leading-relaxed">
              Recibe cada amanecer una dosis de sabiduría eterna. Una pausa sagrada para elevar tu espíritu antes de que el mundo despierte.
            </p>
          </div>

          {!submitted ? (
            <motion.form 
              onSubmit={handleSubmit} 
              className="flex flex-col md:flex-row gap-4 md:gap-6 max-w-2xl mx-auto pt-6 md:pt-10"
            >
              <div className="flex-1 relative">
                <Input 
                  type="email" 
                  placeholder="Tu esencia (email)..." 
                  className={cn(
                    "bg-black/60 border-white/5 h-14 md:h-20 rounded-full md:rounded-[2.5rem] px-6 md:px-10 text-base md:text-xl transition-all backdrop-blur-3xl text-white/80 placeholder:text-white/20",
                    isEmailValid === true && "border-primary/50 ring-1 ring-primary/20",
                    isEmailValid === false && "border-red-500/30 ring-1 ring-red-500/10"
                  )}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="bg-primary hover:bg-primary/80 text-primary-foreground h-14 md:h-20 px-8 md:px-14 rounded-full md:rounded-[2.5rem] text-base md:text-xl font-bold tracking-widest uppercase transition-all cinematic-glow min-w-[200px]"
              >
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : 'Consagrar'}
              </Button>
            </motion.form>
          ) : (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4 md:gap-6 pt-6 md:pt-10 text-primary"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                <CheckCircle2 className="h-16 w-16 md:h-24 md:w-24 relative" />
              </div>
              <div className="text-2xl md:text-4xl font-headline italic text-white/90">
                Bienvenido al Refugio.
              </div>
              <p className="text-primary/60 font-medium tracking-widest uppercase text-center text-[10px] md:text-xs max-w-md">
                Gracias por unirte a Fortaleza del Alma. Hemos recibido tu solicitud correctamente.
              </p>
              <Button 
                variant="ghost" 
                onClick={() => setSubmitted(false)}
                className="text-white/20 hover:text-white/40 uppercase tracking-widest text-[8px]"
              >
                Registrar otro correo
              </Button>
            </motion.div>
          )}
          
          <div className="pt-8 md:pt-16 flex flex-col items-center gap-3">
            <div className="h-px w-16 md:w-24 bg-white/10" />
            <p className="text-[7px] md:text-[10px] text-foreground/20 uppercase tracking-[0.3em] md:tracking-[0.6em] font-black text-center">
              Privacidad Sagrada • Sin Interrupciones • Solo Luz
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
