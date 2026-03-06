# ================================
# Stage 1: 安装依赖 & 构建
# ================================
FROM node:22-alpine AS builder

# 启用 pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# 先复制 lockfile，利用 Docker 层缓存
COPY package.json pnpm-lock.yaml ./

# 生产+开发依赖都要装（构建时需要 devDependencies）
RUN pnpm install --frozen-lockfile

# 复制源码
COPY . .

# 构建 Nuxt
RUN pnpm build

# ================================
# Stage 2: 生产运行镜像
# ================================
FROM node:22-alpine AS runner

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# 只复制构建产物
COPY --from=builder /app/.output ./output

ENV NODE_ENV=production
# Nuxt 默认端口，与 EXPOSE 保持一致
ENV PORT=2334
ENV HOST=0.0.0.0

EXPOSE 2334

CMD ["node", "output/server/index.mjs"]
