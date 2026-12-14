import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset URLs so the same build works at the site root
// (local preview) and at /ane-geography/ on GitHub Pages.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { host: "127.0.0.1", port: 5173 },
  preview: { host: "127.0.0.1", port: 4173 },
});
