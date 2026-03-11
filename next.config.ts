import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow local images served via API routes
    remotePatterns: [],
  },
  // Expose question bank path to server-side code
  serverExternalPackages: ["@prisma/client"],
};

export default nextConfig;
