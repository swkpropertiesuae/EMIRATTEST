# Enterprise Multi-Stage Production Dockerfile — Emirattest.com
# Targets AWS ECS Fargate (linux/amd64 or linux/arm64) behind ALB with non-root runtime & /healthz probe.

FROM node:22-slim AS builder
WORKDIR /app
COPY package.json package-lock.json ./
COPY server/package.json server/
COPY web/package.json web/
RUN npm ci

COPY . .
ARG VITE_SENTRY_DSN=""
ARG VITE_SENTRY_ENVIRONMENT="production"
ARG VITE_SENTRY_RELEASE="emirattest-web@1.0.0"
ENV VITE_SENTRY_DSN=${VITE_SENTRY_DSN} \
    VITE_SENTRY_ENVIRONMENT=${VITE_SENTRY_ENVIRONMENT} \
    VITE_SENTRY_RELEASE=${VITE_SENTRY_RELEASE}
RUN npm run build

FROM node:22-slim AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY server/package.json server/
COPY web/package.json web/
RUN npm ci --omit=dev --workspace=server

FROM node:22-slim AS runtime
LABEL org.opencontainers.image.title="emirattest.com" \
      org.opencontainers.image.description="Emirattest.com — UAE Document Legalisation, Apostille & PRO Platform" \
      org.opencontainers.image.vendor="Emirattest"

WORKDIR /app
ENV NODE_ENV=production \
    PORT=8787 \
    DATA_DIR=/data \
    NODE_OPTIONS="--max-old-space-size=1024"

RUN groupadd --gid 1001 emirattest \
 && useradd --uid 1001 --gid emirattest --shell /sbin/nologin --create-home emirattest \
 && mkdir -p /data /data/backups /data/uploads \
 && chown -R emirattest:emirattest /app /data

COPY --from=prod-deps --chown=emirattest:emirattest /app/package.json /app/package-lock.json ./
COPY --from=prod-deps --chown=emirattest:emirattest /app/node_modules ./node_modules
COPY --from=builder --chown=emirattest:emirattest /app/server ./server
COPY --from=builder --chown=emirattest:emirattest /app/web/dist ./web/dist

USER emirattest
EXPOSE 8787
VOLUME ["/data"]

HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8787/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "--disable-warning=ExperimentalWarning", "server/src/index.js"]
