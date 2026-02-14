import { test, expect } from '@playwright/test'
import { generateRandomEmail } from '../fixtures/test-data'

test.describe('User Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should successfully login with valid credentials', async ({ page }) => {
    // Navigate to login page
    await page.getByRole('link', { name: /sign in|login/i }).click()
    await expect(page).toHaveURL(/login|signin/i)

    // Fill login form
    await page.getByLabel(/email/i).fill('test@example.com')
    await page.getByLabel(/password/i).fill('TestPassword123!')

    // Submit form
    await page.getByRole('button', { name: /sign in|login/i }).click()

    // Verify successful login
    await expect(page).toHaveURL(/dashboard|home/i)
    await expect(page.getByText(/welcome|dashboard/i)).toBeVisible()
  })

  test('should show error for invalid email', async ({ page }) => {
    await page.getByRole('link', { name: /sign in|login/i }).click()

    await page.getByLabel(/email/i).fill('nonexistent@example.com')
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByRole('button', { name: /sign in|login/i }).click()

    await expect(page.getByText(/invalid.*credentials|email.*not.*found/i)).toBeVisible()
  })

  test('should show error for incorrect password', async ({ page }) => {
    await page.getByRole('link', { name: /sign in|login/i }).click()

    await page.getByLabel(/email/i).fill('test@example.com')
    await page.getByLabel(/password/i).fill('WrongPassword123!')
    await page.getByRole('button', { name: /sign in|login/i }).click()

    await expect(page.getByText(/invalid.*password|incorrect.*credentials/i)).toBeVisible()
  })

  test('should show validation errors for empty fields', async ({ page }) => {
    await page.getByRole('link', { name: /sign in|login/i }).click()

    await page.getByRole('button', { name: /sign in|login/i }).click()

    await expect(page.getByText(/email.*required/i)).toBeVisible()
    await expect(page.getByText(/password.*required/i)).toBeVisible()
  })

  test('should navigate to registration from login page', async ({ page }) => {
    await page.getByRole('link', { name: /sign in|login/i }).click()

    await page.getByRole('link', { name: /sign up|register/i }).click()

    await expect(page).toHaveURL(/register|signup/i)
  })

  test('should remember user after page reload', async ({ page }) => {
    // Login
    await page.getByRole('link', { name: /sign in|login/i }).click()
    await page.getByLabel(/email/i).fill('test@example.com')
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByRole('button', { name: /sign in|login/i }).click()
    await expect(page).toHaveURL(/dashboard|home/i)

    // Reload page
    await page.reload()

    // Should still be logged in
    await expect(page).toHaveURL(/dashboard|home/i)
    await expect(page.getByText(/welcome|dashboard/i)).toBeVisible()
  })
})
