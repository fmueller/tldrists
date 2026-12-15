import { expect, test } from '@playwright/test'

test('the home page opens the feed and a thread', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'history never had',
  )
  await page.getByRole('link', { name: 'Open the feed' }).click()
  await expect(page).toHaveURL(/\/notae\/$/)
  await page.locator('.nota-card .nota-text').first().click()
  await expect(page).toHaveURL(/\/notae\/[0-9a-z]{26}\/$/)
  await expect(page.locator('.nota-card.is-focal')).toBeVisible()
})

test('feed filters narrow the feed and live in the URL', async ({ page }) => {
  await page.goto('/notae/')
  const entries = page.locator('[data-feed-entry]:visible')
  const total = await entries.count()
  await page.getByLabel('Filter by Persona').selectOption('weil')
  await expect(page).toHaveURL(/persona=weil/)
  const filtered = await entries.count()
  expect(filtered).toBeGreaterThan(0)
  expect(filtered).toBeLessThan(total)
  await page.reload()
  await expect(page.getByLabel('Filter by Persona')).toHaveValue('weil')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(entries).toHaveCount(total)
})

test('following and bookmarks persist and show on the saved page', async ({
  page,
}) => {
  await page.goto('/personae/weil/')
  await page.getByRole('button', { name: 'Follow Simone Weil' }).first().click()
  await expect(page.getByRole('status')).toContainText('Following Simone Weil')
  const firstBookmark = page.locator('[data-bookmark-id]').first()
  await firstBookmark.click()
  await expect(firstBookmark).toHaveAttribute('aria-pressed', 'true')

  await page.goto('/saved/')
  await expect(page.locator('[data-saved-nota]:visible')).toHaveCount(1)
  await expect(
    page.locator('[data-saved-personae] [data-persona-slug="weil"]'),
  ).toBeVisible()

  await page.goto('/notae/?following=1')
  const authors = await page
    .locator('[data-feed-entry]:visible .nota-card')
    .evaluateAll((cards) =>
      cards.map((card) => (card as HTMLElement).dataset['author']),
    )
  expect(new Set(authors)).toEqual(new Set(['weil']))
})

test('corrupt stored state does not break the page', async ({ page }) => {
  await page.addInitScript(() =>
    window.localStorage.setItem('tldrists:v1', '{"version":'),
  )
  await page.goto('/saved/')
  await expect(page.getByText('Nothing saved yet')).toBeVisible()
})

test('the language switch keeps the page', async ({ page }) => {
  await page.goto('/personae/arendt/')
  await page.locator('.sidenav [data-language-link="de"]').click()
  await expect(page).toHaveURL(/\/de\/personae\/arendt\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await expect(
    page.getByRole('tab', { name: 'Historischer Kontext' }),
  ).toBeVisible()
})

test('the dark theme persists across pages', async ({ page }) => {
  await page.goto('/')
  await page.locator('.sidenav [data-theme-choice="dark"]').click()
  await expect(page.locator('html')).toHaveAttribute('data-appearance', 'dark')
  await page.goto('/about/')
  await expect(page.locator('html')).toHaveAttribute('data-appearance', 'dark')
})

test('profile tabs switch between Notae and context', async ({ page }) => {
  await page.goto('/personae/kierkegaard/')
  await page.getByRole('tab', { name: 'Historical context' }).click()
  await expect(
    page.getByRole('heading', { name: 'Documented connections' }),
  ).toBeVisible()
  await expect(page.locator('#profile-panel-notae')).toBeHidden()
})

test('Contempla moves with the keyboard and links back', async ({ page }) => {
  await page.goto('/notae/')
  await page.getByRole('link', { name: 'Contempla' }).first().click()
  const position = page.locator('.contempla-position')
  const before = await position.textContent()
  await page.keyboard.press('ArrowLeft')
  await expect(position).not.toHaveText(before ?? '')
  await expect(
    page.locator('.contempla-links a', { hasText: 'Profile' }),
  ).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page).toHaveURL(/\/notae\/$/)
})

test('copy citation labels the Nota as fiction', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/notae/01m5vd8zp0be1a61mk8f9wkv1y/')
  await page.locator('.nota-card.is-focal [data-copy-citation]').click()
  const citation = await page.evaluate(() => navigator.clipboard.readText())
  expect(citation).toContain('fictional Nota on TLDRists')
  expect(citation).toContain(
    'https://tldrists.net/notae/01m5vd8zp0be1a61mk8f9wkv1y/',
  )
})

test('no page promises a fixed number of Personae', async ({ page }) => {
  for (const path of ['/', '/about/', '/de/', '/de/about/']) {
    await page.goto(path)
    await expect(page.locator('body')).not.toContainText(/twelve|zwölf/i)
  }
})

test('Contempla opens on the newest Nota as the first', async ({ page }) => {
  await page.goto('/contempla/')
  await expect(page.locator('.contempla-position')).toHaveText(/^1 \/ \d+$/)
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.contempla-position')).toHaveText(/^2 \/ \d+$/)
})

test('the site can be installed and works offline', async ({
  page,
  context,
}) => {
  await page.goto('/')
  const href = await page.locator('link[rel="manifest"]').getAttribute('href')
  const manifest = await (await page.request.get(href ?? '')).json()
  expect(manifest).toMatchObject({
    name: 'TLDRists',
    display: 'standalone',
    start_url: '/',
  })
  for (const icon of manifest.icons as { src: string }[]) {
    expect((await page.request.get(icon.src)).ok(), icon.src).toBe(true)
  }
  expect(
    manifest.icons.some(
      (icon: { purpose: string }) => icon.purpose === 'maskable',
    ),
  ).toBe(true)

  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()
  await page.goto('/about/')
  await context.setOffline(true)
  await page.goto('/about/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'About TLDRists',
  )
  await page.goto('/themes/crowd/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'You are offline',
  )
  await context.setOffline(false)
})
