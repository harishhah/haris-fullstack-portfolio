import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.title}`,
    short_name: site.shortName,
    description:
      "Full Stack Developer & Backend Engineer based in Dammam, Saudi Arabia. Building scalable SaaS platforms, backend systems, APIs, and enterprise applications.",
    start_url: "/",
    display: "standalone",
    background_color: "#080a0f",
    theme_color: "#080a0f",
    icons: [
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "192x192", type: "image/png", purpose: "any" },
    ],
  };
}
