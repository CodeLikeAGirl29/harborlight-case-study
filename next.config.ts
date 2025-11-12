import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [], // add domains here if you load external images
  },
};

export default nextConfig;
