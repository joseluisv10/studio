
"use client";

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Elena Rodriguez",
    role: "Comunidad Madrid",
    content: "Fortaleza del Alma ha sido mi refugio diario. Las reflexiones son como bálsamo para mi ansiedad.",
    avatar: "https://picsum.photos/seed/face-1/100/100"
  },
  {
    name: "Marcos V.",
    role: "Emprendedor",
    content: "Un diseño que honra la espiritualidad con la calidad que merece. Me inspira a ser mejor cada día.",
    avatar: "https://picsum.photos/seed/face-2/100/100"
  },
  {
    name: "Claudia Soto",
    role: "Líder Juvenil",
    content: "Finalmente un espacio que habla nuestro lenguaje visual y espiritual. Moderno y profundo.",
    avatar: "https://picsum.photos/seed/face-3/100/100"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-secondary/30 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-headline italic mb-4">Historias de Esperanza</h2>
            <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <Carousel className="w-full">
            <CarouselContent>
              {TESTIMONIALS.map((t, i) => (
                <CarouselItem key={i}>
                  <div className="p-4 md:p-12 text-center space-y-8">
                    <Quote className="h-12 w-12 text-primary/20 mx-auto" />
                    <p className="text-2xl md:text-4xl font-headline text-white leading-relaxed italic">
                      "{t.content}"
                    </p>
                    <div className="flex flex-col items-center gap-4">
                      <Avatar className="h-16 w-16 border-2 border-primary/20">
                        <AvatarImage src={t.avatar} />
                        <AvatarFallback>{t.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-bold text-lg text-primary">{t.name}</div>
                        <div className="text-sm text-foreground/40 uppercase tracking-widest">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};
