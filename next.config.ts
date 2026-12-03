import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is used for the hero portrait so the photo stays sharp.
  images: { qualities: [75, 90] },
};

export default nextConfig;
