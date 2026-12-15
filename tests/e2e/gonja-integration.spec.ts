import { expect, test } from '@playwright/test'

const ADMIN_EMAIL = 'admin@iroai.ir'
const ADMIN_PASS = process.env.SEED_ADMIN_PASSWORD || 'Admin1234!'
const EDITOR_EMAIL = 'editor@iroai.ir'
const EDITOR_PASS = process.env.SEED_EDITOR_PASSWORD || 'Editor1234!'
const COMMITTEE_EMAIL = 'committee@iroai.ir'
const COMMITTEE_PASS = process.env.SEED_COMMITTEE_PASSWORD || 'Committee1234!'
const PUBLIC_BUCKET = process.env.GONJA_PUBLIC_BUCKET || 'media'
const PRIVATE_BUCKET = process.env.GONJA_PRIVATE_BUCKET || 'vault'

const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
)

async function loginAdminUi(
  page: import('@playwright/test').Page,
  email = ADMIN_EMAIL,
  password = ADMIN_PASS,
) {
  await page.goto('/admin')
  await page.locator('input[name="email"]').fill(email)
  await page.locator('input[name="password"]').fill(password)
  await page.locator('button[type="submit"]').click()
  await expect(page).toHaveURL(/\/admin\/?$/, { timeout: 15_000 })
}

