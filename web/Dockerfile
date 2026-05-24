# ─────────────────────────────────────────────
# Stage 1: dependencies
# ─────────────────────────────────────────────
FROM node:22-alpine AS deps
RUN corepack enable && corepack prepare pnpm@10 --activate

WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ─────────────────────────────────────────────
# Stage 2: development (Vite dev server)
# ─────────────────────────────────────────────
FROM deps AS dev

WORKDIR /app
COPY . .

EXPOSE 3000

CMD ["pnpm", "dev", "--host", "0.0.0.0"]

# ─────────────────────────────────────────────
# Stage 3: build + production (nginx)
# ─────────────────────────────────────────────
FROM deps AS build

WORKDIR /app
COPY . .
RUN pnpm build

FROM nginx:alpine AS prod

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
