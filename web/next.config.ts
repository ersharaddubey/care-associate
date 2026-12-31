import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  async redirects() {
    return [
      { source: "/dashboard", destination: "/dashboard/", permanent: false },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
      { source: "/refund-cancellation.html", destination: "/refund-cancellation", permanent: true },
    ];
  },
};

export default nextConfig;
