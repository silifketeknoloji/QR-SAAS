# ============================================
# QR Menu SaaS - API Dockerfile
# Single stage build for monorepo reliability
# ============================================

FROM node:20-slim
RUN corepack enable && corepack prepare pnpm@10.30.2 --activate
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app

# Copy workspace config
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json .npmrc ./

# Copy all package.json files (needed for pnpm workspace resolution)
COPY apps/api/package.json ./apps/api/package.json
COPY apps/web/package.json ./apps/web/package.json
COPY packages/db/package.json ./packages/db/package.json
COPY packages/ui/package.json ./packages/ui/package.json
COPY packages/utils/package.json ./packages/utils/package.json
COPY packages/shared-types/package.json ./packages/shared-types/package.json
COPY packages/config-typescript/package.json ./packages/config-typescript/package.json
COPY packages/config-eslint/package.json ./packages/config-eslint/package.json

# Install all dependencies (lockfile needs all workspace package.jsons)
RUN pnpm install --frozen-lockfile

# Now copy source code (only what API needs)
COPY apps/api/ ./apps/api/
COPY packages/ ./packages/

# Generate Prisma client
RUN pnpm --filter @qrmenu/db generate

# Build workspace packages (runtime needs dist/)
RUN pnpm --filter @qrmenu/utils build
RUN pnpm --filter @qrmenu/shared-types build

# Build API
RUN pnpm --filter @qrmenu/api build

ENV NODE_ENV=production
EXPOSE 4000

CMD ["node", "apps/api/dist/main"]
