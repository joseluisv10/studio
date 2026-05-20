
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Heart, Loader2, WifiOff } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/use-reveal';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

export const FortalezaDiaria: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isTestMode, setIsTestMode] = useState(false);
  const { ref, isVisible } = useReveal();
  const db = useFirestore();

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const saveToFallback = (trimmedEmail: string) => {
    // Respaldo temporal en localStorage para pruebas sin conexión real
    try {
      const fallbackKey = 'fortaleza_subscribers_fallback';
      const existing = JSON.parse(localStorage.getItem(fallbackKey) || '[]');
      if (!existing.includes(trimmedEmail)) {
        existing.push({
          email: trimmedEmail,
          createdAt: new Date().toISOString(),
          source: "landing_page_fallback"
        });
        localStorage.setItem(fallbackKey, JSON.stringify(existing));
      }
      setIsTestMode(true);
      setSubmitted(true);
    } catch (e) {
      console.error("Error saving to fallback storage:", e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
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

    setLoading(true);

    // Timeout de seguridad de 10 segundos
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("TIMEOUT")), 10000)
    );

    try {
      if (!db) throw new Error("FIREBASE_NOT_INITIALIZED");

      const firestoreAction = (async () => {
        const docRef = doc(db, 'subscribers', trimmedEmail);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          return "EXISTS";
        }

        const subscriberData = {
          email: trimmedEmail,
          createdAt: serverTimestamp(),
          source: "landing_page",
          status: "pending_welcome_email"
        };
        
        await setDoc(docRef, subscriberData);
        return "SUCCESS";
      })();

      const result = await Promise.race([firestoreAction, timeoutPromise]);

      if (result === "EXISTS") {
        toast({
          title: "Ya registrado",
          description: "Este correo ya está consagrado en nuestra comunidad.",
          variant: "destructive",
        });
      } else if (result === "SUCCESS") {
        setSubmitted(true);
        toast({
          title: "Pacto de Luz Iniciado",
          description: "Gracias por unirte a Fortaleza del Alma. Tu correo ha sido registrado correctamente.",
        });
      }
    } catch (error: any) {
      console.error("Registro fallido:", error);
      
      const isNetworkError = error.message === "TIMEOUT" || 
                             error.code === 'unavailable' || 
                             error.message?.includes('offline') ||
                             error.message?.includes('network');

      if (isNetworkError) {
        // Activación de Fallback para entorno de pruebas/offline
        saveToFallback(trimmedEmail);
        toast({
          title: "Consagración en Modo Prueba",
          description: "No se pudo conectar con Firebase. Tu correo fue recibido en modo prueba local.",
        });
      } else {
        toast({
          title: "Error de registro",
          description: "No se pudo conectar con el santuario. Revisa tu conexión.",
          variant: "destructive",
        });

        if (error.code === 'permission-denied') {
          const permissionError = new FirestorePermissionError({
            path: `subscribers/${trimmedEmail}`,
            operation: 'create',
            requestResourceData: { email: trimmedEmail }
          } satisfies SecurityRuleContext);
          errorEmitter.emit('permission-error', permissionError);
        }
      }
    } finally {
      setLoading(false);
    }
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
                {isTestMode ? <WifiOff className="h-16 w-16 md:h-24 md:w-24 relative" /> : <CheckCircle2 className="h-16 w-16 md:h-24 md:w-24 relative" />}
              </div>
              <div className="text-2xl md:text-4xl font-headline italic text-white/90">
                {isTestMode ? "Recibido en Modo Prueba" : "Bienvenido al Refugio."}
              </div>
              <p className="text-primary/60 font-medium tracking-widest uppercase text-center text-[10px] md:text-xs max-w-md">
                {isTestMode 
                  ? "No pudimos conectar con el servidor, pero hemos guardado tu fe localmente para sincronizarla luego."
                  : "Gracias por unirte a Fortaleza del Alma. Tu correo ha sido registrado correctamente."}
              </p>
              <Button 
                variant="ghost" 
                onClick={() => { setSubmitted(false); setIsTestMode(false); }}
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
