
import { Hero } from '@/components/sections/Hero';
import { Reflectify } from '@/components/sections/Reflectify';
import { PrayerCards } from '@/components/sections/PrayerCards';
import { Testimonials } from '@/components/sections/Testimonials';
import { PropheticHub } from '@/components/sections/PropheticHub';
import { FortalezaDiaria } from '@/components/sections/FortalezaDiaria';
import { CinematicBackground } from '@/components/ui/CinematicBackground';
import { Navigation } from '@/components/ui/Navigation';
import { Heart, Instagram, Facebook, Youtube, Flame, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <h1 className="sr-only">Fortaleza del Alma - Tu Refugio Espiritual de Fe y Paz</h1>
      <Navigation />
      <CinematicBackground />
      
      <div className="relative z-10">
        <section id="inicio" aria-label="Introducción espiritual">
          <Hero />
        </section>
        
        <div className="space-y-0">
          <section id="oraciones" aria-label="Cartas de Oración y Peticiones">
            <PrayerCards />
          </section>
          
          <section id="versiculos" className="py-24 md:py-32 bg-gradient-to-b from-background to-secondary/30 relative" aria-label="Versículo del día">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.05)_0%,_transparent_70%)] pointer-events-none" />
            <div className="container mx-auto px-6 text-center relative z-10">
              <article className="max-w-4xl mx-auto space-y-8 md:space-y-10">
                <Sparkles className="h-8 w-8 md:h-12 md:w-12 text-primary mx-auto opacity-30 animate-pulse" aria-hidden="true" />
                <blockquote className="text-3xl md:text-6xl lg:text-7xl font-headline italic text-white leading-tight">
                  "La paz os dejo, mi paz os doy; no como el mundo la da, yo os la doy."
                </blockquote>
                <div className="flex items-center justify-center gap-4 md:gap-6">
                  <div className="h-px w-8 md:w-12 bg-primary/30" />
                  <cite className="text-primary font-black tracking-[0.2em] md:tracking-[0.4em] uppercase text-[10px] md:text-sm not-italic">Juan 14:27</cite>
                  <div className="h-px w-8 md:w-12 bg-primary/30" />
                </div>
              </article>
            </div>
          </section>

          <section id="reflexiones" aria-label="Generador de Reflexiones Espirituales">
            <Reflectify />
          </section>

          <section id="esperanza" aria-label="Testimonios de Transformación">
            <Testimonials />
          </section>

          <section id="mision" aria-label="Nuestra Misión y Comunidad">
            <PropheticHub />
          </section>

          <section id="unirse" aria-label="Suscripción a Fortaleza Diaria">
            <FortalezaDiaria />
          </section>
        </div>

        <footer className="bg-secondary/50 pt-24 md:pt-32 pb-12 border-t border-white/5" role="contentinfo">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20 mb-16 md:mb-24">
              <div className="col-span-1 md:col-span-2 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
                    <Flame className="h-6 w-6 fill-primary-foreground" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-headline italic text-white">Fortaleza</span>
                    <span className="text-sm font-headline italic text-primary/60 -mt-1">del Alma</span>
                  </div>
                </div>
                <p className="text-foreground/40 max-w-md leading-relaxed text-lg font-light">
                  Un refugio cinematográfico dedicado a elevar el espíritu humano a través de la verdad eterna y el diseño que honra la Divinidad. 
                </p>
                <div className="flex flex-wrap gap-4 md:gap-6">
                  <a href="#" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="Instagram próximamente">
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a href="#" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="TikTok próximamente">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  </a>
                  <a href="#" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="Pinterest próximamente">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                      <path d="M12 2c-5.52 0-10 4.48-10 10 0 4.25 2.65 7.87 6.4 9.32.1-.8.2-2.03.41-2.9.2-.81 1.25-5.32 1.25-5.32s-.32-.63-.32-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.25-.87 3.5-.25 1.05.52 1.9 1.55 1.9 1.87 0 3.3-1.97 3.3-4.81 0-2.51-1.81-4.27-4.38-4.27-2.99 0-4.74 2.24-4.74 4.56 0 .9.35 1.87.78 2.39.09.1.1.18.07.28l-.3 1.22c-.05.2-.16.24-.37.14-1.39-.65-2.25-2.68-2.25-4.31 0-3.5 2.55-6.72 7.34-6.72 3.85 0 6.84 2.75 6.84 6.41 0 3.83-2.41 6.91-5.76 6.91-1.13 0-2.19-.58-2.55-1.28l-.7 2.64c-.25.97-.93 2.18-1.39 2.92A10 10 0 1 0 12 2z" />
                    </svg>
                  </a>
                  <a href="#" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="YouTube próximamente">
                    <Youtube className="h-6 w-6" />
                  </a>
                  <a href="#" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="Facebook próximamente">
                    <Facebook className="h-6 w-6" />
                  </a>
                </div>
              </div>
              
              <nav className="space-y-6 md:space-y-8" aria-label="Enlaces rápidos del pie de página">
                <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Explora</h4>
                <ul className="space-y-4 md:space-y-6 text-foreground/40 text-sm font-light">
                  <li><a href="#oraciones" className="hover:text-primary transition-colors">Archivo de Oración</a></li>
                  <li><a href="#reflexiones" className="hover:text-primary transition-colors">Reflexiones Diarias</a></li>
                  <li><a href="#mision" className="hover:text-primary transition-colors">Comunidad de Fe</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Podcast Espiritual</a></li>
                </ul>
              </nav>

              <nav className="space-y-6 md:space-y-8" aria-label="Enlaces legales y de contacto">
                <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Contacto</h4>
                <ul className="space-y-4 md:space-y-6 text-foreground/40 text-sm font-light">
                  <li><a href="#" className="hover:text-primary transition-colors">Unirse al Equipo</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Privacidad Sagrada</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Términos de Luz</a></li>
                  <li><a href="#unirse" className="hover:text-primary transition-colors">Escríbenos</a></li>
                </ul>
              </nav>
            </div>
            
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-foreground/20 uppercase tracking-[0.4em] font-black text-center md:text-left">
              <div>© 2024 Fortaleza del Alma. Todos los derechos reservados bajo Su gracia.</div>
              <div className="flex items-center gap-3">
                Creado con <Heart className="h-3 w-3 text-primary fill-primary" aria-hidden="true" /> en el santuario
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
