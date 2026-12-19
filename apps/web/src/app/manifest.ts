import type { MetadataRoute } from "next";

// Page background from globals.css (--background, live computed #fcfcf9).
const BACKGROUND = "#fcfcf9";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Delicious Wines",
    short_name: "Delicious Wines",
    description: "The table is set and you know the story of the bottle in your hand. A short wine list with clear context for every pick.",
    start_url: "/",
    display: "browser",
    background_color: BACKGROUND,
    theme_color: BACKGROUND,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
