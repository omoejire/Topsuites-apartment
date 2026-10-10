// vite.config.ts
import path from "path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { AppRoute } from "./types";

// dist/<route>/index.html files (per-route tags + pre-rendered content) are written
// by scripts/prerender.mjs as the last step of `npm run build`. CloudFront rewrites
// /<route> to /<route>/index.html (see infra/cloudfront-canonical-redirect.js).
function routePages(): Plugin {
  return {
    name: "topsuites-route-pages",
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