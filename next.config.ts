import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — the site builds to plain HTML/CSS/JS in `out/`
  // for static hosting (Render static site, publish directory: out).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
