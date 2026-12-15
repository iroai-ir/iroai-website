import { expect, test } from '@playwright/test'

const ADMIN_EMAIL = 'admin@iroai.ir'
const ADMIN_PASS = process.env.SEED_ADMIN_PASSWORD || 'Admin1234!'
const COMMITTEE_EMAIL = 'committee@iroai.ir'
const COMMITTEE_PASS = process.env.SEED_COMMITTEE_PASSWORD || 'Committee1234!'

test.describe('Admin workflows: zero-code catalog, Raasta MDX, ThemeConfig ISR, and RBAC', () => {
  test('denies unauthenticated access to /api/users', async ({ request }) => {
    const res = await request.get('/api/users')
    expect(res.status()).toBe(403)
  })

  test('creates a brand-new catalog + entry via DynamicMetadataField & Raasta MDX and renders via ISR', async ({
    page,
  }) => {
    const stamp = Date.now()
    const catalogKey = `workshops_${stamp}`
    const catalogSlugFa = `kargah-${stamp}`
    const catalogSlugEn = `workshops-${stamp}`
    const entrySlug = `intro-workshop-${stamp}`

    // Log in via Admin UI
    await page.goto('/admin')
    await page.locator('input[name="email"]').fill(ADMIN_EMAIL)
    await page.locator('input[name="password"]').fill(ADMIN_PASS)
    await page.locator('button[type="submit"]').click()
    await expect(page).toHaveURL(/\/admin\/?$/, { timeout: 15_000 })

    await page.goto('/admin/collections/catalogs/create?locale=fa')
    await page.locator('input[name="key"]').fill(catalogKey)
    await page.locator('input[name="title"]').fill('کارگاه‌های آموزشی')
    await page.locator('input[name="slug"]').fill(catalogSlugFa)
    await page.getByRole('button', { name: 'Fields', exact: true }).click()

    const fields = [
      { name: 'year', label: 'سال', type: 'Number' },
      { name: 'level', label: 'سطح', type: 'Select' },
      { name: 'speaker', label: 'ارائه‌دهنده', type: 'Bilingual text' },
    ]
    const input = (name: string) => page.locator(`input[name="${name}"]`)
    for (const [i, field] of fields.entries()) {
      await page.getByRole('button', { name: 'Add Field', exact: true }).click()
      const path = `fieldSchema.${i}`
      const row = page.locator('.array-field__row').filter({ has: input(`${path}.name`) })
      await row.getByRole('button', { name: 'Toggle block' }).first().click()
      await input(`${path}.name`).fill(field.name)
      await input(`${path}.label`).fill(field.label)
      await row.getByRole('combobox').click()
      await page.getByRole('option', { name: field.type, exact: true }).click()
      await row.getByText('Required', { exact: true }).click()
      if (field.name === 'year') {
        await row.getByText('Filterable', { exact: true }).click()
        await row.getByText('Show in list', { exact: true }).click()
      }
      if (field.type === 'Select') {
        const options = [
          ['intro', 'مقدماتی'],
          ['advanced', 'پیشرفته'],
        ]
        for (const [j, [value, label]] of options.entries()) {
          await row.getByRole('button', { name: /Add Option/ }).click()
          await input(`${path}.options.${j}.value`).fill(value)
          await input(`${path}.options.${j}.label`).fill(label)
        }
      }
    }
    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await expect(page).toHaveURL(/\/admin\/collections\/catalogs\/\d+/)
    const catId = new URL(page.url()).pathname.split('/').at(-1)!

    let entryId: number | string | null = null
    try {
      await page.goto(`/admin/collections/catalogs/${catId}?locale=en`)
      await input('slug').fill(catalogSlugEn)
      await input('title').fill('Workshops')
      await page.getByRole('button', { name: 'Fields', exact: true }).click()
      await page.getByRole('button', { name: 'Show All' }).first().click()
      for (const [i, label] of ['Year', 'Level', 'Speaker'].entries()) {
        await input(`fieldSchema.${i}.label`).fill(label)
      }
      await input('fieldSchema.1.options.0.label').fill('Beginner')
      await input('fieldSchema.1.options.1.label').fill('Advanced')
      await page.getByRole('button', { name: 'Save', exact: true }).click()
      await expect(
        page.getByText(/Updated successfully|successfully updated/i).first(),
      ).toBeVisible()
      await page.goto(`/en/${catalogSlugEn}`)
      await expect(page.locator('h1')).toHaveText('Workshops')

      // Author entry inside Admin UI using DynamicMetadataField & RaastaMdxField
      await page.goto('/admin/collections/entries/create?locale=fa')

      // Select the newly created catalog in the sidebar relationship combobox
      const sidebarCatalog = page.locator('#field-catalog')
      await sidebarCatalog.locator('input').first().click()
      await page
        .locator('.rs__option', { hasText: /کارگاه|Workshops/i })
        .first()
        .click()

      await page.locator('input[name="title"]').fill('کارگاه بهینه‌سازی آزمایشی')
      await page.locator('input[name="slug"]').fill(entrySlug)

      // Switch to Metadata tab and fill typed DynamicMetadataField inputs
      await page
        .locator('.tabs-field__tab-button', { hasText: /Metadata|فراداده/i })
        .first()
        .click()
      await expect(page.getByTestId('dynamic-metadata-field')).toHaveAttribute(
        'data-catalog',
        catalogKey,
      )
      await page.getByTestId('meta-year').fill('2026')
      await page.getByTestId('meta-level').selectOption('intro')
      await page.getByTestId('meta-speaker-fa').fill('دکتر آزمایشی')
      await page.getByTestId('meta-speaker-en').fill('Dr. Tester')

      // Switch back to Content tab and author MDX via RaastaMdxField
      await page
        .locator('.tabs-field__tab-button', { hasText: /Content|محتوا/i })
        .first()
        .click()
      const raastaField = page.getByTestId('raasta-mdx-field')
      await expect(raastaField.locator('.rst-editor')).toBeVisible()
      await expect(raastaField).toHaveCSS('--portal-national-green', '#239F40')
      await expect(raastaField).toHaveCSS('--portal-national-red', '#DA0000')
      await expect(raastaField).toHaveCSS('--portal-radius-md', '12px')

      // Click source/markdown mode or type directly into editor content area
      const editable = raastaField
        .locator('.rst-editor [contenteditable="true"], .rst-editor textarea')
        .first()
      await editable.click()
      await page.keyboard.insertText('متن آزمایشی کارگاه بدون نوشتن کد.')

      const previousSitemap = await page.request.get('/sitemap.xml')
      expect(await previousSitemap.text()).not.toContain(entrySlug)

      // Publish the entry
      const publishBtn = page.getByRole('button', { name: /Publish|انتشار/i }).first()
      await publishBtn.click()
      await expect(page).toHaveURL(/\/admin\/collections\/entries\/\d+/, { timeout: 15_000 })
      const match = /\/admin\/collections\/entries\/(\d+)/.exec(page.url())
      entryId = match?.[1] ?? null

      // Verify on public portal immediately via on-demand ISR
      await page.goto(`/fa/${catalogSlugFa}/${entrySlug}`)
      await expect(page.getByTestId('entry-detail')).toBeVisible()
      await expect(page.locator('h1')).toContainText('کارگاه بهینه‌سازی آزمایشی')
      await expect(page.getByTestId('entry-meta')).toContainText('دکتر آزمایشی')
      await expect(page.locator('.rst-content')).toContainText('متن آزمایشی کارگاه بدون نوشتن کد')
      await page.goto(`/en/${catalogSlugEn}/${entrySlug}`)
      await expect(page.getByTestId('fallback-banner')).toBeVisible()
      await expect(page.locator('.rst-content')).toContainText('متن آزمایشی کارگاه بدون نوشتن کد')
      const nextSitemap = await page.request.get('/sitemap.xml')
      expect(await nextSitemap.text()).toContain(`/fa/${catalogSlugFa}/${entrySlug}`)
    } finally {
      if (entryId) await page.request.delete(`/api/entries/${entryId}`)
      await page.request.delete(`/api/catalogs/${catId}`)
    }
  })

  test('requires an active author session for draft previews and validates the destination', async ({
    page,
  }) => {
    const path = '/en'
    const secret = process.env.PREVIEW_SECRET || ''
    expect(secret.length).toBeGreaterThan(0)
    const preview = (destination: string) =>
      page.request.get('/next/preview', {
        params: { secret, path: destination },
        maxRedirects: 0,
      })
    expect((await preview(path)).status()).toBe(403)
    const login = await page.request.post('/api/users/login', {
      data: { email: ADMIN_EMAIL, password: ADMIN_PASS },
    })
    expect(login.ok()).toBe(true)
    for (const invalid of [
      '/\\invalid.example',
      '//invalid.example',
      '/fa/../admin',
      '/en/%2e%2e/admin',
    ]) {
      expect((await preview(invalid)).status()).toBe(400)
    }
    const slug = `draft-preview-${Date.now()}`
    const draft = await page.request.post('/api/pages?locale=en&draft=true', {
      data: {
        title: 'Editorial preview',
        slug,
        _status: 'draft',
        blocks: [{ blockType: 'mdxSection', body: 'Visible only to authors in preview.' }],
      },
    })
    expect(draft.ok()).toBe(true)
    const { doc } = await draft.json()
    try {
      const url = `/en/${slug}`
      const enabled = await preview(url)
      expect(enabled.status()).toBe(307)
      expect(enabled.headers().location).toBe(url)
      await page.goto(url)
      await expect(page.locator('main')).toContainText('Visible only to authors in preview.')
      expect((await page.request.post('/api/users/logout')).ok()).toBe(true)
      await page.reload()
      await expect(page.getByText('Visible only to authors in preview.')).toHaveCount(0)
    } finally {
      await page.request.post('/api/users/login', {
        data: { email: ADMIN_EMAIL, password: ADMIN_PASS },
      })
      await page.request.delete(`/api/pages/${doc.id}`)
    }
  })

  test('applies live ThemeConfig updates via ISR and enforces committee_member RBAC boundaries', async ({
    page,
    browser,
  }) => {
    const login = await page.request.post('/api/users/login', {
      data: { email: ADMIN_EMAIL, password: ADMIN_PASS },
    })
    expect(login.ok()).toBe(true)

    const currentRes = await page.request.get('/api/globals/theme-config')
    const currentTheme = (await currentRes.json()) as { radiusPreset: string }
    const nextPreset = currentTheme.radiusPreset === 'soft' ? 'balanced' : 'soft'

    try {
      const updated = await page.request.post('/api/globals/theme-config', {
        data: { radiusPreset: nextPreset },
      })
      expect(updated.ok()).toBe(true)

      await page.goto('/fa')
      const themeStyle = await page.locator('style#portal-theme').textContent()
      expect(themeStyle).toContain(
        nextPreset === 'soft' ? '--portal-radius-lg:24px' : '--portal-radius-lg:16px',
      )
    } finally {
      await page.request.post('/api/globals/theme-config', {
        data: { radiusPreset: currentTheme.radiusPreset },
      })
    }

    // RBAC check in separate browser context for committee_member
    const committeeCtx = await browser.newContext()
    const cPage = await committeeCtx.newPage()
    try {
      const cLogin = await cPage.request.post('/api/users/login', {
        data: { email: COMMITTEE_EMAIL, password: COMMITTEE_PASS },
      })
      expect(cLogin.ok()).toBe(true)

      // Cannot create catalogs or read audit-logs
      const catDeny = await cPage.request.post('/api/catalogs', {
        data: { key: 'blocked_cat', slug: 'blocked-cat', title: 'Blocked', listLayout: 'list' },
      })
      expect(catDeny.status()).toBe(403)

      const auditDeny = await cPage.request.get('/api/audit-logs')
      expect(auditDeny.status()).toBe(403)

      // Admin nav hides restricted collections
      await cPage.goto('/admin')
      const sidebarNav = cPage.locator('nav.nav__wrap, aside nav').first()
      await expect(sidebarNav).toBeVisible()
      await expect(sidebarNav).not.toContainText(/Audit logs|گزارش ممیزی/)
      await expect(sidebarNav).not.toContainText(/Users|کاربران/)
    } finally {
      await committeeCtx.close()
    }
  })
})
