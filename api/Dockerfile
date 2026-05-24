# ─────────────────────────────────────────────
# Stage 1: dependencies
# ─────────────────────────────────────────────
FROM node:22-alpine AS deps
RUN apk add --no-cache openssl
RUN corepack enable && corepack prepare pnpm@10 --activate

WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ─────────────────────────────────────────────
# Stage 2: development (hot-reload)
# ─────────────────────────────────────────────
FROM deps AS dev

WORKDIR /app
COPY . .
RUN npx prisma generate

EXPOSE 3001

CMD ["sh", "-c", "npx prisma generate && npx prisma migrate deploy && npx tsx prisma/seed.ts && pnpm dev"]

# ─────────────────────────────────────────────
# Stage 3: build + production
# ─────────────────────────────────────────────
FROM deps AS build

WORKDIR /app
COPY . .
RUN npx prisma generate
RUN pnpm build

FROM node:22-alpine AS prod
RUN apk add --no-cache openssl
RUN corepack enable && corepack prepare pnpm@10 --activate

WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/node_modules ./node_modules

EXPOSE 3001

CMD ["sh", "-c", "npx prisma generate && npx prisma migrate deploy && node dist/index.js"]
