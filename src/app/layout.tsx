
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase";

export const metadata: Metadata = {
  title: 'Fortaleza del Alma | Refugio de Fe, Paz y Esperanza',
  description: 'Un refugio cinematográfico de espiritualidad cristiana. Encuentra oraciones diarias, reflexiones bíblicas personalizadas y una comunidad de fe para fortalecer tu espíritu.',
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
