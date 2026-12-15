FROM docker.io/library/node:24-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY vendor/gonja/ ./vendor/gonja/
RUN (cd vendor/gonja && sha256sum -c SHA256SUMS) \
    && npm install --global --no-audit --no-fund "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile

FROM dependencies AS builder
COPY tsconfig.json next.config.ts ./
COPY public/ ./public/
COPY src/ ./src/
ARG NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER=gonja
RUN case "$NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER" in local|gonja) ;; *) exit 1 ;; esac \
    && BUILD_STANDALONE=1 pnpm build \
    && test ! -f .next/standalone/.env \
    && test ! -f .next/standalone/.env.production

RUN mkdir -p /writable/.next/cache /writable/var/uploads

FROM gcr.io/distroless/nodejs24-debian13:nonroot@sha256:5fdb66b60fd1637afb585b529db7d4a3c58df77d6deecae93e6fb918844497fe AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PATH=/nodejs/bin:${PATH} \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    LOCAL_ASSET_DIR=/app/var/uploads
COPY --from=builder /app/.next/standalone/server.js /app/.next/standalone/package.json ./
COPY --from=builder /app/.next/standalone/node_modules ./node_modules
COPY --from=builder /app/.next/standalone/.next ./.next
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder --chown=65532:65532 /writable/ ./
USER 65532:65532
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+process.env.PORT+'/api/users/me').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
CMD ["server.js"]
