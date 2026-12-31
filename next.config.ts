import type { NextConfig } from "next";

// GitHub Pages solo sirve archivos estáticos y bajo /<repo>. En Vercel y en local no aplica.
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  ...(pagesBasePath && {
    output: "export",
    basePath: pagesBasePath,
    images: { unoptimized: true },
  }),
  devIndicators: false, // sin insignia de Next al mostrar la demo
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
