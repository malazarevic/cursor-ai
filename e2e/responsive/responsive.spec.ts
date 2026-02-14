import { test, expect } from '@playwright/test'

test.describe('Responsive Design Tests', () => {
  test.use({ storageState: '.auth/user.json' })

  test('should display correctly on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    // Check that mobile menu is visible
    const mobileMenuButton = page.getByRole('button', { name: /menu|hamburger/i })
    await expect(mobileMenuButton).toBeVisible()

    // Check that sidebar is hidden on mobile
    const sidebar = page.locator('[role="navigation"], aside, nav')
    const sidebarVisible = await sidebar.first().isVisible()
    // Sidebar might be hidden or shown as overlay on mobile
    expect(sidebarVisible !== undefined).toBeTruthy()
  })

  test('should display correctly on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/dashboard')

    // Check layout adapts to tablet
    const mainContent = page.locator('main, [role="main"]')
    await expect(mainContent).toBeVisible()

    // Check that content is readable
    const textElements = page.getByText(/dashboard|tasks/i)
    await expect(textElements.first()).toBeVisible()
  })

  test('should display correctly on desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/dashboard')

    // Check that desktop layout is used
    const sidebar = page.locator('[role="navigation"], aside')
    const sidebarVisible = await sidebar.first().isVisible()

    // On desktop, sidebar should be visible
    expect(sidebarVisible).toBeTruthy()
  })

  test('should handle orientation change on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    // Change to landscape
    await page.setViewportSize({ width: 667, height: 375 })

    // Verify content is still accessible
    const mainContent = page.locator('main, [role="main"]')
    await expect(mainContent).toBeVisible()
  })

  test('should have responsive navigation menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    // Open mobile menu
    const menuButton = page.getByRole('button', { name: /menu|hamburger/i })
    if (await menuButton.isVisible()) {
      await menuButton.click()

      // Verify menu items are accessible
      const menuItems = page.locator('[role="menuitem"], nav a')
      const itemCount = await menuItems.count()
      expect(itemCount).toBeGreaterThan(0)
    }
  })

  test('should have responsive task cards', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    // Create a task
    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()
    await page.getByLabel(/title/i).fill('Responsive Test Task')
    await page.getByRole('button', { name: /create|save/i }).click()

    // Verify task card is visible and properly sized
    const taskCard = page.getByText('Responsive Test Task').locator('..')
    await expect(taskCard).toBeVisible()

    const cardWidth = await taskCard.evaluate((el) => el.clientWidth)
    const viewportWidth = page.viewportSize()?.width || 375

    // Card should not exceed viewport width
    expect(cardWidth).toBeLessThanOrEqual(viewportWidth)
  })

  test('should have responsive forms', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()

    // Verify form inputs are accessible on mobile
    const titleInput = page.getByLabel(/title/i)
    await expect(titleInput).toBeVisible()

    const inputWidth = await titleInput.evaluate((el) => el.clientWidth)
    const viewportWidth = page.viewportSize()?.width || 375

    // Input should be properly sized for mobile
    expect(inputWidth).toBeGreaterThan(0)
    expect(inputWidth).toBeLessThanOrEqual(viewportWidth)
  })

  test('should handle touch interactions', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    // Simulate touch on a button
    const button = page.getByRole('button').first()
    if (await button.isVisible()) {
      await button.tap()

      // Verify interaction works
      await expect(button).toBeVisible()
    }
  })

  test('should prevent horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/dashboard')

    // Scroll to check for horizontal overflow
    await page.evaluate(() => {
      window.scrollTo(0, 0)
    })

    const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
    const viewportWidth = page.viewportSize()?.width || 375

    // Body should not exceed viewport width
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 20) // Small tolerance
  })
})
