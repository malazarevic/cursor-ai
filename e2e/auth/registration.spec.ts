import { test, expect } from '@playwright/test'
import { generateRandomEmail } from '../fixtures/test-data'

test.describe('User Registration', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should successfully register a new user', async ({ page }) => {
    // Navigate to registration page
    await page.getByRole('link', { name: /sign up|register/i }).click()
    await expect(page).toHaveURL(/register|signup/i)

    // Fill registration form
    const email = generateRandomEmail()
    await page.getByLabel(/email/i).fill(email)
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByLabel(/confirm password/i).fill('TestPassword123!')
    await page.getByLabel(/name|full name/i).fill('Test User')

    // Submit form
    await page.getByRole('button', { name: /register|sign up/i }).click()

    // Verify successful registration
    await expect(page).toHaveURL(/dashboard|home/i)
    await expect(page.getByText(/welcome|dashboard/i)).toBeVisible()
  })

  test('should show validation errors for empty fields', async ({ page }) => {
    await page.getByRole('link', { name: /sign up|register/i }).click()

    // Try to submit empty form
    await page.getByRole('button', { name: /register|sign up/i }).click()

    // Verify validation errors
    await expect(page.getByText(/email.*required/i)).toBeVisible()
    await expect(page.getByText(/password.*required/i)).toBeVisible()
  })

  test('should show error for invalid email format', async ({ page }) => {
    await page.getByRole('link', { name: /sign up|register/i }).click()

    await page.getByLabel(/email/i).fill('invalid-email')
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByLabel(/confirm password/i).fill('TestPassword123!')
    await page.getByLabel(/name/i).fill('Test User')

    await page.getByRole('button', { name: /register|sign up/i }).click()

    await expect(page.getByText(/invalid.*email/i)).toBeVisible()
  })

  test('should show error when passwords do not match', async ({ page }) => {
    await page.getByRole('link', { name: /sign up|register/i }).click()

    const email = generateRandomEmail()
    await page.getByLabel(/email/i).fill(email)
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByLabel(/confirm password/i).fill('DifferentPassword123!')
    await page.getByLabel(/name/i).fill('Test User')

    await page.getByRole('button', { name: /register|sign up/i }).click()

    await expect(page.getByText(/password.*match/i)).toBeVisible()
  })

  test('should show error for weak password', async ({ page }) => {
    await page.getByRole('link', { name: /sign up|register/i }).click()

    const email = generateRandomEmail()
    await page.getByLabel(/email/i).fill(email)
    await page.getByLabel(/password/i).fill('123')
    await page.getByLabel(/confirm password/i).fill('123')
    await page.getByLabel(/name/i).fill('Test User')

    await page.getByRole('button', { name: /register|sign up/i }).click()

    await expect(page.getByText(/password.*strong|weak/i)).toBeVisible()
  })

  test('should show error for duplicate email', async ({ page }) => {
    // First registration
    await page.getByRole('link', { name: /sign up|register/i }).click()
    const email = generateRandomEmail()
    await page.getByLabel(/email/i).fill(email)
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByLabel(/confirm password/i).fill('TestPassword123!')
    await page.getByLabel(/name/i).fill('Test User')
    await page.getByRole('button', { name: /register|sign up/i }).click()
    await expect(page).toHaveURL(/dashboard|home/i)

    // Logout
    await page.getByRole('button', { name: /logout|sign out/i }).click()

    // Try to register with same email
    await page.getByRole('link', { name: /sign up|register/i }).click()
    await page.getByLabel(/email/i).fill(email)
    await page.getByLabel(/password/i).fill('TestPassword123!')
    await page.getByLabel(/confirm password/i).fill('TestPassword123!')
    await page.getByLabel(/name/i).fill('Test User')
    await page.getByRole('button', { name: /register|sign up/i }).click()

    await expect(page.getByText(/email.*already.*exists|already.*registered/i)).toBeVisible()
  })
})
