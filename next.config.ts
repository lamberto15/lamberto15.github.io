import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files: export static HTML, and no image server.
  // The scaffold's cacheComponents and partialPrefetching are gone because
  // they need a server and the build refuses them in export mode.
  output: "export",
  images: { unoptimized: true },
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
