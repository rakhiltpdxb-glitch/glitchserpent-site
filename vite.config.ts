import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type PreviewServer, type ViteDevServer } from "vite";
import { createApi } from "./server/api";
import { openStore } from "./server/store";

function attachApi(server: ViteDevServer | PreviewServer) {
  const db = openStore();
  server.httpServer?.once("close", () => db.close());
  server.middlewares.use("/api", createApi(db, false));
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "liftkit-api",
      configureServer: attachApi,
      configurePreviewServer: attachApi,
    },
  ],
  root: path.resolve("client"),
  publicDir: false,
  resolve: {
    alias: {
      "@": path.resolve("client/src"),
      "@shared": path.resolve("shared"),
    },
  },
  build: {
    assetsInlineLimit: 0,
    outDir: path.resolve("dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: true,
    cors: false,
    fs: {
      allow: ["client", "shared", "node_modules"].map(dir => path.resolve(dir)),
      deny: ["**/.*", "**/.liftkit/**", "**/*.sqlite*", "**/*.{pem,crt}"],
    },
  },
});
