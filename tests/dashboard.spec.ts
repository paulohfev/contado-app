import { expect, test } from '@playwright/test'

// Placeholder test: confirms the dashboard renders the "Top expenses" section.
test('dashboard shows the Top expenses section', async ({ page }) => {
  await page.goto('/')

  const section = page.getByRole('region', { name: 'Top expenses' })

  await expect(section).toBeVisible()
  await expect(section.getByText('Top expenses')).toBeVisible()
})
