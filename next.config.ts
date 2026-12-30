import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Licensed photos load straight from the Pexels and Wikimedia CDNs at the
    // size the browser needs; local images still use the built-in optimiser.
    // See src/lib/image-loader.ts and src/data/photos.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // The optimiser only serves local files.
    remotePatterns: [],
  },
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
