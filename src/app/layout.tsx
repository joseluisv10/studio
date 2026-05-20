import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase";

export const metadata: Metadata = {
  title: 'Fortaleza del Alma | Refugio de Fe, Paz y Esperanza',
  description: 'Un refugio cinematográfico de espiritualidad cristiana. Encuentra oraciones diarias, reflexiones bíblicas personalizadas y una comunidad de fe para fortalecer tu espíritu.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23D4AF37"><path d="M12 2c.5 5-1.5 8.5-4.5 10.5 3-1 4.5-3.5 4.5-7 0 4 2 6.5 4.5 8-2.5-1.5-4.5-5-4.5-11.5zM12 22c-5.5 0-10-4.5-10-10 0-1.5.3-3 .9-4.4.4.9 1 1.7 1.8 2.3-.4-2.1.1-4.1 1.3-5.8.3.9.8 1.7 1.4 2.4.2-2.7 1.6-4.9 3.6-6.5-.4 1.7-.2 3.3.6 4.7 1.2-2.2 3.3-3.7 5.7-4.1-.7 1.8-.6 3.7.3 5.3 1.5-1.1 2.8-2.6 3.6-4.3.4 1.3.5 2.5 1.4 3.4.2 2.7 1.6 4.9 3.6 6.5-.4 1.7-.2 3.3.6 4.7 1.2-2.2 3.3-3.7 5.7-4.1-.7 1.8-.6 3.7.3 5.3 1.5-1.1 2.8-2.6 3.6-4.3.4 1.3.5 2.7.3 4.1 1.8 1.1 3 3.1 3 5.4 0 5.5-4.5 10-10 10z"/></svg>',
    shortcut: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23D4AF37"><path d="M12 2c.5 5-1.5 8.5-4.5 10.5 3-1 4.5-3.5 4.5-7 0 4 2 6.5 4.5 8-2.5-1.5-4.5-5-4.5-11.5zM12 22c-5.5 0-10-4.5-10-10 0-1.5.3-3 .9-4.4.4.9 1 1.7 1.8 2.3-.4-2.1.1-4.1 1.3-5.8.3.9.8 1.7 1.4 2.4.2-2.7 1.6-4.9 3.6-6.5-.4 1.7-.2 3.3.6 4.7 1.2-2.2 3.3-3.7 5.7-4.1-.7 1.8-.6 3.7.3 5.3 1.5-1.1 2.8-2.6 3.6-4.3.4 1.3.5 2.7.3 4.1 1.8 1.1 3 3.1 3 5.4 0 5.5-4.5 10-10 10z"/></svg>',
    apple: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23D4AF37"><path d="M12 2c.5 5-1.5 8.5-4.5 10.5 3-1 4.5-3.5 4.5-7 0 4 2 6.5 4.5 8-2.5-1.5-4.5-5-4.5-11.5zM12 22c-5.5 0-10-4.5-10-10 0-1.5.3-3 .9-4.4.4.9 1 1.7 1.8 2.3-.4-2.1.1-4.1 1.3-5.8.3.9.8 1.7 1.4 2.4.2-2.7 1.6-4.9 3.6-6.5-.4 1.7-.2 3.3.6 4.7 1.2-2.2 3.3-3.7 5.7-4.1-.7 1.8-.6 3.7.3 5.3 1.5-1.1 2.8-2.6 3.6-4.3.4 1.3.5 2.7.3 4.1 1.8 1.1 3 3.1 3 5.4 0 5.5-4.5 10-10 10z"/></svg>',
  },
  keywords: ['espiritualidad', 'oración diaria', 'reflexiones cristianas', 'paz interior', 'fe', 'esperanza', 'biblia'],
  authors: [{ name: 'Fortaleza del Alma' }],
  openGraph: {
    title: 'Fortaleza del Alma | Refugio de Fe y Esperanza',
    description: 'Encuentra paz y fortaleza en nuestro santuario digital de fe y diseño sagrado.',
    url: 'https://fortalezadelalma.com',
    siteName: 'Fortaleza del Alma',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fortaleza del Alma | Refugio de Fe y Esperanza',
    description: 'Transforma tu vida espiritual con reflexiones y oraciones que nutren el alma.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@100..900&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#050505" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
        <FirebaseClientProvider>
          {children}
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}