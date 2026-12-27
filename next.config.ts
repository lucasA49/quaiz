import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Aucune photo du site ne dépasse 1920 px : inutile d'en proposer de plus larges.
    deviceSizes: [640, 828, 1080, 1200, 1920],
  },
  // Les vidéos restent une semaine chez le visiteur au lieu d'être revérifiées à chaque visite.
  headers: () => [
    {
      source: "/video/:file*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=604800, stale-while-revalidate=86400",
        },
      ],
    },
  ],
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
