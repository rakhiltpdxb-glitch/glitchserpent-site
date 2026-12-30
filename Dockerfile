ARG ARTIFACT_SOURCE=build
FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
COPY patches ./patches
RUN corepack pnpm install --frozen-lockfile
COPY tsconfig.json vite.config.ts ./
COPY client ./client
COPY server ./server
COPY shared ./shared
RUN corepack pnpm run check && corepack pnpm test && corepack pnpm run build

# CI can ship just the verified, self-contained dist directory to the host.
FROM scratch AS prebuilt
COPY dist /app/dist
FROM ${ARTIFACT_SOURCE} AS release

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000 LIFTKIT_DATA_DIR=/data
RUN install -d -o node -g node -m 700 /data
COPY --chown=node:node --from=release /app/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
  CMD ["node","-e","fetch('http://127.0.0.1:3000/api/health').then(async r=>{if(!r.ok||(await r.json()).service!=='liftkit') process.exit(1)})"]
CMD ["node","dist/index.cjs"]