test.describe('Phase 5: Native Gonja S3 Asset Manager integration', () => {
  test.skip(process.env.NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER !== 'gonja', 'Local storage is configured')
  test('denies unauthenticated /api/gonja/session access', async ({ request }) => {
    const res = await request.post('/api/gonja/session', { data: {} })
    expect(res.status()).toBe(401)
  })

  test('mounts native /admin/assets explorer inside Payload Admin with theme parity and no iframe', async ({
    page,
  }) => {
    await loginAdminUi(page)

    const sidebar = page.locator('aside.nav--nav-hydrated')
    await expect(sidebar).toBeAttached()
    if ((await sidebar.getAttribute('inert')) !== null) {
      await page.getByRole('button', { name: 'Open Menu' }).first().click()
    }
    const listed = (bucket: string) =>
      page.waitForResponse(
        (res) =>
          res.url().endsWith('/api/gonja/list') && res.request().postDataJSON().bucket === bucket,
      )
    const mediaList = listed(PUBLIC_BUCKET)
    await page.getByTestId('nav-gonja-assets').click()

    await expect(page).toHaveURL(/\/admin\/assets\/?$/)
    const container = page.getByTestId('gonja-admin-view')
    await expect(container).toBeVisible()
    await expect(container.locator('iframe')).toHaveCount(0)
    await expect(sidebar.locator('a[href="/admin/collections/entries"]')).toBeAttached()
    const explorer = container.locator('[data-gonja="explorer"]')
    const shell = explorer.locator('.shell')
    await expect(shell).toHaveAttribute('dir', 'ltr')
    await expect(shell).toHaveCSS('color-scheme', 'light')
    await expect(explorer.getByRole('button', { name: PUBLIC_BUCKET, exact: true })).toBeVisible()
    expect((await mediaList).status()).toBe(200)
    const vaultList = listed(PRIVATE_BUCKET)
    await explorer.getByRole('button', { name: PRIVATE_BUCKET, exact: true }).click()
    expect((await vaultList).status()).toBe(200)
    await expect(explorer.getByRole('navigation', { name: 'Folder' })).toHaveText(PRIVATE_BUCKET)

    await page.context().addCookies([
      { name: 'payload-lng', value: 'fa', url: page.url() },
      { name: 'payload-theme', value: 'dark', url: page.url() },
    ])
    await page.reload()
    await expect(shell).toHaveAttribute('lang', 'fa')
    await expect(shell).toHaveAttribute('dir', 'rtl')
    await expect(shell).toHaveCSS('color-scheme', 'dark')
    await expect(explorer.getByRole('button', { name: PUBLIC_BUCKET, exact: true })).toBeVisible()
  })

  test('uploads directly to MinIO, issues and revokes /s/[token] share links, and enforces RBAC', async ({
    page,
    browser,
  }) => {
    const login = await page.request.post('/api/users/login', {
      data: {
        email: 'assets@iroai.ir',
        password: process.env.SEED_ASSETS_PASSWORD || 'Assets1234!',
      },
    })
    expect(login.ok()).toBe(true)

    const key = `e2e-direct-${Date.now()}.png`
    const location = { profileId: 'primary', bucket: PRIVATE_BUCKET }
    const target = { ...location, key }

    try {
      // 1. Direct browser upload to MinIO via presigned PUT + confirmUpload
      const signRes = await page.request.post('/api/gonja/signPut', {
        data: { ...target, contentType: 'image/png', size: TINY_PNG.byteLength },
      })
      expect(signRes.ok()).toBe(true)
      const signed = (await signRes.json()) as { url: string; headers: Record<string, string> }

      const putRes = await page.request.put(signed.url, {
        headers: signed.headers,
        data: TINY_PNG,
      })
      expect(putRes.ok()).toBe(true)

      const confirmRes = await page.request.post('/api/gonja/confirmUpload', { data: target })
      expect(confirmRes.ok()).toBe(true)

      // 2. Revocable share link lifecycle + anonymous redemption (zero auth cookies)
      const shareRes = await page.request.post('/api/gonja/createShare', {
        data: { ...target, ttlSeconds: 600, maxDownloads: 3 },
      })
      expect(shareRes.ok()).toBe(true)
      const share = (await shareRes.json()) as { token: string; url: string }
      expect(share.url).toMatch(/\/s\/[A-Za-z0-9_-]+$/)

      const anonCtx = await browser.newContext()
      try {
        const redirectRes = await anonCtx.request.get(share.url, { maxRedirects: 0 })
        expect(redirectRes.status()).toBe(302)

        const fetchRes = await anonCtx.request.get(share.url)
        expect(fetchRes.status()).toBe(200)
        expect(Buffer.from(await fetchRes.body())).toEqual(TINY_PNG)

        const revokeRes = await page.request.post('/api/gonja/revokeShare', {
          data: { token: share.token },
        })
        expect(revokeRes.ok()).toBe(true)

        const afterRevokeRes = await anonCtx.request.get(share.url, { maxRedirects: 0 })
        expect([404, 410]).toContain(afterRevokeRes.status())
      } finally {
        await anonCtx.close()
      }

      // 3. RBAC enforcement: editor (no vault, no share, no policy)
      const editorCtx = await browser.newContext()
      try {
        const eLogin = await editorCtx.request.post('/api/users/login', {
          data: { email: EDITOR_EMAIL, password: EDITOR_PASS },
        })
        expect(eLogin.ok()).toBe(true)

        const eSession = await editorCtx.request.post('/api/gonja/session', { data: {} })
        expect(eSession.ok()).toBe(true)
        const eData = (await eSession.json()) as { profiles: { buckets: { name: string }[] }[] }
        const eBuckets = eData.profiles.flatMap((p) => p.buckets.map((b) => b.name))
        expect(eBuckets).toContain(PUBLIC_BUCKET)
        expect(eBuckets).not.toContain(PRIVATE_BUCKET)

        const vaultListDeny = await editorCtx.request.post('/api/gonja/list', {
          data: { profileId: 'primary', bucket: PRIVATE_BUCKET, prefix: '' },
        })
        expect(vaultListDeny.status()).toBe(403)

        const shareDeny = await editorCtx.request.post('/api/gonja/createShare', {
          data: { ...target, bucket: PUBLIC_BUCKET, ttlSeconds: 60 },
        })
        expect(shareDeny.status()).toBe(403)

        const policyDeny = await editorCtx.request.post('/api/gonja/policy', {
          data: { profileId: 'primary', bucket: PUBLIC_BUCKET },
        })
        expect(policyDeny.status()).toBe(403)
      } finally {
        await editorCtx.close()
      }

      // 4. RBAC enforcement: committee_member (prefix submissions/ only, no remove)
      const commCtx = await browser.newContext()
      try {
        const cLogin = await commCtx.request.post('/api/users/login', {
          data: { email: COMMITTEE_EMAIL, password: COMMITTEE_PASS },
        })
        expect(cLogin.ok()).toBe(true)

        const cSession = await commCtx.request.post('/api/gonja/session', { data: {} })
        const cData = (await cSession.json()) as { actor: { allowedPrefixes?: string[] } }
        expect(cData.actor.allowedPrefixes).toEqual(['submissions/'])

        const rootPutDeny = await commCtx.request.post('/api/gonja/signPut', {
          data: {
            profileId: 'primary',
            bucket: PUBLIC_BUCKET,
            key: 'forbidden.png',
            contentType: 'image/png',
            size: TINY_PNG.byteLength,
          },
        })
        expect(rootPutDeny.status()).toBe(403)

        const scopedPutAllow = await commCtx.request.post('/api/gonja/signPut', {
          data: {
            profileId: 'primary',
            bucket: PUBLIC_BUCKET,
            key: 'submissions/allowed.png',
            contentType: 'image/png',
            size: TINY_PNG.byteLength,
          },
        })
        expect(scopedPutAllow.status()).toBe(200)

        const removeDeny = await commCtx.request.post('/api/gonja/remove', {
          data: { ...target, bucket: PUBLIC_BUCKET, key: `submissions/${key}` },
        })
        expect(removeDeny.status()).toBe(403)
      } finally {
        await commCtx.close()
      }
    } finally {
      await page.request.post('/api/gonja/remove', { data: target }).catch(() => {})
    }
  })

  test('authors an entry cover via AssetRefField + Gonja MinIO upload and renders on public portal', async ({
    page,
  }) => {
    const stamp = Date.now()
    const entrySlug = `gonja-cover-e2e-${stamp}`
    let entryId: number | string | null = null
    let uploadedKey: string | null = null

    await loginAdminUi(page)

    try {
      await page.goto('/admin/collections/entries/create?locale=fa')

      // Select News catalog in sidebar combobox
      const sidebarCatalog = page.locator('#field-catalog')
      await sidebarCatalog.locator('input').first().click()
      await page
        .locator('.rs__option', { hasText: /اخبار|Notices|News/i })
        .first()
        .click()

      await page.locator('input[name="title"]').fill(`خبر آزمایشی گنجه ${stamp}`)
      await page.locator('input[name="slug"]').fill(entrySlug)

      // Upload a PNG cover image via AssetRefField -> Gonja AssetBridge -> MinIO
      const assetField = page.getByTestId('asset-ref-field')
      await expect(assetField).toHaveAttribute('data-provider', 'gonja')
      await assetField.locator('input[type="file"]').setInputFiles({
        name: `cover-${stamp}.png`,
        mimeType: 'image/png',
        buffer: TINY_PNG,
      })

      await expect(assetField.getByTestId('asset-clear')).toBeVisible({ timeout: 15_000 })
      const assetHref = await assetField.locator('a.cms-asset-field__name').getAttribute('href')
      expect(assetHref).toBeTruthy()
      const assetUrl = new URL(assetHref!)
      expect(assetUrl.search).toBe('')
      uploadedKey = decodeURIComponent(assetUrl.pathname.split('/').at(-1)!)
      expect(uploadedKey).toContain(`cover-${stamp}.png`)

      const raastaField = page.getByTestId('raasta-mdx-field')
      const editable = raastaField.getByRole('textbox', { name: 'Editor' })
      await editable.click()
      await page.keyboard.insertText('محتوای آزمایشی متصل به مخزن ابری گنجه.')
      await page.keyboard.press('Enter')
      await raastaField.getByRole('button', { name: 'More', exact: true }).click()
      await raastaField.getByRole('menuitem', { name: 'Image', exact: true }).click()
      const dialog = raastaField.getByRole('dialog', { name: 'Image' })
      await dialog.getByRole('button', { name: 'Choose from library' }).click()
      const picker = page.locator('[data-gonja="picker"]')
      await picker.getByRole('button', { name: uploadedKey, exact: true }).click()
      await expect(picker.getByRole('button', { name: PRIVATE_BUCKET, exact: true })).toHaveCount(0)
      await picker.getByRole('button', { name: 'Select file', exact: true }).click()
      await expect(dialog).toBeHidden()
      await expect(editable.locator('img[src]')).toHaveAttribute('src', assetHref!)

      await page
        .getByRole('button', { name: /Publish|انتشار/i })
        .first()
        .click()
      await expect(page).toHaveURL(/\/admin\/collections\/entries\/\d+/, { timeout: 15_000 })
      entryId = /\/admin\/collections\/entries\/(\d+)/.exec(page.url())?.[1] ?? null

      await page.goto(`/fa/akhbar/${entrySlug}`)
      await expect(page.getByTestId('entry-detail')).toBeVisible()
      await expect(page.locator('h1')).toContainText(stamp.toString())
      const images = page.locator(`img[src*="${uploadedKey}"]`)
      await expect(images).toHaveCount(2)
      await expect(page.locator('.rst-content img')).toHaveAttribute('src', assetHref!)
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded()
        await expect
          .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
          .toBeGreaterThan(0)
      }
    } finally {
      if (entryId) await page.request.delete(`/api/entries/${entryId}`)
      if (uploadedKey) {
        await page.request
          .post('/api/gonja/remove', {
            data: { profileId: 'primary', bucket: PUBLIC_BUCKET, key: uploadedKey },
          })
          .catch(() => {})
      }
    }
  })
})
