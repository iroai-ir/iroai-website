# Iran Olympiad of Artificial Intelligence (IrOAI)

[![Portal CI](https://github.com/iroai-ir/iroai-website/actions/workflows/ci.yml/badge.svg)](https://github.com/iroai-ir/iroai-website/actions/workflows/ci.yml)

A bilingual Payload CMS v3 and Next.js App Router portal with PostgreSQL, Drizzle and Raasta. The Persian site uses RTL layout and the English site uses LTR. All IrOAI content and identity are loaded by the optional seed.

## Run locally

Use Node.js 22.18 or later, the pnpm release specified in `package.json` and Docker Compose or Podman Compose. Copy the example environment file only on a new checkout. Keep the local credentials confined to development.

```sh
pnpm install --frozen-lockfile
cp .env.example .env
docker compose up -d
pnpm minio:init
pnpm seed:iroai
pnpm dev
```

Wait for PostgreSQL and MinIO to become ready before initializing storage. The example environment enables Gonja. The initialization command creates the local buckets and changes their access policies. Use it only against disposable development storage.

For a PostgreSQL-only setup, set `NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER=local` in `.env`, run `docker compose up -d postgres` and skip `pnpm minio:init`. The adapter switch is compiled into the browser bundle. Restart development or rebuild production after changing it.

Open the [Persian portal](http://localhost:3000/fa), [English portal](http://localhost:3000/en), [Payload Admin](http://localhost:3000/admin) or [Gonja explorer](http://localhost:3000/admin/assets). Use the same origin as `NEXT_PUBLIC_SERVER_URL` when opening an admin draft preview.

## Seed and editorial workflow

The seed creates six catalogs, seven pages and 72 entries. The 31 study resources include 25 linked lecture PDFs. Review the example exam dates, notices, people, results, contact details and sample files with the committee before public release. Rerunning the seed updates matching records and globals. Back up editorial changes first. A CLI seed bypasses Next cache invalidation, so run it before serving a fresh build.

For a different site, omit the seed. Set the first administrator through the bootstrap environment variables. In Admin, configure site settings, theme and navigation, then publish a page marked as home. Catalogs define custom fields, taxonomy, filters, grouping, layout and optional sibling navigation. Entry metadata forms follow the selected schema. Pages support ten block types, and Raasta uses the same component registry for editing and public rendering.

The IrOAI seed reads the English name and both UI palettes from [brand.json](brand/brand.json). The top stripe uses the theme's green and red with white between them in both modes. The original artwork retains its own colors. See the [design system](DESIGN_SYSTEM.md) and [architecture](docs/ARCHITECTURE.md) for details.

### Local demo accounts

Development seeding creates these users unless `SEED_DEMO_USERS=false`. Production seeding skips demo users. Disabling demo seeding leaves any previously created users in place. Never deploy a development database with these accounts.

| Email | Role | Default development password |
| --- | --- | --- |
| `admin@iroai.ir` | `super_admin` | `Admin1234!` |
| `editor@iroai.ir` | `editor` | `Editor1234!` |
| `committee@iroai.ir` | `committee_member` | `Committee1234!` |
| `assets@iroai.ir` | `asset_manager` | `Assets1234!` |

Override development passwords with `SEED_ADMIN_PASSWORD`, `SEED_EDITOR_PASSWORD`, `SEED_COMMITTEE_PASSWORD` and `SEED_ASSETS_PASSWORD`.

## Storage

Local uploads and branding use `LOCAL_ASSET_DIR`. Mount persistent storage for this directory in either mode. With `NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER=gonja`, the [Gonja v0.1.0](https://github.com/ahmz1833/gonja/releases/tag/v0.1.0) packages in `vendor/gonja` provide the native Payload view, S3 uploads and revocable shares. The explorer inherits the Payload session, role, language and theme. Content pickers and Raasta use the public bucket. Authorized managers can use the private vault and issue share links at `/s/<token>`.

## Verification

Vitest integration tests use `iroai_test` or `TEST_DATABASE_URL`. Playwright modifies the running site, including theme settings and temporary uploads. Use a separate seeded development environment. The storage tests are selected by the same adapter flag as the running site.

```sh
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm build && pnpm start
```

Run `pnpm test:e2e` in a second terminal. The default target is `http://127.0.0.1:3000`. Override it with `E2E_BASE_URL`. The two storage modes exercise different upload and access-control paths.

## Container builds

[Portal CI](.github/workflows/ci.yml) verifies generated files, migrations, tests, dependency integrity and secrets. It builds and scans two Linux amd64 images and runs Playwright against each with disposable data. Pull requests and manual runs have read-only permissions. Successful pushes to `main` publish the tested Gonja image to [GHCR](https://github.com/orgs/iroai-ir/packages/container/package/iroai-website) with provenance and a CycloneDX software bill of materials. Publishing is the last step. No cluster credentials or server access are used.

```sh
# Build either storage variant without a database or environment file
docker build -t iroai:gonja .
docker build --build-arg NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER=local -t iroai:local .

# Pull and verify the image for a successful main-branch commit
image="ghcr.io/iroai-ir/iroai-website:sha-$(git rev-parse HEAD)"
docker pull "$image"
gh attestation verify "oci://$image" --repo iroai-ir/iroai-website
```

Use the image digest recorded in the workflow summary when selecting a build. Private packages require authenticated GHCR pulls. Supply `SERVER_URL`, `DATABASE_URL`, `PAYLOAD_SECRET`, `PREVIEW_SECRET` and any S3 configuration at runtime. The image listens on port 3000, runs as UID 65532 and needs writable `/app/var/uploads` and `/app/.next/cache` directories. Run migrations and optional seeding from a matching source checkout before startup. Keep uploaded files on persistent storage accessible to the runtime.

## Preparing for deployment

1. Use a clean database, separate credentials, HTTPS and unique `PAYLOAD_SECRET` and `PREVIEW_SECRET` values. Set the public origin and adapter before building. For Gonja, provision public and private buckets with the required policies, allowed origins and browser-reachable presign endpoint. The database account needs access to the Gonja schema.
2. Leave bootstrap credentials unset while running `NODE_ENV=production pnpm db:migrate`. Local development uses schema push. Keep development and production databases separate.
3. To import the example portal, run `NODE_ENV=production pnpm seed:iroai` before serving traffic. Verify the content and assets.
4. Build with `pnpm build`. Set `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD` for the first start on an empty user table. Run `pnpm start`, verify the administrator and remove the bootstrap variables.
5. Configure a production Payload email adapter before enabling password recovery. The development default logs email to the server console. Back up the database and uploads before upgrades.
