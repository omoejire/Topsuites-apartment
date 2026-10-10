// vite.config.ts
import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ✅ Dev-only proxy: makes http://localhost:3000/api/ayo work locally
// ✅ Production unchanged: in prod CloudFront still routes /api/* to API Gateway
const DEV_API_ORIGIN =
  process.env.VITE_DEV_API_ORIGIN ||
  "https://22ycaehwc7.execute-api.us-east-1.amazonaws.com";

export default defineConfig(() => {
  return {
    plugins: [react()],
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