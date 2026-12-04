import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Business Simplifier | One Payment. Lifetime Access. Own Your AI.',
  description:
    'Stop paying monthly subscriptions. Get a complete, tested, production-ready AI automation setup for your business. Starter from R2,500.',
  keywords: [
    'AI automation',
    'business AI',
    'self-hosted AI',
    'AI agents',
    'South Africa',
    'no subscription',
  ],
  authors: [{ name: 'Business Simplifier' }],
  openGraph: {
    title: 'Business Simplifier | One Payment. Lifetime Access.',
    description:
      'Stop paying monthly SaaS subscriptions. Own your AI infrastructure with a single payment.',
    url: 'https://businesssimplifier.co.za',
    siteName: 'Business Simplifier',
    locale: 'en_ZA',
    type: 'website',
    images: [
      {
        url: 'https://businesssimplifier.co.za/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Business Simplifier - Own Your AI Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Simplifier | One Payment. Lifetime Access.',
    description: 'Own your AI infrastructure. No subscriptions.',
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-slate-950 text-gray-100">
        {children}
      </body>
    </html>
  );
}
