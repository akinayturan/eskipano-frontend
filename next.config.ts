import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/sitemap-global-:page.xml",
          destination: "/seo/sitemap/global/:page"
        },
        {
          source: "/sitemap-page-:page.xml",
          destination: "/seo/sitemap/page/:page"
        },
        {
          source: "/sitemap-category-:page.xml",
          destination: "/seo/sitemap/category/:page"
        },
        {
          source: "/sitemap-tag-:page.xml",
          destination: "/seo/sitemap/tag/:page"
        },
        {
          source: "/sitemap-post-:page.xml",
          destination: "/seo/sitemap/post/:page"
        }
      ]
    };
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1600],
    imageSizes: [240, 360, 480, 640, 720],
    minimumCacheTTL: 2_592_000,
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
