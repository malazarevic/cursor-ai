import { chromium, FullConfig } from '@playwright/test'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch()
  const page = await browser.newPage()

  // Create auth directory if it doesn't exist
  const authDir = path.join(__dirname, '.auth')
  // Directory will be created automatically when saving storage state

  // Perform authentication
  await page.goto(config.projects[0].use?.baseURL || 'http://localhost:5173')
  
  // Wait for page to load
  await page.waitForLoadState('networkidle')

  // Check if authentication is available
  const hasAuth = await page.getByRole('link', { name: /sign up|register|sign in|login/i }).count().catch(() => 0)

  if (hasAuth > 0) {
    // Register or login (adjust based on your app)
    const email = `test-${Date.now()}@example.com`
    const password = 'TestPassword123!'

    try {
      const registerLink = page.getByRole('link', { name: /sign up|register/i }).first()
      if (await registerLink.isVisible({ timeout: 5000 }).catch(() => false)) {
        await registerLink.click()
        await page.getByLabel(/email/i).fill(email)
        await page.getByLabel(/password/i).fill(password)
        await page.getByLabel(/confirm password/i).fill(password)
        await page.getByLabel(/name/i).fill('Test User')
        await page.getByRole('button', { name: /register|sign up/i }).click()

        // Wait for successful registration
        await page.waitForURL(/dashboard|home/i, { timeout: 10000 }).catch(() => {})
      }
    } catch (error) {
      // If registration fails, try login
      try {
        const loginLink = page.getByRole('link', { name: /sign in|login/i }).first()
        if (await loginLink.isVisible({ timeout: 5000 }).catch(() => false)) {
          await loginLink.click()
          await page.getByLabel(/email/i).fill('test@example.com')
          await page.getByLabel(/password/i).fill('TestPassword123!')
          await page.getByRole('button', { name: /sign in|login/i }).click()
          await page.waitForURL(/dashboard|home/i, { timeout: 10000 }).catch(() => {})
        }
      } catch (loginError) {
        // Auth not available, create empty auth state
        console.log('Authentication not available, creating empty auth state')
      }
    }
  }

  // Save signed-in state (even if empty)
  await page.context().storageState({ path: path.join(authDir, 'user.json') })

  await browser.close()
}

export default globalSetup
