
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Facebook, Instagram, Share2, Sparkles, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PinterestIcon } from '@/components/ui/icons/PinterestIcon';
import { Button } from '@/components/ui/button';
import { useReveal } from '@/hooks/use-reveal';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    icon: <Youtube className="h-6 w-6 md:h-8 md:w-8" />,
    url: "https://www.youtube.com/@FortalezaDelAlmaOficial",
    featured: true,
    label: "PALABRA VIVA",
  },
  {
    name: "Facebook",
    icon: <Facebook className="h-6 w-6 md:h-8 md:w-8" />,
    url: "https://www.facebook.com/fortalezadelalma.oficial/",
    featured: true,
    label: "COMUNIDAD DE FE",
  },
  {
    name: "WhatsApp",
    icon: <MessageCircle className="h-6 w-6 md:h-8 md:w-8" />,
    url: "https://wa.me/51912651785?text=Hola%20🙏%20Quiero%20unirme%20a%20Fortaleza%20del%20Alma",
    featured: true,
    label: "COMUNIDAD PRIVADA",
    description: "Recibe reflexiones, mensajes de fe y palabras que fortalezcan tu alma cada día 🙏"
  },
  {
    name: "Instagram",
    icon: <Instagram className="h-5 w-5 md:h-6 md:w-6" />,
    url: "https://www.instagram.com/fortalezadelalma.oficial/",
    featured: false,
    label: "LUZ COTIDIANA",
  },
  {
    name: "TikTok",
    icon: <TikTokIcon className="h-5 w-5 md:h-6 md:w-6" />,
    url: "https://www.tiktok.com/@fortaleza_del_alma",
    featured: false,
    label: "FE EN MOVIMIENTO",
  },
  {
    name: "Pinterest",
    icon: <PinterestIcon className="h-5 w-5 md:h-6 md:w-6" />,
    url: "https://www.pinterest.com/fortalezadelalmaoficial/",
    featured: false,
    label: "ARTE SAGRADO",
  }
];

export const SocialPremium: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} id="mision" className="py-24 md:py-48 bg-background relative overflow-hidden">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-20 md:space-y-32">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mx-auto">
              <Share2 className="h-4 w-4" />
              <span>Conexión Sagrada</span>
            </div>
            <h2 className="text-5xl md:text-9xl font-headline text-white leading-tight tracking-tighter italic">
              Conecta con <br className="hidden md:block" />
              <span className="text-primary text-glow">Fortaleza del Alma</span>
            </h2>
            <p className="text-lg md:text-3xl text-foreground/40 max-w-3xl mx-auto font-light leading-relaxed italic">
              Reflexiones, fe y mensajes que fortalecen el alma cada día. Únete a nuestra hermandad digital.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SOCIAL_LINKS.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col items-center justify-center p-8 md:p-12 rounded-[2rem] border border-white/5 bg-white/[0.02] transition-all duration-700 hover:border-primary/40 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_rgba(212,175,55,0.1)] ${social.featured ? 'shadow-lg border-primary/10' : ''}`}
              >
                <div className={`p-4 md:p-6 rounded-2xl bg-primary/5 text-primary mb-6 transition-all duration-700 group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-glow`}>
                  {social.icon}
                </div>
                <div className="text-center space-y-4">
                  <div className="space-y-2">
                    <div className="text-[10px] font-black tracking-[0.3em] text-primary/40 uppercase group-hover:text-primary transition-colors">
                      {social.label}
                    </div>
                    <div className="text-xl md:text-2xl font-headline italic text-white/80 group-hover:text-white transition-colors">
                      {social.name}
                    </div>
                  </div>
                  
                  {social.description && (
                    <p className="text-sm text-foreground/40 italic font-light leading-relaxed max-w-[250px] mx-auto group-hover:text-foreground/60 transition-colors">
                      {social.description}
                    </p>
                  )}
                </div>
                
                {/* Visual Accent for featured cards */}
                {social.featured && (
                  <div className="absolute top-4 right-4 text-primary/20 group-hover:text-primary/60 transition-colors">
                    <Sparkles className="h-5 w-5" />
                  </div>
                )}
                
                <ArrowUpRight className="absolute bottom-6 right-6 h-4 w-4 text-white/0 group-hover:text-primary/60 transition-all duration-700" />
              </motion.a>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <Button 
              asChild
              size="lg"
              className="group relative h-20 md:h-28 px-12 md:px-20 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xl md:text-3xl font-bold cinematic-glow transition-all hover:scale-105 active:scale-95 overflow-hidden"
            >
              <a href="https://www.youtube.com/@FortalezaDelAlmaOficial" target="_blank" rel="noopener noreferrer">
                <span className="relative z-10 flex items-center gap-4">
                  ✨ Únete a Fortaleza del Alma
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
              </a>
            </Button>
          </motion.div>

        </div>
      </div>
      
      {/* Extra decorative fog */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
};
