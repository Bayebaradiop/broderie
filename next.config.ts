import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permet de compiler une version de test dans un autre dossier sans toucher au serveur en cours
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // Données mobiles chères (étude clients) : formats légers et vignettes plus compressées
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    // Photos de démonstration servies par les CDN Pexels et Unsplash.
    // Les photos Wikimedia sont stockées localement dans /public/images.
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  turbopack: {
    // Le dossier parent contient un autre package-lock.json : on fixe la racine du projet.
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
