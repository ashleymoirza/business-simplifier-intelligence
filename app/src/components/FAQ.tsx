'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'What exactly do I get when I purchase a package?',
    answer:
      'You receive the complete source code (Git repository), Docker configuration files, a production-ready Next.js 14 application, Prisma database schema, Ollama AI integration, and comprehensive documentation including build guides, SOPs, and deployment instructions. Everything you need to deploy your own AI-powered platform.',
  },
  {
    question: 'Do I need technical knowledge to deploy this?',
    answer:
      'Basic terminal/command line knowledge is helpful but not required. Our build guide walks you through every step — from provisioning a VPS to going live. The Enterprise package includes done-for-you deployment if you prefer a hands-off approach.',
  },
  {
    question: 'What is Ollama and why do you use it?',
    answer:
      'Ollama is an open-source tool that lets you run AI language models locally on your own server. We use it with the qwen2.5:0.5b model so your AI runs entirely on your infrastructure — no API keys, no per-token charges, no data leaving your server. Your conversations stay private.',
  },
  {
    question: 'What VPS specs do I need?',
    answer:
      'Minimum: Ubuntu 24.04, 2GB RAM, 1 vCPU, 20GB SSD. Recommended: 4GB RAM, 2 vCPU, 40GB SSD. Any VPS provider works — Hetzner, DigitalOcean, Contabo, or local South African providers. Budget around R200–R500/month for hosting.',
  },
  {
    question: 'Is there really no monthly fee?',
    answer:
      'Correct. You pay once for the software and it is yours forever. The only recurring cost is your VPS hosting (which you control and can shop around for). There are no licensing fees, no per-user charges, and no token limits.',
  },
  {
    question: 'Can I customise the AI agent for my business?',
    answer:
      "Absolutely. The agent's personality, knowledge base, system prompt, and guardrails are all configurable via the agents.md file and the admin dashboard. You can train it on your products, services, and FAQs.",
  },
  {
    question: 'What about updates and security patches?',
    answer:
      'All packages include 12 months of free minor updates via Git pull. Security patches are prioritised and communicated via email. The Enterprise package includes priority bug fixes and 30 days of post-deployment support.',
  },
  {
    question: 'Can I use this for multiple businesses or clients?',
    answer:
      'Each purchase is licensed for a single domain. If you want to deploy for multiple clients (e.g., as an agency), contact us about our Agency Partnership programme for volume pricing.',
  },
  {
    question: 'What is ISPConfig and why do you use it?',
    answer:
      'ISPConfig is an open-source server management panel that handles Nginx, SSL certificates (Let\'s Encrypt), DNS, email, and FTP. It eliminates the need to manually configure web servers and ensures automatic SSL renewal. It is the backbone of our deployment architecture.',
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'Yes. We offer a 7-day money-back guarantee if the software has not been deployed to a production server. Once deployed, we provide support to resolve any issues rather than refunds.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding bg-slate-950 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 dot-matrix-bg opacity-30" />

      <div className="container-max max-w-3xl relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-mono font-medium bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-4"
          >
            Got Questions?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Frequently Asked <span className="text-gradient-neon">Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Everything you need to know before getting started.
          </motion.p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`glass rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === index
                  ? 'border-teal-500/40 shadow-lg shadow-teal-500/10'
                  : 'hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-gray-200 pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-teal-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
