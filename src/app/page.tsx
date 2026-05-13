
import { Hero } from '@/components/sections/Hero';
import { Reflectify } from '@/components/sections/Reflectify';
import { PrayerCards } from '@/components/sections/PrayerCards';
import { Testimonials } from '@/components/sections/Testimonials';
import { SocialPremium } from '@/components/sections/SocialPremium';
import { InspirationGrid } from '@/components/sections/InspirationGrid';
import { FortalezaDiaria } from '@/components/sections/FortalezaDiaria';
import { CinematicBackground } from '@/components/ui/CinematicBackground';
import { Navigation } from '@/components/ui/Navigation';
import { Heart, Flame, Sparkles, Youtube, Facebook, Instagram } from 'lucide-react';
import { PinterestIcon } from '@/components/ui/icons/PinterestIcon';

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

          <section id="inspiracion" aria-label="Inspiración Visual para el Alma">
            <InspirationGrid />
          </section>

          <section id="esperanza" aria-label="Testimonios de Transformación">
            <Testimonials />
          </section>

          <section id="mision" aria-label="Nuestra Misión y Comunidad de Redes Sociales">
            <SocialPremium />
          </section>

          <section id="unirse" aria-label="Suscripción a Fortaleza del Alma">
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
                  <a href="https://www.instagram.com/fortalezadelalma.oficial/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="Instagram Oficial">
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a href="https://www.tiktok.com/@fortaleza_del_alma" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="TikTok Oficial">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  </a>
                  <a href="https://www.pinterest.com/fortalezadelalmaoficial/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="Pinterest oficial">
                    <PinterestIcon className="h-6 w-6" />
                  </a>
                  <a href="https://www.youtube.com/@FortalezaDelAlmaOficial" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="YouTube oficial">
                    <Youtube className="h-6 w-6" />
                  </a>
                  <a href="https://www.facebook.com/fortalezadelalma.oficial/" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-all hover:scale-110" aria-label="Facebook oficial">
                    <Facebook className="h-6 w-6" />
                  </a>
                </div>
              </div>
              
              <nav className="space-y-6 md:space-y-8" aria-label="Enlaces rápidos del pie de página">
                <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Explora</h4>
                <ul className="space-y-4 md:space-y-6 text-foreground/40 text-sm font-light">
                  <li><a href="#oraciones" className="hover:text-primary transition-colors">Archivo de Oración</a></li>
                  <li><a href="#reflexiones" className="hover:text-primary transition-colors">Reflexiones Diarias</a></li>
                  <li><a href="#inspiracion" className="hover:text-primary transition-colors">Inspiración Visual</a></li>
                  <li><a href="#mision" className="hover:text-primary transition-colors">Comunidad de Fe</a></li>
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
