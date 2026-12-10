import { type MetadataRoute } from "next";

// Lets a phone install Stash to the home screen and open it without browser
// chrome. "/" sends a signed-in user to their stash, so it is the start page.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Stash",
    short_name: "Stash",
    description:
      "A quiet, typographic place to save things and find them again.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f7f7",
    theme_color: "#f5f7f7",
    icons: [
      { src: "/stash-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/stash-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
