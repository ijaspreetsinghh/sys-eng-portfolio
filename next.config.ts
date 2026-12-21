import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Compress responses
  compress: true,

  // Strict mode for better React perf
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000, // 1 year
  },

  // Retired service pages were folded into the four core services. Permanent redirects keep inbound links and rankings.
  async redirects() {
    return [
      { source: "/services/business-automation", destination: "/services/ai-development", permanent: true },
      { source: "/services/web-development", destination: "/services/saas-development", permanent: true },
      { source: "/services/software-development", destination: "/services/saas-development", permanent: true },
      { source: "/services/erp-development", destination: "/services/saas-development", permanent: true },
    ];
  },
  // Cache static assets — Next.js manages /_next/static itself
  async headers() {
    return [
      {
        source: "/(.*\\.(?:jpg|jpeg|png|gif|ico|svg|webp|avif|woff|woff2|ttf|otf))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
