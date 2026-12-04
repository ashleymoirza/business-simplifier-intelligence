"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg animate-grid-scroll opacity-100" />

      {/* Dot matrix overlay */}
      <div className="absolute inset-0 dot-matrix-bg opacity-50" />

      {/* Radial glow accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-max pt-32 lg:pt-36 pb-12 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-mono font-medium bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-6">
              Privacy-First AI Infrastructure
            </span>

            <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Deploy Your Own Private AI Agent{" "}
              <span className="text-gradient-neon">in 24 Hours.</span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-300 font-semibold mb-4">
              No Cloud Fees. No Data Leaks. Full Ownership.
            </p>

            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Self-hosted AI kits built on Next.js, Docker, Ollama &amp;
              PostgreSQL. Buy once, deploy to your own VPS, and never pay
              another SaaS subscription.
            </p>
          </motion.div>

          {/* Video with neon glow border */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mb-10"
          >
            <div className="relative rounded-2xl overflow-hidden neon-border animate-pulse-glow max-w-2xl mx-auto">
              <video
                className="w-full aspect-video object-cover"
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
              Your private AI agent — deployed in under 24 hours
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#packages"
                className="btn-neon inline-flex items-center justify-center font-mono font-semibold rounded-lg px-8 py-4 text-lg transition-all duration-300"
              >
                See Packages
              </a>
              <a
                href="#packages"
                className="inline-flex items-center justify-center font-mono font-semibold rounded-lg px-8 py-4 text-lg border border-teal-500/40 text-teal-400 hover:bg-teal-500/10 hover:border-teal-500/60 transition-all duration-300"
              >
                Watch the Demo
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
              {["Self-Hosted", "Full Source Code", "No Monthly Fees"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-teal-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}