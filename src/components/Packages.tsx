"use client";

import { motion } from "framer-motion";

const packages = [
  {
    name: "DIY Kit",
    price: "$97",
    value: "One payment. No monthly fees, ever.",
    description:
      "Everything you need to build and launch your own AI agent — step by step, on your own server.",
    features: [
      "Complete AI agent, ready to run on your server",
      "10 ready-made persona templates (pick your niche)",
      "Private GitHub access",
      "Plain-English setup guide — no jargon",
      "Quick-start video walkthrough",
    ],
    support: "Self-serve — no support included.",
    cta: "Buy Now",
    href: "https://3435927108511.gumroad.com/l/rqpyif",
    popular: false,
  },
  {
    name: "DFY Kit",
    price: "$497",
    value: "One payment. Cheaper than hiring a developer.",
    description:
      "We teach the AI about your business, so it sounds like you from day one.",
    features: [
      "Everything in the DIY Kit",
      "A custom AI persona built for your business",
      "A simple guide to feeding the AI your own documents",
      "1 week of personal email support",
    ],
    support: "1 week email support included.",
    cta: "Buy Now",
    href: "https://3435927108511.gumroad.com/l/qtujaj",
    popular: true,
  },
  {
    name: "Done-For-You",
    price: "$2,500+",
    value: "One payment. A fraction of an in-house team.",
    description:
      "Hand us the keys — we build it, launch it, and hand you a working AI agent.",
    features: [
      "Everything in the DFY Kit",
      "We set it all up on your own server",
      "Security & SSL certificates installed",
      "1-hour personal onboarding call",
      "30-day warranty",
    ],
    support: "Everything handled + onboarding call.",
    cta: "Book a Consultation",
    href: "https://cal.com/ashley-moir-wjtrto/business-inteligence-onboarding",
    popular: false,
  },
];

const CheckIcon = () => (
  <svg
    className="w-5 h-5 flex-shrink-0 mt-0.5 text-teal-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Packages() {
  return (
    <section
      id="packages"
      className="py-16 bg-slate-900/50 relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="text-center mb-10">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/30 mb-4"
          >
            Own Your AI. No Cloud Leaks. Deploy in 24 Hours.
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Choose Your <span className="text-gradient-neon">Package</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Privacy-first, self-hosted AI infrastructure kits. One payment, full
            ownership, no recurring fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-2xl p-8 backdrop-blur-md transition-all duration-300 ${
                pkg.popular
                  ? "bg-white/10 border-2 border-teal-500/50 shadow-2xl shadow-teal-500/20 scale-105"
                  : "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/20"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-mono font-bold bg-gradient-to-r from-teal-500 to-purple-500 text-white uppercase tracking-wider">
                  Most Popular
                </span>
              )}

              <div className="text-center mb-6">
                <h3 className="font-mono text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-gradient-neon">
                    {pkg.price}
                  </span>
                  <span className="text-sm text-gray-500"> one-time</span>
                </div>
                <p className="text-xs font-mono text-teal-400/80 mb-3">
                  {pkg.value}
                </p>
                <p className="text-sm text-gray-400">{pkg.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <CheckIcon />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-gray-500 mb-4 text-center">
                {pkg.support}
              </p>

              <a
                href={pkg.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center font-mono font-semibold rounded-lg px-6 py-4 text-base transition-all duration-300 ${
                  pkg.popular
                    ? "btn-neon"
                    : "border border-teal-500/40 text-teal-400 hover:bg-teal-500/10 hover:border-teal-500/60"
                }`}
              >
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
