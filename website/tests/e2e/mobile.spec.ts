import { expect, test } from '@playwright/test'

test('phones get the bottom navigation and the settings sheet', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('.bottomnav')).toBeVisible()
  await expect(page.locator('.sidenav')).toBeHidden()
  await page.getByRole('button', { name: 'Settings' }).click()
  const sheet = page.getByRole('dialog', { name: 'Settings' })
  await expect(sheet).toBeVisible()
  await sheet.getByRole('button', { name: 'Close settings' }).click()
  await expect(sheet).toBeHidden()
})

test('pages do not scroll sideways on a phone', async ({ page }) => {
  for (const path of [
    '/',
    '/notae/',
    '/personae/arendt/',
    '/salons/faith-and-radical-freedom/',
    '/contempla/',
  ]) {
    await page.goto(path)
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    )
    expect(overflow, path).toBeLessThanOrEqual(0)
  }
})
