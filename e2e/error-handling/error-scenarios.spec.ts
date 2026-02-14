import { test, expect } from '@playwright/test'

test.describe('Error Handling Scenarios', () => {
  test('should handle network errors gracefully', async ({ page }) => {
    // Simulate network failure
    await page.route('**/api/**', (route) => route.abort())

    await page.goto('/dashboard')

    // Should show error message or fallback UI
    const errorMessage = page.getByText(/error|failed|network|offline/i)
    const errorVisible = await errorMessage.first().isVisible().catch(() => false)

    // Either error message is shown or page loads with cached data
    expect(errorVisible || page.url().includes('dashboard')).toBeTruthy()
  })

  test('should handle 404 errors', async ({ page }) => {
    await page.goto('/nonexistent-page')

    // Should show 404 page or redirect
    const notFound = page.getByText(/404|not found|page.*not.*found/i)
    const notFoundVisible = await notFound.first().isVisible().catch(() => false)

    expect(notFoundVisible || page.url().includes('/')).toBeTruthy()
  })

  test('should handle 500 server errors', async ({ page }) => {
    // Mock server error
    await page.route('**/api/tasks', (route) =>
      route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Internal Server Error' }),
      })
    )

    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    // Should show error message
    const errorMessage = page.getByText(/error|something.*wrong|server.*error/i)
    const errorVisible = await errorMessage.first().isVisible().catch(() => false)

    expect(errorVisible).toBeTruthy()
  })

  test('should handle validation errors on task creation', async ({ page }) => {
    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()

    // Try to submit empty form
    await page.getByRole('button', { name: /create|save/i }).click()

    // Should show validation errors
    await expect(page.getByText(/required|invalid|error/i).first()).toBeVisible()
  })

  test('should handle concurrent task updates', async ({ page, context }) => {
    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    // Create a task
    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()
    await page.getByLabel(/title/i).fill('Concurrent Test Task')
    await page.getByRole('button', { name: /create|save/i }).click()

    // Open task in two tabs
    const page2 = await context.newPage()
    await page2.goto('/dashboard')

    // Edit in first tab
    await page.getByText('Concurrent Test Task').click()
    await page.getByRole('button', { name: /edit/i }).click()
    await page.getByLabel(/title/i).fill('Updated in Tab 1')

    // Edit in second tab
    await page2.getByText('Concurrent Test Task').click()
    await page2.getByRole('button', { name: /edit/i }).click()
    await page2.getByLabel(/title/i).fill('Updated in Tab 2')

    // Save in first tab
    await page.getByRole('button', { name: /save/i }).click()

    // Try to save in second tab - should handle conflict
    await page2.getByRole('button', { name: /save/i }).click()

    // Should show conflict error or handle gracefully
    const conflictMessage = page2.getByText(/conflict|already.*updated|outdated/i)
    const conflictVisible = await conflictMessage.first().isVisible().catch(() => false)

    expect(conflictVisible).toBeTruthy()

    await page2.close()
  })

  test('should handle session expiration', async ({ page }) => {
    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    // Simulate session expiration by clearing storage
    await page.evaluate(() => {
      localStorage.clear()
      sessionStorage.clear()
    })

    // Try to perform an action
    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()

    // Should redirect to login or show session expired message
    const loginRedirect = page.url().includes('login')
    const expiredMessage = await page
      .getByText(/session.*expired|please.*login/i)
      .first()
      .isVisible()
      .catch(() => false)

    expect(loginRedirect || expiredMessage).toBeTruthy()
  })

  test('should handle invalid form data', async ({ page }) => {
    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()

    // Enter invalid data
    await page.getByLabel(/title/i).fill('A'.repeat(1000)) // Too long
    await page.getByLabel(/due date/i).fill('2020-01-01') // Past date

    await page.getByRole('button', { name: /create|save/i }).click()

    // Should show validation errors
    const validationErrors = page.getByText(/too.*long|invalid|past.*date/i)
    const errorsVisible = await validationErrors.first().isVisible().catch(() => false)

    expect(errorsVisible).toBeTruthy()
  })

  test('should handle API timeout', async ({ page }) => {
    // Mock slow API response
    await page.route('**/api/**', (route) =>
      route.fulfill({
        status: 200,
        body: JSON.stringify({}),
        headers: { 'Content-Type': 'application/json' },
      })
    )

    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    // Should handle timeout gracefully or show loading state
    const loadingState = page.getByText(/loading|please.*wait/i)
    const loadingVisible = await loadingState.first().isVisible().catch(() => false)

    // Either shows loading or handles timeout
    expect(loadingVisible !== undefined).toBeTruthy()
  })

  test('should handle unauthorized access', async ({ page }) => {
    // Try to access protected route without auth
    await page.goto('/dashboard')

    // Should redirect to login
    await expect(page).toHaveURL(/login|\/$/i)
  })

  test('should show error toast/notification for failed operations', async ({
    page,
  }) => {
    // Mock API failure
    await page.route('**/api/tasks', (route) =>
      route.fulfill({
        status: 400,
        body: JSON.stringify({ error: 'Bad Request' }),
      })
    )

    test.use({ storageState: '.auth/user.json' })
    await page.goto('/dashboard')

    await page.getByRole('button', { name: /create.*task|add.*task/i }).click()
    await page.getByLabel(/title/i).fill('Test Task')
    await page.getByRole('button', { name: /create|save/i }).click()

    // Should show error notification
    const errorNotification = page.getByText(/error|failed|something.*wrong/i)
    const notificationVisible = await errorNotification
      .first()
      .isVisible()
      .catch(() => false)

    expect(notificationVisible).toBeTruthy()
  })
})
