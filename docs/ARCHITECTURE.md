# Architecture

Reusable bilingual (FA/EN) modular CMS and portal platform. Payload CMS 3.96 runs inside Next.js 16.5
(App Router) on PostgreSQL (Drizzle adapter). The IrOAI portal is only seed data (`seeds/iroai`).
Deploying without the seed yields a neutral, generic CMS.

## Module boundaries

| Module | Path | Responsibility |
| --- | --- | --- |
| Contracts | `src/contracts/` | Shared TypeScript interfaces for content, rendering, storage and authorization. |
| CMS core | `src/cms-core/` | Payload collections, globals, blocks (configs), field factories, RBAC access, audit + revalidation hooks, dynamic catalog validator, dynamic metadata admin field. |
| MDX | `src/mdx/` | Shared allowlisted component registry (Raasta `MdxComponentSpec[]`), `RaastaMdxField` admin field, safe SSR renderer (`renderMdx`), `<MdxContent>`, client enhancers, component CSS. |
| Asset bridge | `src/asset-bridge/` | Local Payload uploads and native Gonja adapters, pickers, `AssetRefField`, share routes and server URL resolution. |
| Portal kit | `src/portal-kit/` + `src/app/(portal)/` | Theme engine (ThemeConfig -> CSS variables), fonts, layout shell, header/footer variants, block renderers, catalog views, SEO, sitemap, RSS, locale routing (`src/proxy.ts`). |
| Seed | `seeds/iroai/` | Idempotent bilingual IrOAI dataset, brand asset upload, pages, catalogs, entries, navigation, theme. |
| Tests | `tests/unit`, `tests/int`, `tests/e2e` | Vitest unit/integration, Playwright E2E. |

Dependency direction: `contracts` <- everything. `portal-kit` may import `mdx`, `asset-bridge/server`.
`cms-core` references `mdx/admin` and `asset-bridge/admin` only through Payload component paths.
Nothing outside `seeds/` may reference IrOAI-specific content.

## Payload data model (field names MUST equal contract property names)

Localized fields are marked in the contracts with `// localized` or "Localized." comments.

### Collections

- `users` (auth, admin-only): `name`, `role` (`Role`). No public sign-up.
- `assets` (upload, local disk `LOCAL_ASSET_DIR`, served at `/api/assets/file/*`): `alt` (localized), `title`. Converted with `asset-bridge/local/toAssetRef`.
- `catalogs`: `CatalogView` fields. `slug`, `title`, `description`, `fieldSchema[].label`, `fieldSchema[].helpText`, `fieldSchema[].options[].label`, `taxonomy[].label`, `seoDefaults.*` are localized. `key` unique, immutable after creation is recommended.
- `entries` (versions + drafts, live preview): `EntryView` fields. `title`, `slug`, `excerpt`, `bodyMdx`, `seo` localized. `catalog` relationship (required). `metadata` json (non-localized; `localized_text` values are `{fa, en}` objects). `coverAsset` json (AssetRef). `taxonomyTerms` text hasMany. `workflowStatus` select (`draft|review|published`) kept in sync with Payload `_status`. Slug unique per catalog per locale (hook).
- `pages` (versions + drafts, live preview): `PageView` fields; `blocks` uses the 10 block configs, block slugs = `BlockType`. Localize inner text fields, not the blocks array. Exactly one `isHome` page.
- `redirects`: `from` (path), `to` (path or URL), `statusCode` (`301|302`), `enabled`.
- `audit-logs` (immutable: no update/delete for anyone, create only via hooks): `actor` (rel users), `actorEmail`, `action` (`create|update|delete|publish|unpublish|role_change|schema_change|login`), `resource` (collection/global slug), `resourceId`, `summary`, `diff` (json), `createdAt`.

### Globals

- `theme-config`: `ThemeConfigData` (`customCss` field: super_admin only, sanitized). `announcement.text` localized.
- `navigation`: `NavigationData`. Labels, `url`, `description`, column titles, `contact.address/hours` localized.
- `site-settings`: `SiteSettingsData`.

### Links

`LinkRef` rows are a reusable Payload field group (`linkFields()`): `type`, `label`, `page` (rel pages), `catalog` (rel catalogs), `entry` (rel entries), `url`, `query`, `newTab`, `description`. The portal resolves them per locale with localized slugs.

## RBAC

`src/contracts/rbac.ts` (`RBAC_MATRIX`, `can`) is the single source of truth. Access functions in
`src/cms-core/access/` derive from it. `committee_member`: create/update entries only in catalogs with
`committeeEditable: true`; may set `workflowStatus` to `draft`/`review` but never publish; cannot delete.
Anonymous REST/GraphQL reads: published `pages`, `entries`, `catalogs`, globals and `assets` only.

## Cache tags and ISR

Portal reads go through `unstable_cache` (from `next/cache`) tagged with `CACHE_TAGS`. Payload
`afterChange`/`afterDelete` hooks call `revalidateTag(tag, { expire: 0 })`. Hooks must no-op outside a
Next request context (seed scripts) and when `req.context.disableRevalidate` is set.

