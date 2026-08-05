import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — IT Training & Placement Institute`,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1b4ed8",
    lang: "en-IN",
    categories: ["education", "training"],
    icons: [
      {
        src: "/assets/Images/Cricle Logo Image.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/assets/Images/Logo Image.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
