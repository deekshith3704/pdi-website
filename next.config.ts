import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AVIF first (~20-30% smaller than WebP), WebP for browsers without AVIF.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
