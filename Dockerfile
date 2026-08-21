# Style: Serpent Constellation — production-equivalent static delivery through Nginx.
FROM node:22-alpine AS build
WORKDIR /app
ARG VITE_FORMSPREE_ENDPOINT=""
ENV VITE_FORMSPREE_ENDPOINT=$VITE_FORMSPREE_ENDPOINT
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm exec vite build --outDir dist

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
