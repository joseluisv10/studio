
"use client";

import React, { useState } from 'react';
import { generatePersonalizedReflection } from '@/ai/flows/generate-personalized-reflection';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2, BookOpen, Quote } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const Reflectify: React.FC = () => {
  const [emotion, setEmotion] = useState('');
  const [scripture, setScripture] = useState('');
  const [reflection, setReflection] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!emotion && !scripture) {
      toast({
        title: "Entrada requerida",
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
        title: "Error",
        description: "No pudimos conectar con la sabiduría divina en este momento. Inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-secondary/50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm mb-4">
            <Sparkles className="h-4 w-4" />
            <span>Reflectify Tool</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-headline text-white italic">Generador de Sabiduría</h2>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto">
            Recibe una reflexión personalizada basada en principios bíblicos adaptada a tu estado emocional actual.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Card className="glass-card border-white/5 p-8 space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-primary uppercase tracking-widest block">¿Cómo te sientes hoy?</label>
              <Textarea 
                placeholder="Ej. Me siento ansioso por el futuro o agradecido por mi familia..." 
                className="bg-black/40 border-white/10 focus:border-primary/50 min-h-[120px]"
                value={emotion}
                onChange={(e) => setEmotion(e.target.value)}
              />
            </div>
            
            <div className="space-y-4">
              <label className="text-sm font-medium text-primary uppercase tracking-widest block">Versículo específico (Opcional)</label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/50" />
                <Input 
                  placeholder="Salmos 23:1" 
                  className="bg-black/40 border-white/10 focus:border-primary/50 pl-10"
                  value={scripture}
                  onChange={(e) => setScripture(e.target.value)}
                />
              </div>
            </div>

            <Button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl cinematic-glow"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
              {loading ? 'Sincronizando...' : 'Generar Reflexión'}
            </Button>
          </Card>

          <div className="relative min-h-[400px] flex items-center justify-center">
            {reflection ? (
              <div className="animate-fade-in space-y-8">
                <div className="relative">
                  <Quote className="absolute -top-10 -left-6 h-12 w-12 text-primary/10" />
                  <div className="text-xl md:text-2xl font-headline text-foreground leading-relaxed italic border-l-4 border-primary pl-8 py-2">
                    {reflection}
                  </div>
                </div>
                <Button variant="ghost" className="text-primary hover:text-white" onClick={() => setReflection(null)}>
                  Reiniciar
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-6 opacity-30">
                <div className="w-20 h-20 rounded-full border border-dashed border-primary/50 flex items-center justify-center mx-auto">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <p className="text-lg">Tu reflexión aparecerá aquí...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
