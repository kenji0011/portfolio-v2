import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve local portfolio screenshots, portraits, and certificates at 100% native HD resolution
    // without lossy quality=75 re-compression or responsive downscaling blur.
    unoptimized: true,
  },
};

export default nextConfig;
