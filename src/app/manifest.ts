import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandName,
    short_name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#080808",
    theme_color: "#1a1d20",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
