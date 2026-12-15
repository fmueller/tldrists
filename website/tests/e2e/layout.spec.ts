import { expect, test } from '@playwright/test'

/** Phones and tablets, in Chromium and WebKit (see playwright.config.ts). */

const PAGES = [
  '/',
  '/notae/',
  '/notae/01m5mz9660py527zwqr2tpgxj5/',
  '/personae/',
  '/de/personae/kierkegaard/',
  '/de/themes/attention/',
  '/de/salons/faith-and-radical-freedom/',
  '/contempla/',
  '/de/contempla/01m5n3mba03rj6nfgh5g6mmzrj/',
  '/saved/',
  '/de/about/',
]

test('phones get the bottom navigation and the settings sheet', async ({
  page,
  viewport,
}) => {
  test.skip((viewport?.width ?? 0) >= 600, 'phones only')
  await page.goto('/')
  await expect(page.locator('.bottomnav')).toBeVisible()
  await expect(page.locator('.sidenav')).toBeHidden()
  await page.getByRole('button', { name: 'Settings' }).click()
  const sheet = page.getByRole('dialog', { name: 'Settings' })
  await expect(sheet).toBeVisible()
  await sheet.getByRole('button', { name: 'Close settings' }).click()
  await expect(sheet).toBeHidden()
})

test('nothing runs past its box', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path)
    const problems = await page.evaluate(() => {
      const found: string[] = []
      const root = document.documentElement
      if (root.scrollWidth > root.clientWidth) {
        found.push(
          `page scrolls sideways by ${root.scrollWidth - root.clientWidth}px`,
        )
      }
      // Horizontal scrollers (filter chips) may run past their box on purpose.
      function insideScroller(element: Element, box: Element): boolean {
        for (
          let parent = element.parentElement;
          parent && parent !== box;
          parent = parent.parentElement
        ) {
          if (getComputedStyle(parent).overflowX !== 'visible') return true
        }
        return false
      }
      const boxes = document.querySelectorAll(
        'main, .contempla, .contempla-stage, .nota-card, .salon-contribution, .persona-row, .profile-head, .rail-block',
      )
      for (const box of boxes) {
        const bounds = box.getBoundingClientRect()
        if (bounds.width === 0) continue
        for (const element of box.querySelectorAll('*')) {
          if (element.closest('svg') !== null && element.tagName !== 'svg')
            continue
          const rect = element.getBoundingClientRect()
          if (rect.width === 0 || insideScroller(element, box)) continue
          if (rect.left < bounds.left - 1 || rect.right > bounds.right + 1) {
            found.push(
              `${element.tagName.toLowerCase()}.${element.getAttribute('class') ?? ''} outside ${box.getAttribute('class') ?? box.tagName}`,
            )
            break
          }
        }
      }
      return found
    })
    expect(problems, path).toEqual([])
  }
})

// Overpass gives the middle dot no width, so it drew over the next space and
// stuck to the following word; src/styles/fonts.css takes it from Literata.
test('middle dots take up room between words', async ({ page }) => {
  await page.goto('/contempla/')
  await page.evaluate(() => document.fonts.ready)
  const widths = await page.evaluate(() => {
    const found: { text: string; width: number }[] = []
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    )
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      const index = node.data.indexOf(' · ')
      if (index < 1) continue
      const range = document.createRange()
      range.setStart(node, index + 1)
      range.setEnd(node, index + 2)
      const rect = range.getBoundingClientRect()
      // Hidden text (the keyboard hint on phones) has no box at all.
      if (rect.height === 0) continue
      found.push({
        text: node.data.slice(index - 4, index + 6),
        width: rect.width,
      })
    }
    return found
  })
  expect(widths.length).toBeGreaterThan(0)
  for (const { text, width } of widths) expect(width, text).toBeGreaterThan(2)
})
