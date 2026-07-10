import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eskipano.com"
      }
    ]
  }
};

export default nextConfig;
