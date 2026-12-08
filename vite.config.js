import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  server: {
    host: "0.0.0.0",
    port: 3010,
    strictPort: true,
    allowedHosts: [
      "zkkbzau3vl-3010.agent37.app",
      "pv-f7bd3804f660-a37l-97024a8d-b816-4b29-b44a-380738a52197.freebuff.site",
      "localhost",
      "127.0.0.1",
    ],
  },
});
