/** @type {import('next').NextConfig} */

// Image optimization is disabled deliberately.
//
// The Next.js Image Optimizer carries a string of unauthenticated RCE/DoS
// advisories (AVIF/SVG handling, remotePatterns DoS, unbounded disk cache
// growth). This project serves no remote images through next/image, so turning
// the optimizer off removes that attack surface at zero functional cost.
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;