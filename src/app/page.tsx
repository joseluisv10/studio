
import { Hero } from '@/components/sections/Hero';
import { Reflectify } from '@/components/sections/Reflectify';
import { PrayerCards } from '@/components/sections/PrayerCards';
import { Testimonials } from '@/components/sections/Testimonials';
import { PropheticHub } from '@/components/sections/PropheticHub';
import { SunderSubscription } from '@/components/sections/SunderSubscription';
import { CinematicBackground } from '@/components/ui/CinematicBackground';
import { Navigation } from '@/components/ui/Navigation';
import { Heart, Instagram, Facebook, Youtube, Flame } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <CinematicBackground />
      
      <div className="relative z-10">
        <Hero />
        
        <div className="space-y-0">
          <PrayerCards />
          
          <div className="py-24 bg-gradient-to-b from-background to-secondary/30">
            <div className="container mx-auto px-6 text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <Heart className="h-10 w-10 text-primary mx-auto opacity-50" />
                <h2 className="text-3xl md:text-5xl font-headline italic text-white">"La paz os dejo, mi paz os doy; no como el mundo la da, yo os la doy."</h2>
                <div className="text-primary font-bold tracking-[0.3em] uppercase text-sm">Juan 14:27</div>
              </div>
            </div>
          </div>

          <Reflectify />
          <Testimonials />
          <PropheticHub />
          <SunderSubscription />
        </div>

        <footer className="bg-secondary/50 pt-24 pb-12 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2 space-y-6">
                <div className="flex items-center gap-2">
                  <Flame className="h-8 w-8 text-primary" />
                  <span className="text-2xl font-headline italic text-white">Fortaleza del Alma</span>
                </div>
                <p className="text-foreground/40 max-w-sm leading-relaxed">
                  Una plataforma moderna dedicada a elevar el espíritu humano a través del diseño cinematico y la sabiduría eterna. Inspiración para una nueva generación de creyentes.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                    <Youtube className="h-5 w-5" />
                  </a>
                  <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
              
              <div className="space-y-6">
                <h4 className="text-white font-bold uppercase tracking-widest text-sm">Explora</h4>
                <ul className="space-y-4 text-foreground/40 text-sm">
                  <li><a href="#" className="hover:text-primary transition-colors">Biblioteca de Oración</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Reflexiones Diarias</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Comunidad de Fe</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Podcast Espiritual</a></li>
                </ul>
              </div>

              <div className="space-y-6">
                <h4 className="text-white font-bold uppercase tracking-widest text-sm">Legal</h4>
                <ul className="space-y-4 text-foreground/40 text-sm">
                  <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Términos de Uso</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Contacto</a></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/30 uppercase tracking-[0.2em]">
              <div>© 2024 Fortaleza del Alma. Hecho con fe.</div>
              <div className="flex items-center gap-1">
                Design with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> in a spiritual hub
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
