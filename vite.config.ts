import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (process.env.CF_PAGES || url || key) {
    if (
      !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url || "") ||
      !/^sb_publishable_[a-zA-Z0-9_-]+$/.test(key || "")
    ) {
      throw new Error(
        "Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY (sb_publishable_...) in Cloudflare Pages. Never use a secret key."
      );
    }
  }
  return {
    plugins: [
      react(),
      {
        name: "liftkit-project-policy",
        apply: "build",
        writeBundle({ dir }) {
          if (!url) return;
          const file = path.resolve(dir!, "_headers");
          const policy = readFileSync(file, "utf8");
          const source = "connect-src 'self';";
          if (!policy.includes(source))
            throw new Error("Missing connection policy");
          writeFileSync(
            file,
            policy.replace(
              source,
              "connect-src 'self' " + new URL(url).origin + ";"
            )
          );
        },
      },
    ],
    root: path.resolve("client"),
    envDir: process.cwd(),
    publicDir: "pages",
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
        allow: ["client", "shared", "node_modules"].map(dir =>
          path.resolve(dir)
        ),
        deny: ["**/.*", "**/.liftkit/**", "**/*.sqlite*", "**/*.{pem,crt}"],
      },
    },
  };
});
