import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'github.com',
      pathname: '/lucasandradegs.png'
    }]
  }
};

export default nextConfig;
