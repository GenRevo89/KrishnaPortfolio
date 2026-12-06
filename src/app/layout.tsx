import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/layout/Navigation';
import ConwayBackground from '@/components/conway/ConwayBackground';
import { SpatialProvider } from '@/components/spatial/SpatialContext';
import SpatialStage from '@/components/spatial/SpatialStage';
import ExploreHud from '@/components/spatial/ExploreHud';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#050809',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  title: {
    default: 'Krishna Patel — Entrepreneur · Scientist · Author · Builder',
    template: '%s | Krishna Patel',
  },
  description:
    'Polymathic serial entrepreneur and published author building at the intersection of technology, biology, and human systems. Founder of BasaltHQ, published in Current Biology and engrXiv (427 downloads), author of 24 books.',
  keywords: [
    'Krishna Patel',
    'BasaltHQ',
    'Theory of Intentionality',
    'Dynamic Phenomenology',
    'biochemistry',
    'reservoir computing',
    'entrepreneur',
    'published author',
  ],
  authors: [{ name: 'Krishna Patel' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Krishna Patel — Entrepreneur · Scientist · Author · Builder',
    description:
      'Building at the intersection of technology, biology, and human systems.',
    siteName: 'Krishna Patel',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krishna Patel — Entrepreneur · Scientist · Author · Builder',
    description:
      'Building at the intersection of technology, biology, and human systems.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${playfair.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased flex flex-col h-[100dvh] w-full overflow-hidden bg-[#050809] text-[#f0f2f5]">
        <SpatialProvider>
          <ConwayBackground />
          <Navigation />
          <SpatialStage>{children}</SpatialStage>
          <ExploreHud />
        </SpatialProvider>
      </body>
    </html>
  );
}
