'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  return (
    <section className="relative bg-slate-950 text-white overflow-hidden min-h-screen flex items-center">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg animate-grid-scroll opacity-100" />

      {/* Dot matrix overlay */}
      <div className="absolute inset-0 dot-matrix-bg opacity-50" />

      {/* Radial glow accents */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-mono font-medium bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-6">
              No Subscriptions. No Lock-in. Just Results.
            </span>

            <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              One Payment.{' '}
              <span className="text-gradient-neon">Lifetime Access.</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-lg">
              Stop bleeding money on monthly SaaS subscriptions. Build your own
              AI employee — fully hosted, fully yours — in under 30 minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg">
                Get Started — From R2,500
              </Button>
              <Button variant="outline" size="lg">
                Watch the Demo
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Self-hosted
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Full Source Code
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                No Monthly Fees
              </span>
            </div>
          </motion.div>

          {/* Video with neon glow border */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden neon-border animate-pulse-glow">
              <video
                className="w-full aspect-video object-cover"
                poster="/video-poster.jpg"
                autoPlay
                controls
                loop
                playsInline
                preload="auto"
              >
                <source src="/build-demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
            </div>
            <p className="text-center text-sm text-gray-500 mt-3 font-mono">
              Your AI employee — built in under 30 minutes
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
