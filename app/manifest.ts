import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — IT Training & Placement Institute`,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#06070d",
    theme_color: "#06070d",
    lang: "en-IN",
    categories: ["education", "training"],
    icons: [
      {
        src: "/assets/Images/Logo Icon 192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/assets/Images/Logo Image.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/Images/Logo Icon Maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
