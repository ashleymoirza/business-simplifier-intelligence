import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'Kaliva 185 Langebaan | Luxury Coastal Stays',
  description:
    'Experience the best of Langebaan with seamless, AI-powered booking. Luxury suites and villas on the lagoon.',
  openGraph: {
    title: 'Kaliva 185 Langebaan | Luxury Coastal Stays',
    description: 'Seamless, AI-powered booking for luxury stays on the Langebaan Lagoon.',
    url: 'https://kaliva185.co.za',
    siteName: 'Kaliva 185 Langebaan',
    images: [{ url: 'https://kaliva185.co.za/video-poster.jpg', width: 1200, height: 630 }],
    locale: 'en_ZA',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  )
}