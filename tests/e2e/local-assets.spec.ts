import { expect, test } from '@playwright/test'

test('local storage supports upload, search and reuse with S3 routes disabled', async ({
  page,
}) => {
  test.skip(process.env.NEXT_PUBLIC_ASSET_BRIDGE_ADAPTER === 'gonja', 'S3 storage is configured')
  const login = await page.request.post('/api/users/login', {
    data: { email: 'admin@iroai.ir', password: process.env.SEED_ADMIN_PASSWORD || 'Admin1234!' },
  })
  expect(login.ok()).toBe(true)
  await page.goto('/admin/assets')
  await expect(page).toHaveURL(/\/admin\/?$/)
  await expect(page.getByTestId('nav-gonja-assets')).toHaveCount(0)
  expect((await page.request.post('/api/gonja/session', { data: {} })).status()).toBe(404)
  expect((await page.request.get('/s/disabled')).status()).toBe(404)

  await page.goto('/admin/collections/entries/create?locale=fa')
  const field = page.getByTestId('asset-ref-field')
  await expect(field).toHaveAttribute('data-provider', 'local')
  const name = `local-cover-${Date.now()}.png`
  const upload = page.waitForResponse(
    (r) => r.request().method() === 'POST' && new URL(r.url()).pathname === '/api/assets',
  )
  await field.locator('input[type="file"]').setInputFiles({
    name,
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    ),
  })
  const result = await upload
  expect(result.ok()).toBe(true)
  const { doc } = await result.json()
  try {
    await field.getByTestId('asset-clear').click()
    await field.getByTestId('asset-pick').click()
    const picker = page.getByTestId('asset-picker')
    await picker.getByTestId('asset-picker-search').fill(name)
    const hit = picker.getByTestId('asset-picker-item')
    await expect(hit).toHaveCount(1)
    await expect(hit).toHaveAttribute('title', name)
    await hit.click()
    await picker.getByTestId('asset-picker-confirm').click()
    const image = field.locator('img')
    await expect(image).toHaveAttribute('src', new RegExp('/api/assets/file/' + name + '$'))
    await expect
      .poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth))
      .toBe(1)
  } finally {
    await page.request.delete(`/api/assets/${doc.id}`)
  }
})
