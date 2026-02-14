import { test as setup, expect } from '@playwright/test'
import path from 'path'

const authFile = path.join(__dirname, '../.auth/user.json')

setup('authenticate', async ({ page }) => {
  // Perform authentication steps
  await page.goto('/')
  
  // Navigate to registration or login
  // This is a placeholder - adjust based on your app's auth flow
  await page.getByRole('link', { name: /sign up|register/i }).click()
  
  // Fill registration form
  const testEmail = `test-${Date.now()}@example.com`
  const testPassword = 'TestPassword123!'
  
  await page.getByLabel(/email/i).fill(testEmail)
  await page.getByLabel(/password/i).fill(testPassword)
  await page.getByLabel(/confirm password/i).fill(testPassword)
  await page.getByLabel(/name/i).fill('Test User')
  
  await page.getByRole('button', { name: /register|sign up/i }).click()
  
  // Wait for successful registration/login
  await expect(page).toHaveURL(/dashboard|home/i)
  
  // Save signed-in state to 'authFile'
  await page.context().storageState({ path: authFile })
})
