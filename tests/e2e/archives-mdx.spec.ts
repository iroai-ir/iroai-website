import { expect, test } from '@playwright/test'

test.describe('Dynamic catalogs, archives, and Raasta MDX rendering', () => {
  test('Problem Archive filters, nested groups, KaTeX math, collapsible Hint/Solution, and sibling nav', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/fa/soalat')
    await expect(page.getByTestId('catalog-view')).toHaveAttribute('data-layout', 'table')
    await expect(page.getByTestId('catalog-item').first()).toBeVisible()

    // Filter by Stage 1 via filter bar
    const stageSelect = page.locator('form[data-testid="catalog-filters"] select[name="stage"]')
    await stageSelect.selectOption('stage_1')
    await expect(page).toHaveURL(/stage=stage_1/)
    await expect(page.getByTestId('filter-chip')).toHaveCount(1)

    const first = '/fa/soalat/doreh-2-marhale-1-soal-1'
    const second = '/fa/soalat/doreh-2-marhale-1-soal-2'
    await page
      .locator('a[href="' + first + '"]')
      .first()
      .click()
    await expect(page.getByTestId('entry-detail')).toBeVisible()
    const crumbs = page.getByTestId('breadcrumbs')
    await expect(crumbs).toBeVisible()
    await expect(crumbs.getByRole('link').last()).toHaveAttribute(
      'href',
      '/fa/soalat?stage=stage_1&editionNumber=2',
    )
    await expect(page.getByTestId('entry-meta')).toBeVisible()
    const katex = page.locator('.rst-content .katex').first()
    await expect(katex).toHaveCSS('direction', 'ltr')

    for (const kind of ['hint', 'solution']) {
      const disclosure = page.locator('details.rst-pk-' + kind).first()
      await expect(disclosure).not.toHaveAttribute('open', '')
      await disclosure.locator('summary').click()
      await expect(disclosure).toHaveAttribute('open', '')
    }

    const nextSibling = page.getByTestId('sibling-next')
    await expect(nextSibling).toHaveAttribute('href', second)
    await nextSibling.click()
    await expect(page).toHaveURL(second)
    await expect(page.getByTestId('sibling-prev')).toHaveAttribute('href', first)
    await expect(page.getByTestId('sibling-next')).toHaveCount(0)
  })

  test('Syllabus Matrix, migrated 25 IrOAI resources, Editions, Honors, and Committees render cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })

    await page.goto('/fa/sarfasl')
    await expect(page.locator('.rst-pk-syllabus').first()).toBeVisible()
    await expect(page.locator('.rst-pk-badge--theory').first()).toBeVisible()
    await expect(page.locator('.rst-pk-badge--practice').first()).toBeVisible()
    await expect(page.locator('.rst-pk-badge--both').first()).toBeVisible()

    // Tabs progressive enhancement
    const tabBtn = page.locator('.rst-pk-tablist button').nth(1)
    await tabBtn.click()
    await expect(tabBtn).toHaveAttribute('aria-selected', 'true')

    // Resources archive has migrated aiolympiad.github.io links
    await page.goto('/en/resources?syllabusArea=probability_statistics')
    await expect(page.getByTestId('catalog-view')).toHaveAttribute('data-layout', 'table')
    await expect(page.locator('a[href*="aiolympiad.github.io"]').first()).toBeVisible()

    // Editions, Honors, Committee, Stages, Call for Tasks
    for (const path of [
      '/fa/dorehha',
      '/fa/eftekharat',
      '/fa/komite',
      '/fa/marahel',
      '/en/call-for-tasks',
    ]) {
      const res = await page.goto(path)
      expect(res?.status(), `Unexpected status for ${path}`).toBe(200)
    }
  })
})
