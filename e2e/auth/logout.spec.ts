import { test, expect } from '@playwright/test'

test.describe('User Logout', () => {
  test.use({ storageState: '.auth/user.json' })

  test('should successfully logout user', async ({ page }) => {
    await page.goto('/dashboard')

    // Verify user is logged in
    await expect(page.getByText(/welcome|dashboard/i)).toBeVisible()

    // Click logout button
    await page.getByRole('button', { name: /logout|sign out/i }).click()

    // Verify redirected to login/home page
    await expect(page).toHaveURL(/login|home|\/$/i)
    await expect(page.getByText(/sign in|login/i)).toBeVisible()
  })

  test('should clear user session on logout', async ({ page }) => {
    await page.goto('/dashboard')

    // Logout
    await page.getByRole('button', { name: /logout|sign out/i }).click()

    // Try to access protected route
    await page.goto('/dashboard')

    // Should be redirected to login
    await expect(page).toHaveURL(/login|\/$/i)
  })

  test('should logout from user menu dropdown', async ({ page }) => {
    await page.goto('/dashboard')

    // Open user menu
    await page.getByRole('button', { name: /user|profile|account/i }).click()

    // Click logout from dropdown
    await page.getByRole('menuitem', { name: /logout|sign out/i }).click()

    // Verify logged out
    await expect(page).toHaveURL(/login|home|\/$/i)
  })
})
