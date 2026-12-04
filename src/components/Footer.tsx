export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white border-t border-white/5">
      <div className="container-max section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-2xl font-bold mb-4">
              Business{" "}
              <span className="text-gradient-neon">Simplifier</span>
            </h3>
            <p className="text-gray-400 max-w-md mb-6">
              Private AI Infrastructure Kits. Self-hosted, modular, and built on
              open-source. Deploy your own AI agent to your own VPS — no cloud
              fees, no data leaks, full ownership.
            </p>
            <a
              href="mailto:hello@businesssimplifier.co.za"
              className="text-gray-500 hover:text-teal-400 transition-colors"
            >
              hello@businesssimplifier.co.za
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#packages"
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Packages
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@businesssimplifier.co.za"
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/privacy"
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/refund"
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Business Simplifier Intelligence. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-600 font-mono">
            Built with Next.js, Ollama, Docker &amp; PostgreSQL — the same stack
            we sell.
          </p>
        </div>
      </div>
    </footer>
  );
}
