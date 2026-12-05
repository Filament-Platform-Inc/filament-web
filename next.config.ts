import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Spec §8: page transitions cross-fade + slide via the View Transitions API.
    viewTransition: true,
  },
};

export default nextConfig;
