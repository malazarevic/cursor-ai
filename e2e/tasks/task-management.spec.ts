import { test, expect } from '@playwright/test'

test.describe('Task Management', () => {
  test.use({ storageState: '.auth/user.json' })

  test.beforeEach(async ({ page }) => {
    await page.goto('/dashboard')
  })

  test('should create a new task', async ({ page }) => {
    // Click create task button
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()

    // Fill task form
    await page.getByLabel(/title/i).fill('Test Task')
    await page.getByLabel(/description/i).fill('This is a test task description')
    await page.getByLabel(/priority/i).selectOption('high')
    await page.getByLabel(/due date/i).fill('2024-12-31')

    // Submit form
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Verify task appears in list
    await expect(page.getByText('Test Task')).toBeVisible()
    await expect(page.getByText('This is a test task description')).toBeVisible()
  })

  test('should show validation errors for empty task title', async ({ page }) => {
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()

    await page.getByLabel(/description/i).fill('Description without title')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    await expect(page.getByText(/title.*required/i)).toBeVisible()
  })

  test('should edit an existing task', async ({ page }) => {
    // Create a task first
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Original Task')
    await page.getByLabel(/description/i).fill('Original description')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Edit the task
    await page.getByText('Original Task').click()
    await page.getByRole('button', { name: /edit/i }).click()

    await page.getByLabel(/title/i).fill('Updated Task')
    await page.getByLabel(/description/i).fill('Updated description')
    await page.getByRole('button', { name: /save|update/i }).click()

    // Verify changes
    await expect(page.getByText('Updated Task')).toBeVisible()
    await expect(page.getByText('Updated description')).toBeVisible()
  })

  test('should mark task as completed', async ({ page }) => {
    // Create a task
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Task to Complete')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Mark as completed
    const taskCard = page.getByText('Task to Complete').locator('..')
    await taskCard.getByRole('checkbox', { name: /complete|done/i }).check()

    // Verify task is marked as completed
    await expect(taskCard).toHaveClass(/completed|done/i)
  })

  test('should delete a task', async ({ page }) => {
    // Create a task
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Task to Delete')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Delete the task
    const taskCard = page.getByText('Task to Delete').locator('..')
    await taskCard.getByRole('button', { name: /delete|remove/i }).click()

    // Confirm deletion if confirmation dialog appears
    const deleteConfirm = page.getByRole('button', { name: /confirm|yes|delete/i })
    if (await deleteConfirm.isVisible()) {
      await deleteConfirm.click()
    }

    // Verify task is removed
    await expect(page.getByText('Task to Delete')).not.toBeVisible()
  })

  test('should filter tasks by status', async ({ page }) => {
    // Create tasks with different statuses
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Active Task')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Completed Task')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Mark one as completed
    const completedTask = page.getByText('Completed Task').locator('..')
    await completedTask.getByRole('checkbox', { name: /complete|done/i }).check()

    // Filter by completed
    await page.getByLabel(/filter|status/i).selectOption('completed')

    // Verify only completed tasks are shown
    await expect(page.getByText('Completed Task')).toBeVisible()
    await expect(page.getByText('Active Task')).not.toBeVisible()
  })

  test('should search tasks', async ({ page }) => {
    // Create multiple tasks
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Important Task')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Regular Task')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Search for specific task
    await page.getByPlaceholder(/search/i).fill('Important')

    // Verify only matching task is shown
    await expect(page.getByText('Important Task')).toBeVisible()
    await expect(page.getByText('Regular Task')).not.toBeVisible()
  })

  test('should display task statistics', async ({ page }) => {
    // Create tasks
    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Task 1')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    await page.getByRole('button', { name: /create.*task|add.*task|new task/i }).click()
    await page.getByLabel(/title/i).fill('Task 2')
    await page.getByRole('button', { name: /create|save|add/i }).click()

    // Verify statistics are displayed
    await expect(page.getByText(/total.*tasks/i)).toBeVisible()
    await expect(page.getByText(/completed/i)).toBeVisible()
    await expect(page.getByText(/pending/i)).toBeVisible()
  })
})
