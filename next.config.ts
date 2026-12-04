import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack doesn't climb to C:\my-projects,
  // watch every sibling project and fail to resolve tailwindcss there.
  turbopack: { root: path.resolve(__dirname) },
  // 90 is used for the hero portrait so the photo stays sharp.
  images: { qualities: [75, 90] },
};

export default nextConfig;
