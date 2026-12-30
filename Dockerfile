# Optional local static build. Cloudflare Pages runs pnpm run build directly.
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
COPY patches ./patches
RUN corepack pnpm install --frozen-lockfile
COPY tsconfig.json vite.config.ts ./
COPY client ./client
COPY shared ./shared
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY
RUN CF_PAGES=1 corepack pnpm run build

FROM nginx:alpine
COPY --from=build /app/dist/public/ /usr/share/nginx/html/
