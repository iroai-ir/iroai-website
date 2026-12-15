import { expect, test } from '@playwright/test'

test.describe('Bilingual routing, design system, SEO, and fallback banner', () => {
  test('redirects / -> /fa (RTL), switches to /en (LTR), verifies logos, dark mode, liquid glass, and zero overflow', async ({
    page,
    context,
  }) => {
    const consoleErrors: string[] = []
    const failedResponses: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('/favicon')) {
        failedResponses.push(`${res.status()} ${res.url()}`)
      }
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await expect(page).toHaveURL(/\/fa\/?$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')

    // Verify balanced radii + liquid glass header & hero panel
    const visualMetrics = await page.evaluate(() => {
      const panel = document.querySelector('.pk-hero__panel')
      const btn = document.querySelector('.pk-hero__ctas .pk-btn')
      const headerBefore = getComputedStyle(document.querySelector('.pk-header')!, '::before')
      const panelStyle = panel ? getComputedStyle(panel) : null
      const btnStyle = btn ? getComputedStyle(btn) : null
      const images = [...document.querySelectorAll('img')].map((img) => ({
        src: img.getAttribute('src'),
        visible: getComputedStyle(img).display !== 'none',
        complete: img.complete,
        naturalWidth: img.naturalWidth,
      }))
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        headerBackdrop:
          headerBefore.backdropFilter ||
          (headerBefore as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter,
        panelRadius: panelStyle?.borderRadius,
        panelBackdrop:
          panelStyle?.backdropFilter ||
          (panelStyle as unknown as { webkitBackdropFilter?: string })?.webkitBackdropFilter,
        btnRadius: btnStyle?.borderRadius,
        visibleImages: images.filter((i) => i.visible),
      }
    })

    expect(visualMetrics.overflow).toBe(false)
    expect(visualMetrics.headerBackdrop).toContain('blur(')
    expect(visualMetrics.panelRadius).toBe('16px')
    expect(visualMetrics.panelBackdrop).toContain('blur(')
    expect(visualMetrics.btnRadius).toBe('8px')
    expect(visualMetrics.visibleImages.length).toBeGreaterThanOrEqual(2)
    for (const img of visualMetrics.visibleImages) {
      expect(img.complete && img.naturalWidth > 0, `Image failed to load: ${img.src}`).toBe(true)
    }

    // Light -> Dark toggle
    await page.getByTestId('theme-toggle').click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    // Switch back to light for EN check
    await page.getByTestId('theme-toggle').click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

    // Switch to English via LocaleSwitch
    await page.getByTestId('locale-switch-en').click()
    await expect(page).toHaveURL(/\/en\/?$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')

    // SEO alternates + canonical
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en\/?$/)
    await expect(page.locator('link[rel="alternate"][hreflang="fa"]')).toHaveAttribute(
      'href',
      /\/fa\/?$/,
    )
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      'href',
      /\/en\/?$/,
    )

    // Cookie persists locale preference on '/'
    const cookies = await context.cookies()
    expect(cookies.find((c) => c.name === 'portal-locale')?.value).toBe('en')

    // Mobile RTL & LTR overflow check (375x812)
    await page.setViewportSize({ width: 375, height: 812 })
    for (const url of ['/fa', '/en', '/fa/soalat', '/en/syllabus']) {
      await page.goto(url)
      const mobileOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      )
      expect(mobileOverflow, `Mobile horizontal overflow on ${url}`).toBe(false)
    }

    expect(consoleErrors).toEqual([])
    expect(failedResponses).toEqual([])
  })

  test('serves sitemap.xml, robots.txt, catalog RSS, and managed redirects', async ({
    page,
    request,
  }) => {
    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.status()).toBe(200)
    const sitemapXml = await sitemap.text()
    expect(sitemapXml).toContain('/fa/soalat')
    expect(sitemapXml).toContain('xhtml:link')

    const robots = await request.get('/robots.txt')
    expect(robots.status()).toBe(200)
    expect(await robots.text()).toContain('Disallow: /admin')

    const rss = await request.get('/fa/akhbar/rss.xml')
    expect(rss.status()).toBe(200)
    expect(rss.headers()['content-type']).toContain('application/rss+xml')
    expect(await rss.text()).toContain('<rss version="2.0"')

    await page.goto('/old-resources')
    await expect(page).toHaveURL(/\/fa\/manabe$/)
  })

  test('preserves the brand and the flag stripe across themes, widths, and writing directions', async ({
    page,
  }) => {
    for (const locale of ['en', 'fa']) {
      await page.goto(`/${locale}`)
      await page.evaluate(() => document.fonts.ready)
      const name = 'Iran Olympiad of Artificial Intelligence'
      if (locale === 'en') {
        await expect(page.locator('h1')).toHaveText(name)
        await expect(page).toHaveTitle(`${name} | IrOAI`)
        await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', name)
      } else {
        await expect(page.locator('h1')).toHaveText('المپیاد ملی هوش مصنوعی ایران')
        await expect(page.locator('.pk-brand__sub')).toHaveText(name)
      }
      const stripe = page.locator('.pk-accent-rule')
      await expect(page.locator('.pk-hero__art')).toHaveCSS('mask-image', /coordinate-field\.svg/)
      await expect(page.locator('.pk-stats__icon')).toHaveCount(4)
      for (const scheme of ['light', 'dark']) {
        const dark = scheme === 'dark'
        await expect(page.locator('html')).toHaveAttribute('data-theme', scheme)
        await expect(stripe).toHaveCSS('height', '3px')
        await expect(stripe).toHaveCSS('border-top', '1px solid rgb(35, 159, 64)')
        await expect(stripe).toHaveCSS('background-color', 'rgb(255, 255, 255)')
        await expect(stripe).toHaveCSS('border-bottom', '1px solid rgb(218, 0, 0)')
        await expect(page.locator('.pk-topbar')).toHaveCSS(
          'background-color',
          dark ? 'rgb(24, 34, 54)' : 'rgb(10, 45, 84)',
        )
        await expect(page.locator('.pk-brand .pk-logo:visible')).toHaveAttribute(
          'src',
          dark ? /iroai-logo-dark\.png$/ : /iroai-logo\.png$/,
        )
        for (const width of [320, 390, 768, 1024, 1080, 1280, 1440, 1920]) {
          await page.setViewportSize({ width, height: 900 })
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          )
          expect(overflow, `${locale} ${scheme} at ${width}px`).toBe(0)
        }
        await page.getByTestId('theme-toggle').click()
      }
      await page.setViewportSize({ width: 375, height: 812 })
      const openMenu = page.locator('.pk-menu-btn')
      await openMenu.click()
      await expect(page.getByRole('dialog')).toBeVisible()
      await expect(page.getByRole('dialog').getByRole('link').first()).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog')).toBeHidden()
      await expect(openMenu).toBeFocused()
      await page.setViewportSize({ width: 1440, height: 900 })
    }
  })

  for (const { source, target, heading, body } of [
    {
      source: 'fa',
      target: 'en',
      heading: 'محتوای فارسی',
      body: 'این متن فقط به زبان فارسی ذخیره شده است.',
    },
    {
      source: 'en',
      target: 'fa',
      heading: 'English content',
      body: 'This text was saved in English only.',
    },
  ]) {
    test(`renders original content and a working fallback link from ${target} to ${source}`, async ({
      page,
    }) => {
      const login = await page.request.post('/api/users/login', {
        data: {
          email: 'admin@iroai.ir',
          password: process.env.SEED_ADMIN_PASSWORD || 'Admin1234!',
        },
      })
      expect(login.ok()).toBe(true)
      const slug = `${source}-only-${Date.now()}`
      const created = await page.request.post(`/api/pages?locale=${source}`, {
        data: {
          title: heading,
          slug,
          _status: 'published',
          blocks: [{ blockType: 'mdxSection', heading, body, width: 'prose' }],
        },
      })
      expect(created.ok()).toBe(true)
      const { doc } = await created.json()
      try {
        await page.goto(`/${target}/${slug}`)
        const banner = page.getByTestId('fallback-banner')
        await expect(banner).toBeVisible()
        await expect(page.locator('main')).toContainText(heading)
        await expect(page.locator('main .rst-content')).toContainText(body)
        const original = banner.getByRole('link')
        await expect(original).toHaveAttribute('href', `/${source}/${slug}`)
        await original.click()
        await expect(page).toHaveURL(`/${source}/${slug}`)
        await expect(banner).toHaveCount(0)
      } finally {
        await page.request.delete(`/api/pages/${doc.id}`)
      }
    })
  }
})
