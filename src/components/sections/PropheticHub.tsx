
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Youtube, MessageCircle, Instagram, Pin } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const PropheticHub: React.FC = () => {
  const hubImg = PlaceHolderImages.find(img => img.id === 'community-worship');

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">Prophetic Hub</span>
              <h2 className="text-5xl md:text-7xl font-headline text-white">Nuestra Comunidad Digital</h2>
              <p className="text-lg text-foreground/60 leading-relaxed max-w-xl">
                Únete a miles de personas que buscan la verdad a través de nuestros canales digitales. Inspiración diaria, prédicas cinematográficas y comunidad activa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button variant="outline" className="h-20 justify-start gap-4 border-white/10 hover:border-primary/50 bg-secondary/20 rounded-2xl group">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Youtube />
                </div>
                <div className="text-left">
                  <div className="font-bold">YouTube</div>
                  <div className="text-xs text-foreground/40">Sermones Semanales</div>
                </div>
              </Button>

              <Button variant="outline" className="h-20 justify-start gap-4 border-white/10 hover:border-primary/50 bg-secondary/20 rounded-2xl group">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <MessageCircle />
                </div>
                <div className="text-left">
                  <div className="font-bold">WhatsApp</div>
                  <div className="text-xs text-foreground/40">Comunidad Directa</div>
                </div>
              </Button>

              <Button variant="outline" className="h-20 justify-start gap-4 border-white/10 hover:border-primary/50 bg-secondary/20 rounded-2xl group">
                <div className="p-3 rounded-xl bg-pink-500/10 text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <Instagram />
                </div>
                <div className="text-left">
                  <div className="font-bold">Instagram</div>
                  <div className="text-xs text-foreground/40">Inspiración Diaria</div>
                </div>
              </Button>

              <Button variant="outline" className="h-20 justify-start gap-4 border-white/10 hover:border-primary/50 bg-secondary/20 rounded-2xl group">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Pin />
                </div>
                <div className="text-left">
                  <div className="font-bold">Pinterest</div>
                  <div className="text-xs text-foreground/40">Tableros de Fe</div>
                </div>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative border border-white/10 shadow-2xl">
              <Image 
                src={hubImg?.imageUrl || ''} 
                alt="Community Gathering" 
                fill 
                className="object-cover"
                data-ai-hint="worship community gathering church"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 right-10 p-8 glass-card rounded-2xl">
                <p className="text-lg italic font-headline mb-4">"Donde dos o tres se reúnen en mi nombre, allí estoy yo en medio de ellos."</p>
                <div className="text-xs uppercase tracking-widest text-primary font-bold">Mateo 18:20</div>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-accent/5 blur-[80px] rounded-full pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};
