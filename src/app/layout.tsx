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
  title: 'Yatharth (c0mrade) | Product Builder & Systems Engineer',
  description: 'A premium creative portfolio of a young builder, product creator, startup founder, and experimental technologist obsessed with systems design, developer tooling, and custom visual products.',
  keywords: ['Yatharth', 'c0mrade', 'Product Builder', 'Systems Engineer', 'AI Systems', 'Developer Tooling', 'Startups', 'Operating Systems', 'Linux', 'Awwwards'],
  authors: [{ name: 'Yatharth (c0mrade)' }],
  metadataBase: new URL('https://yatharth.dev'),
  openGraph: {
    title: 'Yatharth (c0mrade) | Creative Product Builder & Systems Engineer',
    description: 'Immersive interactions, digital products, and cinematic developer tooling.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yatharth (c0mrade) | Product Builder & Systems Engineer',
    description: 'Bypassing generic templates to design handcrafted software systems.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${outfit.variable}`}>
      <body className="antialiased bg-obsidian-black text-slate-100 selection:bg-purple-500/30 selection:text-purple-200">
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
