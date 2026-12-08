import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : exportable sur n'importe quel hébergeur (GitHub Pages, Netlify…).
  output: "export",
  basePath: process.env.BASE_PATH || "",
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH || "" },
  images: { unoptimized: true },
  trailingSlash: true,
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
