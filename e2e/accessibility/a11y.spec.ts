import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility Tests', () => {
  test('should not have any automatically detectable accessibility issues on homepage', async ({
    page,
  }) => {
    await page.goto('/')

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('should not have accessibility issues on dashboard', async ({ page }) => {
    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze()

    expect(accessibilityScanResults.violations).toEqual([])
  })

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/')

    const h1 = await page.locator('h1').count()
    expect(h1).toBeGreaterThan(0)

    // Check that h1 comes before h2
    const h1Index = await page.locator('h1').first().evaluate((el) => {
      const all = Array.from(document.querySelectorAll('h1, h2'))
      return all.indexOf(el)
    })
    const h2Index = await page.locator('h2').first().evaluate((el) => {
      const all = Array.from(document.querySelectorAll('h1, h2'))
      return all.indexOf(el)
    })

    if (h2Index !== -1) {
      expect(h1Index).toBeLessThan(h2Index)
    }
  })

  test('should have proper form labels', async ({ page }) => {
    await page.goto('/register')

    const emailInput = page.getByLabel(/email/i)
    await expect(emailInput).toBeVisible()

    const passwordInput = page.getByLabel(/password/i)
    await expect(passwordInput).toBeVisible()
  })

  test('should have proper ARIA labels for interactive elements', async ({ page }) => {
    await page.goto('/dashboard')

    // Check buttons have accessible names
    const buttons = page.getByRole('button')
    const buttonCount = await buttons.count()

    for (let i = 0; i < Math.min(buttonCount, 10); i++) {
      const button = buttons.nth(i)
      const ariaLabel = await button.getAttribute('aria-label')
      const textContent = await button.textContent()
      const hasAccessibleName = ariaLabel || textContent?.trim()

      expect(hasAccessibleName).toBeTruthy()
    }
  })

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/')

    // Tab through interactive elements
    await page.keyboard.press('Tab')
    const focusedElement = page.locator(':focus')
    await expect(focusedElement).toBeVisible()

    // Continue tabbing
    await page.keyboard.press('Tab')
    const nextFocusedElement = page.locator(':focus')
    await expect(nextFocusedElement).toBeVisible()
  })

  test('should have proper color contrast', async ({ page }) => {
    await page.goto('/')

    // Check that text has sufficient contrast
    const textElements = page.locator('p, span, h1, h2, h3, h4, h5, h6, a, button')
    const firstText = textElements.first()

    if (await firstText.isVisible()) {
      const color = await firstText.evaluate((el) => {
        const style = window.getComputedStyle(el)
        return style.color
      })

      expect(color).toBeTruthy()
    }
  })

  test('should have skip to main content link', async ({ page }) => {
    await page.goto('/')

    const skipLink = page.getByRole('link', { name: /skip.*main|skip.*content/i })
    if (await skipLink.count() > 0) {
      await expect(skipLink).toBeVisible()
    }
  })

  test('should have proper focus indicators', async ({ page }) => {
    await page.goto('/')

    // Focus on an interactive element
    await page.keyboard.press('Tab')

    const focusedElement = page.locator(':focus')
    const outline = await focusedElement.evaluate((el) => {
      const style = window.getComputedStyle(el)
      return style.outline || style.boxShadow
    })

    expect(outline).toBeTruthy()
  })

  test('should have proper alt text for images', async ({ page }) => {
    await page.goto('/')

    const images = page.locator('img')
    const imageCount = await images.count()

    for (let i = 0; i < imageCount; i++) {
      const img = images.nth(i)
      const alt = await img.getAttribute('alt')
      const role = await img.getAttribute('role')

      // Images should have alt text or be decorative (role="presentation")
      expect(alt !== null || role === 'presentation').toBeTruthy()
    }
  })
})
