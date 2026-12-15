import type { MetadataRoute } from "next"
import { siteConfig } from "@/data/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "dozelix",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f2f3f8",
    theme_color: "#f2f3f8",
    lang: "es-CL",
    dir: "ltr",
    scope: "/",
    orientation: "any",
    categories: ["business", "productivity"],
    icons: [
      {
        src: "/favicon.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon-32x32.png?v=2",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/favicon-16x16.png?v=2",
        sizes: "16x16",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png?v=2",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/android-chrome-192x192.png?v=2",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png?v=2",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
