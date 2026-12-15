import { expect, test } from '@playwright/test'

/**
 * Safari ignores clip paths inside an external <use> sprite, which turned
 * every silhouette into a dark disc on iPhones. Every avatar must point at a
 * symbol in its own page, and the symbol must draw a figure on paper.
 */
test('every silhouette uses a symbol from its own page', async ({ page }) => {
  for (const path of [
    '/',
    '/personae/',
    '/de/salons/faith-and-radical-freedom/',
  ]) {
    await page.goto(path)
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll('svg.avatar use')]
        .map((use) => use.getAttribute('href') ?? '')
        .filter(
          (href) => !href.startsWith('#') || !document.querySelector(href),
        ),
    )
    expect(missing, path).toEqual([])
  }
})

test('a silhouette shows a figure on lighter paper', async ({ page }) => {
  await page.goto('/personae/arendt/')
  const avatar = page.locator('.profile-head svg.avatar').first()
  const box = await avatar.boundingBox()
  if (!box) throw new Error('no avatar on the profile')
  // The paper at the upper left of the circle is lighter than the figure's shoulder.
  const shot = await page.screenshot({
    clip: { x: box.x, y: box.y, width: box.width, height: box.height },
  })
  const brightness = await page.evaluate(async (base64) => {
    const image = new Image()
    image.src = `data:image/png;base64,${base64}`
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    const drawing = canvas.getContext('2d')
    if (!drawing) return [0, 0]
    drawing.drawImage(image, 0, 0)
    function at(
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
    ): number {
      const [red = 0, green = 0, blue = 0] = context.getImageData(
        Math.round(x * image.width),
        Math.round(y * image.height),
        1,
        1,
      ).data
      return (red + green + blue) / 3
    }
    return [at(drawing, 0.22, 0.3), at(drawing, 0.55, 0.9)]
  }, shot.toString('base64'))
  const [paper = 0, figure = 0] = brightness
  expect(paper - figure).toBeGreaterThan(40)
})
