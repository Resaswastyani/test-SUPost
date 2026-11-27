import type { MetadataRoute } from "next";

/** Web app manifest: lets Android (and desktop Chrome) install the game to the home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tic-Tac-Toe",
    short_name: "Tic-Tac-Toe",
    description: "A two-player Tic-Tac-Toe game with five piece themes and a saved scoreboard.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#74b843",
    theme_color: "#74b843",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
