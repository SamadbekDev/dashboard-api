# Base image comes from Harbor (runner has no Docker Hub access)
ARG NODE_IMAGE=harbor.trustbank.uz/trastpay-v2/node:22-alpine

# ---------- build stage ----------
FROM ${NODE_IMAGE} AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build \
 && npm prune --omit=dev

# ---------- runtime stage ----------
FROM ${NODE_IMAGE}
WORKDIR /app

ENV NODE_ENV=production \
    PORT=4000 \
    TZ=Asia/Tashkent

COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

USER node
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/health" >/dev/null || exit 1

CMD ["node", "dist/main.js"]