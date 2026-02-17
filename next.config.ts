import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'axon.ai',
      },
      {
        protocol: 'https',
        hostname: 'www.applovin.com',
      },
    ],
  },
};

export default nextConfig;
