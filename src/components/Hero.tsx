"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "24h", label: "Deploy Time" },
  { value: "0", label: "Cloud Fees" },
  { value: "100%", label: "Ownership" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg animate-grid-scroll opacity-100" />

      {/* Dot matrix overlay */}
      <div className="absolute inset-0 dot-matrix-bg opacity-40" />

      {/* Aurora radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/4 w-[42rem] h-[42rem] bg-teal-500/15 rounded-full blur-3xl animate-aurora" />
        <div className="absolute top-1/3 -right-32 w-[36rem] h-[36rem] bg-purple-600/15 rounded-full blur-3xl animate-aurora-slow" />
        <div className="absolute -bottom-40 left-1/3 w-[40rem] h-[40rem] bg-cyan-500/10 rounded-full blur-3xl animate-aurora" />
      </div>

      <div className="container-max pt-12 pb-6 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-medium bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              Privacy-First AI Infrastructure
            </span>

            <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-2 tracking-tight">
              Deploy Your Own Private AI Agent{" "}
              <span className="text-gradient-neon text-gradient-animated">
                in 24 Hours.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 font-semibold mb-1">
              No Cloud Fees. No Data Leaks. Full Ownership.
            </p>

            <p className="text-sm text-gray-400 mb-4 max-w-lg mx-auto">
              A private AI agent running on your own server — no cloud fees, no
              data leaks, full ownership. Buy once, deploy in a day, and it&apos;s
              yours forever.
            </p>
          </motion.div>

          {/* Video with gradient ring frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mb-4"
          >
            <div className="relative rounded-2xl p-px bg-gradient-to-b from-teal-500/50 via-white/10 to-purple-500/40 neon-border animate-pulse-glow max-w-lg mx-auto">
              <video
                className="w-full aspect-video object-cover rounded-2xl bg-slate-900"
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
            {/* Reflection glow */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-teal-500/10 blur-2xl rounded-full" />
            <p className="text-center text-xs text-gray-500 mt-3 font-mono">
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
                className="btn-neon inline-flex items-center justify-center font-mono font-semibold rounded-lg px-5 py-2.5 text-sm transition-all duration-300 hover:scale-[1.03]"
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

            {/* Stats strip */}
            <div className="mt-6 flex items-center justify-center gap-8 sm:gap-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-gradient-neon">
                    {stat.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 font-mono mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
