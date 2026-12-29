import { expect, test } from '@playwright/test'

test('Shape cards, answers, coins and synchronized teacher history', async ({ page, browser }) => {
  const failures: string[] = []
  page.on('response', response => {
    if (response.url().includes('/media/') && response.status() >= 400) failures.push(response.url())
  })
  page.on('pageerror', error => failures.push(error.message))
  await page.goto('/')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('Start Learning').click()
  await page.getByRole('button', { name: /Student 2/ }).click()
  await expect(page.locator('.activity h2')).toHaveText([
    'Colour Recognition', 'Number Recognition', 'Picture Matching', 'Shape Recognition',
  ])
  await expect(page.locator('.activity img')).toHaveCount(4)
  await expect.poll(() => page.locator('.activity img').evaluateAll(images =>
    images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true)
  await button('Play Shape Recognition').click()
  const labels = ['Circle', 'Square', 'Triangle', 'Rectangle', 'Oval']
  for (const [index, label] of labels.entries()) {
    await expect(page.getByText('Card ' + (index + 1) + ' of 5')).toBeVisible()
    await expect(page.getByAltText(label, { exact: true })).toBeVisible()
    await button(index === 4 ? 'Start Practice' : 'Next').click()
  }
  for (const [index, label] of labels.entries()) {
    await expect(page.getByText('Find the ' + label.toLowerCase())).toBeVisible()
    await expect(page.locator('.option img')).toHaveCount(3)
    await button(label).click()
    await expect(page.locator('.feedback.good')).toContainText('Well done!')
    await button(index === 4 ? 'Finish' : 'Next').click()
  }
  await expect(page.getByText('You earned 20 Coins!')).toBeVisible()
  await expect(page.getByText('Synced', { exact: true })).toBeVisible()
  expect(failures).toEqual([])

  const report = await browser.newPage()
  await report.goto('/')
  await report.getByRole('button', { name: 'Teacher Portal' }).click()
  await report.getByLabel('Teacher PIN').fill('183726')
  await report.getByRole('button', { name: 'Unlock' }).click()
  await expect(report.getByRole('button', { name: 'Reports', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await report.getByRole('button', { name: 'Reports' }).click()
  await report.getByRole('combobox', { name: 'Student', exact: true }).selectOption('ST002')
  const row = report.getByRole('row').filter({ hasText: 'Shape Recognition' })
  await expect(row.getByRole('cell').nth(1)).toHaveText('5/5')
  await expect(row.getByRole('cell').nth(2)).toHaveText('20')
  await report.close()
})
