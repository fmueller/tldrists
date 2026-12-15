import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/** Every page type in both languages, scanned in light and dark. */
const PAGES = [
  '/',
  '/notae/',
  '/notae/01m5vd8zp0be1a61mk8f9wkv1y/',
  '/personae/',
  '/personae/arendt/',
  '/themes/',
  '/themes/work/',
  '/salons/',
  '/salons/faith-and-radical-freedom/',
  '/contempla/',
  '/saved/',
  '/about/',
  '/de/',
  '/de/personae/weil/',
  '/de/salons/faith-and-radical-freedom/',
]

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`axe in ${colorScheme}`, () => {
    test.use({ colorScheme })
    for (const path of PAGES) {
      test(path, async ({ page }) => {
        await page.goto(path)
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        expect(
          results.violations.map(
            (violation) =>
              `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
          ),
        ).toEqual([])
      })
    }
  })
}
