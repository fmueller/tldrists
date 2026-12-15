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
