import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable experimental features for better hot reload
  experimental: {
    turbo: {
      // Configure file watching
      watchOptions: {
        ignored: ["**/node_modules/**", "**/.git/**", "**/.next/**"],
        aggregateTimeout: 300,
        poll: false,
      },
    },
  },
  // Ensure proper file watching
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ["**/node_modules/**", "**/.git/**"],
      };
    }
    return config;
  },
};

export default nextConfig;
