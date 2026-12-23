import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "./src/pages.js";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  build: { assetsInlineLimit: 64000 },
  server: {
    port: 5180,
    proxy: mode === "live" && {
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
    mode === "live" && react(),
    {
      name: "fixtrix-pages",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return mode === "live" ? readFileSync("live.html", "utf8") : html;
        },
      },
      writeBundle({ dir }) {
        const template = readFileSync(dir + "/index.html", "utf8");
        if (mode !== "live") {
          const standalone = template.replace(
            /<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/g,
            (_, asset) =>
              "<style>" + readFileSync(dir + "/" + asset, "utf8") + "</style>",
          );
          writeFileSync(dir + "/fixtrix.html", standalone);
          const aliases = {
            booking: "book",
            tracking: "track",
            account: "portal",
            privacy: "policies",
            terms: "policies",
            refund: "policies",
            warranty: "policies",
          };
          const routes = [
            ...Object.keys(pages),
            ...Object.keys(aliases),
            "shop",
            "product",
            "cart",
            "book",
            "track",
            "portal",
            "admin",
          ];
          for (const path of new Set(routes)) {
            const hash = aliases[path] || path.split("/")[0];
            mkdirSync(dir + "/" + path, { recursive: true });
            writeFileSync(
              dir + "/" + path + "/index.html",
              template.replace(
                "<script>",
                `<script>if(!location.hash)history.replaceState(null,"","/#${hash}");</script><script>`,
              ),
            );
          }
          return;
        }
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
}));
