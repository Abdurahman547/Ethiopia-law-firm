import type { Metadata } from 'next';
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Noto_Sans_Ethiopic,
} from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { BrandPreviewProvider } from '@/context/BrandPreviewContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BrandCustomizerDrawer } from '@/components/BrandCustomizerDrawer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
});

const baseUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Ethiopia Law Firm Demo | East Oromia, Ethiopia',
  description:
    'Interactive multilingual law firm website demo by LaLi Digital Service — supporting English, Afaan Oromo, and Amharic with live brand name and logo preview.',
  openGraph: {
    type: 'website',
    title: 'Ethiopia Law Firm Demo | East Oromia, Ethiopia',
    description:
      'Interactive multilingual law firm website demo by LaLi Digital Service — supporting English, Afaan Oromo, and Amharic.',
    siteName: 'Ethiopia Law Firm Demo',
    images: [
      {
        url: '/images/hero_gavel_scales.jpg',
        width: 1200,
        height: 675,
        alt: 'Ethiopia Law Firm Demo — Liberty & Justice',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ethiopia Law Firm Demo | East Oromia, Ethiopia',
    description:
      'Multilingual legal website demo by LaLi Digital Service in English, Afaan Oromo, and Amharic.',
    images: ['/images/hero_gavel_scales.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Ethiopia Law Firm Demo',
    slogan: 'Liberty & Justice',
    description:
      'Interactive law firm website demonstration built by LaLi Digital Service for lawyers across East Oromia and Ethiopia.',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'East Oromia',
      addressCountry: 'ET',
    },
    availableLanguage: ['English', 'Afaan Oromo', 'Amharic'],
    url: baseUrl,
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${ethiopic.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <BrandPreviewProvider>
            <Header />
            <main className="flex-1 w-full min-w-0 overflow-x-clip">{children}</main>
            <Footer />
            <BrandCustomizerDrawer />
          </BrandPreviewProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
