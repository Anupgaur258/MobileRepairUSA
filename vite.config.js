import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "./src/pages.js";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:4100",
        configure(proxy) {
          proxy.on("proxyReq", (req) =>
            req.setHeader("origin", "http://localhost:4100"),
          );
        },
      },
    },
  },
  plugins: [
    react(),
    {
      name: "fixtrix-pages",
      writeBundle({ dir }) {
        const template = readFileSync(dir + "/index.html", "utf8");
        for (const [path, title] of Object.entries(pages)) {
          if (path === "home") continue;
          mkdirSync(dir + "/" + path, { recursive: true });
          writeFileSync(
            dir + "/" + path + "/index.html",
            template.replace(
              /<title>.*?<\/title>/,
              "<title>" + title.replaceAll("&", "&amp;") + " | FIXTRIX</title>",
            ),
          );
        }
      },
    },
  ],
});
