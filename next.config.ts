import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  allowedDevOrigins: [
    "**.run.app",
    "*.run.app",
    "**.googleusercontent.com",
    "*.googleusercontent.com",
    "**.nklamweb.com",
    "*.nklamweb.com",
  ],
  images: isGitHubPages
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.ts",
      }
    : {
        formats: ["image/avif", "image/webp"],
        qualities: [75, 82],
        deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
        imageSizes: [64, 96, 128, 256, 384],
        minimumCacheTTL: 2592000,
        remotePatterns: [
          {
            protocol: "https",
            hostname: "picsum.photos",
            port: "",
            pathname: "/**",
          },
        ],
      },
};

export default nextConfig;