| Change | Tags |
| --- | --- |
| page | `pages`, `page:<id>` |
| catalog | `catalogs`, `catalog:<key>` |
| entry | `entries` for the sitemap, `catalog:<key>` for affected catalogs, `entry:<id>` |
| theme-config / navigation / site-settings | `theme` / `navigation` / `settings` |
| redirects | `redirects` |
| assets | `assets` |

## MDX (Raasta 0.4.1)

- One registry: `src/mdx/registry.ts` exports `mdxComponents: MdxComponentSpec[]` used by `RaastaMdxField`
  (editor autocomplete + live preview) and by `renderMdx` (`@raasta/renderer` `renderToHtml`).
- Each spec implements `render(ctx)` returning an HTML string (works in SSR and editor preview).
  Raasta's sanitizer keeps only classes matching `rst-*`; component classes use the `rst-pk-` prefix.
- Interactive behaviour (Tabs, PdfViewer embed, copy buttons) is progressive enhancement on the portal
  (`src/mdx/enhance.ts`, a tiny client island). Hint/Solution/Accordion use native `<details>`.
- Imports, expressions and unknown components are disabled. Raw HTML is sanitized.
- KaTeX math and code blocks render LTR-isolated.

## Asset bridge

`AssetBridge` (`src/contracts/asset.ts`) is the only storage API used by admin fields and Raasta. The
local adapter uploads to `POST /api/assets` and lists `GET /api/assets`. The persisted JSON reference carries the provider, object identifier and delivery URL.

`NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER` selects `local` or `gonja` at build time. The Gonja v0.1.0 explorer runs inside Payload at `/admin/assets`. Requests to `/api/gonja/:action` use the Payload session. The server intersects role permissions with the public bucket when a content field or Raasta opens its picker. The standalone explorer can show private objects to authorized managers. Direct transfers use short-lived signed URLs. Revoking a share blocks future redemptions at `/s/[token]`. Previously issued signed URLs can remain valid until expiry.

Local mode omits the Gonja endpoints, hides the explorer link and returns 404 for share URLs. The IrOAI branding assets use Payload's local upload collection in both modes.

## Routing

- `/` -> `/fa` (or the `portal-locale` cookie). `src/proxy.ts` (Next 16 replacement for middleware).
- `/[locale]` home page (`isHome`), `/[locale]/[slug]` page or catalog, `/[locale]/[catalogSlug]/[entrySlug]` entry.
- `/[locale]/[catalogSlug]/rss.xml`, `/sitemap.xml`, `/robots.txt`.
- Unmatched paths consult `redirects` before rendering 404.
- `/admin` and `/api/*` belong to Payload.
- The preview route checks the configured secret, the signed-in author's role and a locale-prefixed local destination. Draft reads recheck the author session on each request and bypass the public cache.
- Localized pages and entries fall back in either direction. A notice links to the original locale. Catalog breadcrumbs follow the configured filterable grouping fields.

## Local development

```sh
podman compose up -d          # or: docker compose up -d
pnpm install
cp .env.example .env
pnpm minio:init               # only for a disposable local Gonja instance
pnpm seed:iroai               # optional IrOAI dataset
pnpm dev                      # http://localhost:3000/admin
```

Parallel tracks use isolated resources: database `iroai_<track>`, port `31<n>0`, `NEXT_DIST_DIR=.next-<track>`.

## Test ID contract (stable selectors for E2E)

| Element | Selector |
| --- | --- |
| Locale switcher links | `[data-testid="locale-switch-fa"]`, `[data-testid="locale-switch-en"]` |
| Color scheme toggle | `[data-testid="theme-toggle"]` (sets `html[data-theme]`) |
| Locale fallback banner | `[data-testid="fallback-banner"]` |
| Breadcrumbs | `nav[data-testid="breadcrumbs"]` |
| Sibling navigation | `[data-testid="sibling-prev"]`, `[data-testid="sibling-next"]` |
| Catalog list root / items | `[data-testid="catalog-view"][data-layout="<layout>"]`, `[data-testid="catalog-item"]` |
| Catalog filter form / chips | `form[data-testid="catalog-filters"]`, `[data-testid="filter-chip"]` |
| Entry detail / metadata strip | `article[data-testid="entry-detail"]`, `[data-testid="entry-meta"]` |
| Page block wrapper | `[data-block="<blockType>"]` |
| MDX output root | `.rst-content` |
| Header / footer | `header[data-testid="site-header"][data-variant]`, `footer[data-testid="site-footer"][data-variant]` |
| Admin Raasta field | `[data-testid="raasta-mdx-field"]` (contains `.rst-editor`) |
| Admin dynamic metadata | `[data-testid="dynamic-metadata-field"]`, inputs `[data-testid="meta-<name>"]` (localized: `meta-<name>-fa`, `meta-<name>-en`) |
| Admin asset field | `[data-testid="asset-ref-field"]`, buttons `asset-pick`, `asset-upload`, `asset-clear` |
| Asset picker modal | `[data-testid="asset-picker"]`, items `[data-testid="asset-picker-item"]`, confirm `asset-picker-confirm` |
