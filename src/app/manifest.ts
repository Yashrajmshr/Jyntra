import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jyntra — We Build Brands That Move",
    short_name: "Jyntra",
    description:
      "Technology, software development, AI automation, digital marketing, and creative production agency.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#FFDA00",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
