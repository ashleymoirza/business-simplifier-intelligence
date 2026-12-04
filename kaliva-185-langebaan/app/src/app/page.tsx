import Link from 'next/link'
import { VideoHero } from '@/components/VideoHero'
import { PropertiesSection } from '@/components/PropertiesSection'

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0 animate-grid-scroll opacity-60" />
        <div className="glow-orb left-1/4 top-0 h-72 w-72 bg-teal-500/20" />
        <div className="glow-orb right-1/4 top-1/3 h-72 w-72 bg-purple-600/20" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-teal-400">
            Langebaan · West Coast · South Africa
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Experience the best of <span className="text-teal-400">Langebaan</span>
            <br />
            with seamless, AI-powered booking.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">
            Luxury suites and private villas on the lagoon. Our AI concierge answers every
            question instantly — day or night.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="btn-neon">
              Request a Quote
            </Link>
            <Link href="#properties" className="btn-outline">
              View Accommodation
            </Link>
          </div>

          <div className="mx-auto mt-14 max-w-4xl animate-fade-in-up">
            <VideoHero />
          </div>
        </div>
      </section>

      <PropertiesSection />

      <section className="relative border-t border-white/5 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold">
            Your concierge, <span className="text-teal-400">always on</span>
          </h2>
          <p className="mb-8 text-slate-400">
            Ask about rooms, rates, the lagoon, or the West Coast National Park. Answers come
            straight from our verified property knowledge base.
          </p>
          <Link href="/dashboard" className="btn-neon">
            Chat with the Concierge
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Kaliva 185 Langebaan. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="mailto:hello@kaliva185.co.za" className="hover:text-teal-400">hello@kaliva185.co.za</a>
            <a href="mailto:reservations@kaliva185.co.za" className="hover:text-teal-400">reservations@kaliva185.co.za</a>
          </div>
        </div>
      </footer>
    </>
  )
}