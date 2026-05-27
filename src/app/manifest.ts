import type { MetadataRoute } from "next";

import { env } from "@/lib/env";
import { tokens } from "@/theme/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: env.app.name,
    short_name: env.app.name,
    description: env.app.description,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: tokens.color.background.light,
    theme_color: tokens.color.primary.main,
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
      {
        src: "/icons/icon.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
