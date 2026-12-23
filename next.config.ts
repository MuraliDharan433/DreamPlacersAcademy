import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Emits .next/standalone — a self-contained server the Docker image runs.
  output: "standalone",
  // The Docker build sets SKIP_BUILD_CHECKS=1: lint and type-checking are the
  // most memory-hungry part of `next build` and can exhaust a small server.
  // Run `npm run lint` / `npm run typecheck` locally instead.
  eslint: { ignoreDuringBuilds: process.env.SKIP_BUILD_CHECKS === "1" },
  typescript: { ignoreBuildErrors: process.env.SKIP_BUILD_CHECKS === "1" },
  // Pages of the old static site, so its Google results keep working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
    // Only self-authored, static SVGs ship from /public here — no
    // user-uploaded or remote SVG ever reaches next/image, so the usual
    // script-injection risk this flag guards against doesn't apply.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
