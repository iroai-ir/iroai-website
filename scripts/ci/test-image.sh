#!/usr/bin/env bash
set -euo pipefail

engine=${CONTAINER_CLI:-docker}
image=${1:?Pass the image built for this test}
export PORT=${PORT:-3000}
export SERVER_URL="http://127.0.0.1:$PORT"
export E2E_BASE_URL="$SERVER_URL"
PAYLOAD_SECRET="$(openssl rand -hex 32)"
PREVIEW_SECRET="$(openssl rand -hex 32)"
export PAYLOAD_SECRET PREVIEW_SECRET
: "${DATABASE_URL:?Use a seeded disposable database}"
: "${NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER:?Choose the adapter used at build time}"

# Use disposable Compose credentials only. Never send the developer's .env into the image.
container=$("$engine" create --network host --cap-drop ALL --security-opt no-new-privileges \
  --env-file .env.example --env HOSTNAME=127.0.0.1 --env PORT --env SERVER_URL \
  --env DATABASE_URL --env PAYLOAD_SECRET --env PREVIEW_SECRET \
  --env NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER --env LOCAL_ASSET_DIR=/app/var/uploads "$image")

cleanup() {
  if [[ $? != 0 ]]; then "$engine" logs --tail 80 "$container" || true; fi
  "$engine" rm -f "$container" >/dev/null
}
trap cleanup EXIT

"$engine" cp "${LOCAL_ASSET_DIR:-var/uploads}/." "$container:/app/var/uploads"
"$engine" start "$container" >/dev/null
curl -fsS --retry 25 --retry-delay 1 --retry-connrefused --max-time 10 "$SERVER_URL/api/users/me" >/dev/null
"$engine" exec "$container" node -e "
  const fs = require('node:fs')
  if (process.getuid() === 0 || ['.env', '.env.production', '.git'].some(p => fs.existsSync(p))) process.exit(1)
  for (const p of ['.next/cache', 'var/uploads']) fs.accessSync(p, fs.constants.W_OK)
"
pnpm test:e2e
