import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "./src/pages.js";
import { defineConfig } from "vite";
// https://vite.dev/config/
export default defineConfig(({ mode, command }) => ({
  esbuild: { jsx: "automatic" },
  build: {
    assetsInlineLimit: 64000,
    rollupOptions: { input: ["index.html", "customer.html"] },
  },
  server: {
    port: 5180,
    proxy: {
      "/rider": "http://127.0.0.1:4100",
      "/admin": "http://127.0.0.1:4100",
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
    {
      name: "fixtrix-pages",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return mode === "live" ||
            (command === "serve" && mode === "development")
            ? html.replace(
                '<html lang="en">',
                '<html lang="en" data-connected>',
              )
            : html;
        },
      },
      writeBundle({ dir }) {
        // Live routes are rendered by the backend, including custom slugs.
        if (mode === "live") return;
        const template = readFileSync(dir + "/index.html", "utf8");
        {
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
            "book",
            "track",
            "portal",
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
        }
      },
    },
  ],
}));
