import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Providers } from '@/store/Providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  axes: ['SOFT', 'WONK'],
});

export const metadata: Metadata = {
  title: {
    default: 'Kootabkoonyit — Preserving Kalenjin Culture & Heritage',
    template: '%s · Kootabkoonyit',
  },
  description:
    'Kootabkoonyit is a digital hub preserving, promoting and documenting the culture, heritage, language, history and traditions of the Kalenjin community.',
  keywords: [
    'Kalenjin',
    'Kenya',
    'heritage',
    'culture',
    'Rift Valley',
    'Nandi',
    'Kipsigis',
    'oral history',
  ],
  openGraph: {
    title: 'Kootabkoonyit — Preserving Kalenjin Culture & Heritage',
    description:
      'Articles, a digital library and a community archive dedicated to Kalenjin language, history and traditions.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
