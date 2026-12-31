import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false, // sin insignia de Next al mostrar la demo
  cacheComponents: true,
  partialPrefetching: true,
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
