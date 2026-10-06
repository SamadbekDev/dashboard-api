# ---------- build stage ----------
FROM node:22-alpine AS build
WORKDIR /app

# toolchain for native modules (bcrypt, etc.) - only lives in this stage
RUN apk add --no-cache python3 make g++

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build \
 && npm prune --omit=dev

# ---------- runtime stage ----------
FROM node:22-alpine
WORKDIR /app

ENV NODE_ENV=production \
    PORT=4000 \
    TZ=Asia/Tashkent

RUN apk add --no-cache tzdata

COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

USER node
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/health" >/dev/null || exit 1

CMD ["node", "dist/main.js"]