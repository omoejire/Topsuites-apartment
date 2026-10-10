// vite.config.ts
import fs from "fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { AppRoute } from "./types";
import { applyRouteMetaToHtml } from "./routeMeta";

// Writes dist/<route>/index.html for every non-home route, cloned from the built
// index.html with that route's title/description/canonical/OG tags, so crawlers
// get unique metadata without running JavaScript. CloudFront rewrites /<route>
// to /<route>/index.html (see infra/cloudfront-canonical-redirect.js).
function routePages(): Plugin {
  return {
    name: "topsuites-route-pages",
    enforce: "post",
    writeBundle(options) {
      const outDir = options.dir || path.resolve("dist");
      const indexHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const route of Object.values(AppRoute)) {
        if (route === AppRoute.HOME) continue;
        const dir = path.join(outDir, route.slice(1));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), applyRouteMetaToHtml(indexHtml, route));
      }
    },
    // `vite preview` only: mirror the CloudFront rewrite so /about serves dist/about/index.html.
    configurePreviewServer(server) {
      const routes = new Set<string>(Object.values(AppRoute).filter((r) => r !== AppRoute.HOME));
      server.middlewares.use((req, _res, next) => {
        const [pathname, query] = (req.url || "").split("?");
        if (routes.has(pathname)) req.url = `${pathname}/index.html${query ? `?${query}` : ""}`;
        next();
      });
    },
  };
}

// ✅ Dev-only proxy: makes http://localhost:3000/api/ayo work locally
// ✅ Production unchanged: in prod CloudFront still routes /api/* to API Gateway
const DEV_API_ORIGIN =
  process.env.VITE_DEV_API_ORIGIN ||
  "https://22ycaehwc7.execute-api.us-east-1.amazonaws.com";

export default defineConfig(() => {
  return {
    plugins: [react(), routePages()],
    server: {
      port: 3000,
      host: "0.0.0.0",
      proxy: {
        "/api": {
          target: DEV_API_ORIGIN,
          changeOrigin: true,
          secure: true,
        },
      },
    },
    // IMPORTANT: Do NOT inject secrets into the browser bundle.
    // All AI calls go via /api/ayo (CloudFront -> API Gateway -> Lambda).
    resolve: {
      alias: {
        "@": path.resolve("."),
      },
    },
  };
});