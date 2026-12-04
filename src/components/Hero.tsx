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

      <div className="container-max pt-12 pb-6 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-3">
              Privacy-First AI Infrastructure
            </span>

            <h1 className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-2">
              Deploy Your Own Private AI Agent{" "}
              <span className="text-gradient-neon">in 24 Hours.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 font-semibold mb-1">
              No Cloud Fees. No Data Leaks. Full Ownership.
            </p>

            <p className="text-sm text-gray-400 mb-4 max-w-lg mx-auto">
              Self-hosted AI kits built on Next.js, Docker, Ollama &amp;
              PostgreSQL. Buy once, deploy to your own VPS, and never pay
              another SaaS subscription.
            </p>
          </motion.div>

          {/* Video with neon glow border */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mb-4"
          >
            <div className="relative rounded-xl overflow-hidden neon-border animate-pulse-glow max-w-lg mx-auto">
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
            </div>
            <p className="text-center text-xs text-gray-500 mt-1.5 font-mono">
              Your private AI agent — deployed in under 24 hours
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href="#packages"
                className="btn-neon inline-flex items-center justify-center font-mono font-semibold rounded-lg px-5 py-2.5 text-sm transition-all duration-300"
              >
                See Packages
              </a>
              <a
                href="#packages"
                className="inline-flex items-center justify-center font-mono font-semibold rounded-lg px-5 py-2.5 text-sm border border-teal-500/40 text-teal-400 hover:bg-teal-500/10 hover:border-teal-500/60 transition-all duration-300"
              >
                Watch the Demo
              </a>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
              {["Self-Hosted", "Full Source Code", "No Monthly Fees"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4 text-teal-400"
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