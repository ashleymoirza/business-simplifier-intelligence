'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

const packages = [
  {
    name: 'Starter',
    price: 'R2,500',
    description: 'Perfect for solopreneurs testing AI automation for the first time.',
    features: [
      '1 AI Agent (pre-configured)',
      'Next.js 14 Landing Page',
      'Ollama Integration',
      'Docker Deployment Files',
      'PostgreSQL Database',
      'Basic Knowledge Base (10 docs)',
      'Chat API Endpoint',
      'Complete Source Code',
      'Build & User Guides',
    ],
    cta: 'Get Starter',
    popular: false,
    variant: 'outline' as const,
  },
  {
    name: 'Pro',
    price: 'R7,500',
    description: 'For SMEs ready to deploy AI across customer-facing operations.',
    features: [
      'Everything in Starter, plus:',
      'Up to 3 AI Agents',
      'Custom Branding',
      'ISPConfig Setup Guide',
      'Advanced Knowledge Base (50 docs)',
      'Custom System Prompts',
      'Video-First Funnel Template',
      'DNS Configuration Guide',
      'Database Backup Scripts',
      '1× 30-min Onboarding Call',
    ],
    cta: 'Get Pro',
    popular: true,
    variant: 'primary' as const,
  },
  {
    name: 'Enterprise',
    price: 'R25,000',
    description: 'Full-scale AI deployment with white-glove setup and support.',
    features: [
      'Everything in Pro, plus:',
      'Unlimited AI Agents',
      'Full Custom Design',
      'VPS Deployment (done for you)',
      'ISPConfig Full Configuration',
      'Unlimited Knowledge Base',
      'Custom API Integrations',
      'White-label Option',
      'Priority Bug Fixes',
      '3× 60-min Strategy Calls',
      '30 Days Post-deploy Support',
    ],
    cta: 'Get Enterprise',
    popular: false,
    variant: 'secondary' as const,
  },
];

export default function PackageCards() {
  return (
    <section id="packages" className="section-padding bg-slate-900/50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/30 mb-4"
          >
            One Payment. Forever Yours.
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
            No monthly fees. No hidden costs. Pay once, own your AI infrastructure forever.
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
                  ? 'bg-white/10 border-2 border-teal-500/50 shadow-2xl shadow-teal-500/20 scale-105'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-teal-500/30 hover:shadow-lg hover:shadow-teal-500/20'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-mono font-bold bg-gradient-to-r from-teal-500 to-purple-500 text-white uppercase tracking-wider">
                  Most Popular
                </span>
              )}

              <div className="text-center mb-6">
                <h3 className="font-mono text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="mb-3">
                  <span className="text-4xl font-bold text-gradient-neon">{pkg.price}</span>
                  <span className="text-sm text-gray-500">
                    {' '}one-time
                  </span>
                </div>
                <p className="text-sm text-gray-400">
                  {pkg.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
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
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={pkg.popular ? 'primary' : 'outline'}
                size="lg"
                className="w-full"
              >
                {pkg.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
