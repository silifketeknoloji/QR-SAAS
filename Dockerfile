# ============================================
# QR Menu SaaS - API Dockerfile
# Single stage build for monorepo reliability
# ============================================

FROM node:20-slim
RUN corepack enable && corepack prepare pnpm@10.30.2 --activate
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app

# Copy everything
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json .npmrc ./
COPY apps/api/ ./apps/api/
COPY packages/ ./packages/

# Install all dependencies
RUN pnpm install --frozen-lockfile

# Generate Prisma client
RUN pnpm --filter @qrmenu/db generate

# Build API (nest build resolves workspace packages from source)
RUN pnpm --filter @qrmenu/api build

ENV NODE_ENV=production
EXPOSE 4000

CMD ["node", "apps/api/dist/main"]
