import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quote Request",
    short_name: "Quote Request",
    description:
      "Get up to 5 free quotes from verified Nigerian vendors, or grow your business by responding to real customer requests.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#95d700",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
