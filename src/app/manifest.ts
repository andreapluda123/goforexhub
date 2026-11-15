import type { MetadataRoute } from "next";

// Permette di aggiungere il sito alla schermata Home come un'app (su iPhone serve per ricevere le notifiche push).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GoForexHub",
    short_name: "GoForexHub",
    description: "Accademia di trading e sale segnali",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0d12",
    theme_color: "#0a0d12",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
