
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Heart, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

export const FortalezaDiaria: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { ref, isVisible } = useReveal();
  const db = useFirestore();

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Campo requerido",
        description: "Por favor ingresa un correo.",
        variant: "destructive",
      });
      return;
    }

    const trimmedEmail = email.toLowerCase().trim();

    if (!validateEmail(trimmedEmail)) {
      toast({
        title: "Correo inválido",
        description: "Por favor ingresa un correo válido.",
        variant: "destructive",
      });
      return;
    }

    if (!db) {
      toast({
        title: "Error de inicialización",
        description: "El servicio de fe no está listo. Reintenta en unos segundos.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    const docRef = doc(db, 'suscriptores', trimmedEmail);
    const subscriberData = {
      email: trimmedEmail,
      createdAt: serverTimestamp(),
      source: "landing_fortaleza_del_alma"
    };
    
    // Iniciamos la escritura sin usar 'await' para aprovechar la latencia cero de la caché local
    setDoc(docRef, subscriberData, { merge: true })
      .catch(async (error) => {
        // Este bloque se ejecuta en segundo plano si la regla de seguridad falla en el servidor
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'write',
          requestResourceData: subscriberData
        } satisfies SecurityRuleContext);
        
        errorEmitter.emit('permission-error', permissionError);
        
        // Solo mostramos toast de error si es crítico para el usuario saber que falló el servidor
        // En una landing de suscripción, a menudo la caché local es suficiente para la experiencia.
      });

    // Actualizamos la UI inmediatamente para una experiencia fluida y cinemática
    // Esto evita que el botón se quede cargando si la red es lenta.
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      toast({
        title: "Pacto de Luz Iniciado",
        description: "🙏 Gracias por unirte a Fortaleza del Alma. Recibirás mensajes de fe y fortaleza.",
      });
    }, 600); // Pequeño retraso para que la animación se aprecie
  };

  return (
    <section ref={ref} className="py-20 md:py-40 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.05)_0%,_transparent_70%)]" />
      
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
          
          <div className="space-y-4 md:space-y-6">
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
              <Input 
                type="email" 
                placeholder="Tu esencia (email)..." 
                className="bg-black/60 border-white/5 h-14 md:h-20 rounded-full md:rounded-[2.5rem] px-6 md:px-10 text-base md:text-xl focus:ring-primary focus:border-primary/50 transition-all backdrop-blur-3xl text-white/80 placeholder:text-white/20"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <Button 
                type="submit" 
                disabled={loading}
                className="bg-primary hover:bg-primary/80 text-primary-foreground h-14 md:h-20 px-8 md:px-14 rounded-full md:rounded-[2.5rem] text-base md:text-xl font-bold tracking-widest uppercase transition-all cinematic-glow"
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
              <div className="text-2xl md:text-4xl font-headline italic text-white/90">Bienvenido al Refugio.</div>
              <p className="text-primary/60 font-medium tracking-widest uppercase text-[8px] md:text-xs">Tu viaje comienza con el primer rayo de sol.</p>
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
