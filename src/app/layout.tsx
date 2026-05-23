import type { Metadata } from 'next';
import { Space_Grotesk, Outfit } from 'next/font/google';
import './globals.css';
import SmoothScroll from '../components/SmoothScroll';
import ParticleBackground from '../components/ParticleBackground';
import AmbientLighting from '../components/AmbientLighting';
import FilmGrainOverlay from '../components/FilmGrainOverlay';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yatharth | Premium Interactive Portfolio',
  description: 'An Awwwards-level interactive developer portfolio showcasing design sophistication, technical engineering capability, and premium digital products.',
  keywords: ['Creative Developer', 'Interactive Portfolio', 'Apple Vision Pro', 'Awwwards', 'Frontend Engineer', 'Next.js', 'Framer Motion'],
  authors: [{ name: 'Yatharth' }],
  metadataBase: new URL('https://yatharth.dev'),
  openGraph: {
    title: 'Yatharth | Premium Creative Developer Portfolio',
    description: 'Cinematic, visually expensive web design and premium frontend engineering.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yatharth | Creative Developer',
    description: 'Immersive interactions and technical sophistication.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${outfit.variable}`}>
      <body className="antialiased bg-obsidian-black text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        <SmoothScroll>
          {/* Atmospheric Space Layout */}
          <AmbientLighting />
          <ParticleBackground />
          <FilmGrainOverlay />
          
          {/* Content Wrapper */}
          <div className="relative z-20 min-h-screen">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
