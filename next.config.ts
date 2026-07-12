import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eskipano.com"
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "5088"
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5088"
      }
    ]
  }
};

export default nextConfig;
