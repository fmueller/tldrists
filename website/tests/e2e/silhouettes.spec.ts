import { expect, test, type Page } from '@playwright/test'

/**
 * Silhouettes are images that must follow the scheme really in use: the
 * system setting, the appearance switch, or a host that forces a scheme on
 * the page (the claude.ai viewer). Runs in WebKit too, because Safari has
 * broken the silhouettes before.
 */

async function sheetInUse(page: Page): Promise<string> {
  const image = await page
    .locator('.persona-row .avatar')
    .first()
    .evaluate((avatar) => getComputedStyle(avatar).backgroundImage)
  return /(?:sheet-)(light|dark)/.exec(image)?.[1] ?? image
}

/** Polls: under reduced motion every change still runs a 0.01 ms transition. */
async function expectSheet(page: Page, theme: 'light' | 'dark') {
  await expect.poll(() => sheetInUse(page)).toBe(theme)
}

test('silhouettes follow the scheme in use', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/personae/')
  await expectSheet(page, 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expectSheet(page, 'dark')
  await page.evaluate(() => {
    document.documentElement.dataset['appearance'] = 'light'
  })
  await expectSheet(page, 'light')
  await page.emulateMedia({ colorScheme: 'light' })
  await page.evaluate(() => {
    delete document.documentElement.dataset['appearance']
    document.documentElement.style.colorScheme = 'dark'
  })
  await expectSheet(page, 'dark')
})

test('every silhouette shows its own figure on lighter paper', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  for (const path of ['/personae/', '/personae/arendt/']) {
    await page.goto(path)
    const figures = await page.evaluate(async () => {
      const found: { name: string; contrast: number; position: string }[] = []
      for (const avatar of document.querySelectorAll<HTMLElement>(
        '.persona-row .avatar, .avatar.is-framed',
      )) {
        const style = getComputedStyle(avatar)
        const image = new Image()
        image.src = /url\("(.+?)"\)/.exec(style.backgroundImage)?.[1] ?? ''
        await image.decode()
        const cells = image.width / image.height
        const share = Number.parseFloat(style.backgroundPositionX) / 100
        const left = share * (cells - 1) * image.height
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = image.height
        const drawing = canvas.getContext('2d')
        if (!drawing) throw new Error('no canvas')
        drawing.drawImage(image, -left, 0)
        const brightness = [
          [0.12, 0.35],
          [0.55, 0.9],
        ].map(([x = 0, y = 0]) => {
          const [red = 0, green = 0, blue = 0] = drawing.getImageData(
            Math.round(x * image.height),
            Math.round(y * image.height),
            1,
            1,
          ).data
          return (red + green + blue) / 3
        })
        found.push({
          name: avatar.className,
          contrast: (brightness[0] ?? 0) - (brightness[1] ?? 0),
          position: `${style.backgroundImage} ${style.backgroundPositionX}`,
        })
      }
      return found
    })
    expect(figures.length).toBeGreaterThan(0)
    for (const { name, contrast } of figures)
      expect(contrast, name).toBeGreaterThan(40)
    expect(new Set(figures.map(({ position }) => position)).size).toBe(
      figures.length,
    )
  }
})
