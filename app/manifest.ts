import type { MetadataRoute } from "next";
import { IDENTITY } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${IDENTITY.name} — ${IDENTITY.role}`,
    short_name: IDENTITY.name,
    description:
      "Portfolio of Akshay Rajhans — full-stack systems, retrieval-augmented search, and cybersecurity tooling.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0c",
    theme_color: "#0a0a0c",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
