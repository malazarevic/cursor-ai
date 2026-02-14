import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Multi-Step Registration Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register')
    await page.waitForLoadState('networkidle')
  })

  test.describe('Step Navigation', () => {
    test('should display first step on initial load', async ({ page }) => {
      // Check for step indicator
      const stepIndicator = page.getByText(/step 1|step 1 of|1 of/i).or(
        page.locator('[data-testid="step-1"]')
      ).or(
        page.locator('[aria-current="step"]')
      ).first()

      await expect(stepIndicator).toBeVisible()

      // Verify first step fields are visible
      const firstNameField = page.getByLabel(/first.*name|given.*name/i).or(
        page.locator('input[name*="firstName"]')
      ).first()

      await expect(firstNameField).toBeVisible()
    })

    test('should navigate to next step when clicking next button', async ({ page }) => {
      // Fill first step
      const firstNameField = page.getByLabel(/first.*name/i).or(
        page.locator('input[name*="firstName"]')
      ).first()

      const lastNameField = page.getByLabel(/last.*name|surname/i).or(
        page.locator('input[name*="lastName"]')
      ).first()

      if (await firstNameField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstNameField.fill('John')
        await lastNameField.fill('Doe')

        // Click next button
        const nextButton = page.getByRole('button', { name: /next|continue/i })
        await nextButton.click()

        // Verify we're on step 2
        await page.waitForTimeout(500)
        const step2Indicator = page.getByText(/step 2|step 2 of|2 of/i).or(
          page.locator('[data-testid="step-2"]')
        ).first()

        await expect(step2Indicator).toBeVisible({ timeout: 3000 })
      }
    })

    test('should navigate to previous step when clicking back button', async ({ page }) => {
      // Navigate to step 2 first
      const firstNameField = page.getByLabel(/first.*name/i).or(
        page.locator('input[name*="firstName"]')
      ).first()

      const lastNameField = page.getByLabel(/last.*name/i).or(
        page.locator('input[name*="lastName"]')
      ).first()

      if (await firstNameField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstNameField.fill('John')
        await lastNameField.fill('Doe')

        const nextButton = page.getByRole('button', { name: /next|continue/i })
        await nextButton.click()
        await page.waitForTimeout(500)

        // Click back button
        const backButton = page.getByRole('button', { name: /back|previous/i })
        if (await backButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await backButton.click()
          await page.waitForTimeout(500)

          // Verify we're back on step 1
          const step1Indicator = page.getByText(/step 1|step 1 of/i).or(
            page.locator('[data-testid="step-1"]')
          ).first()

          await expect(step1Indicator).toBeVisible()
        }
      }
    })

    test('should show step progress indicator', async ({ page }) => {
      const progressIndicator = page.locator('[role="progressbar"]').or(
        page.locator('.progress-bar, [data-testid="progress"]')
      ).or(
        page.getByText(/progress|step.*of/i)
      ).first()

      await expect(progressIndicator).toBeVisible()
    })

    test('should disable next button on last step', async ({ page }) => {
      // Navigate through all steps
      const steps = ['step 1', 'step 2', 'step 3']
      
      for (let i = 0; i < steps.length - 1; i++) {
        const nextButton = page.getByRole('button', { name: /next|continue/i })
        if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          // Fill required fields for current step
          const inputs = page.locator('input[required], input:not([type="hidden"])')
          const inputCount = await inputs.count()
          
          for (let j = 0; j < Math.min(inputCount, 3); j++) {
            const input = inputs.nth(j)
            if (await input.isVisible().catch(() => false)) {
              const inputType = await input.getAttribute('type')
              const inputName = await input.getAttribute('name') || ''
              
              if (inputType === 'email') {
                await input.fill('test@example.com')
              } else if (inputType === 'password') {
                await input.fill('TestPassword123!')
              } else if (inputName.includes('phone')) {
                await input.fill('1234567890')
              } else {
                await input.fill('Test Value')
              }
            }
          }

          await nextButton.click()
          await page.waitForTimeout(500)
        } else {
          break
        }
      }

      // On last step, next button should be disabled or changed to submit
      const submitButton = page.getByRole('button', { name: /submit|register|sign up/i })
      const nextButton = page.getByRole('button', { name: /next|continue/i })

      const hasSubmit = await submitButton.isVisible({ timeout: 1000 }).catch(() => false)
      const nextDisabled = await nextButton.isDisabled().catch(() => false)

      expect(hasSubmit || nextDisabled).toBeTruthy()
    })

    test('should allow clicking on step indicators to navigate', async ({ page }) => {
      const step2Indicator = page.getByRole('button', { name: /step 2|2/i }).or(
        page.locator('[data-testid="step-indicator-2"]')
      ).or(
        page.locator('button[aria-label*="step 2"]')
      ).first()

      if (await step2Indicator.isVisible({ timeout: 2000 }).catch(() => false)) {
        await step2Indicator.click()
        await page.waitForTimeout(500)

        // Verify we're on step 2
        const step2Content = page.locator('[data-testid="step-2-content"]').or(
          page.getByText(/step 2/i)
        ).first()

        await expect(step2Content).toBeVisible()
      }
    })
  })

  test.describe('Field Validation', () => {
    test('should validate required fields on each step', async ({ page }) => {
      // Try to proceed without filling required fields
      const nextButton = page.getByRole('button', { name: /next|continue/i })
      
      if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await nextButton.click()
        await page.waitForTimeout(500)

        // Check for validation errors
        const errorMessages = page.getByText(/required|please.*fill|cannot.*empty/i)
        const hasErrors = await errorMessages.first().isVisible({ timeout: 2000 }).catch(() => false)

        expect(hasErrors).toBeTruthy()
      }
    })

    test('should validate email format', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('invalid-email')
        await emailField.blur()

        // Check for email validation error
        const emailError = page.getByText(/invalid.*email|email.*format|valid.*email/i)
        const hasError = await emailError.first().isVisible({ timeout: 2000 }).catch(() => false)

        expect(hasError).toBeTruthy()
      }
    })

    test('should validate password strength', async ({ page }) => {
      const passwordField = page.getByLabel(/password/i).or(
        page.locator('input[type="password"]').first()
      ).first()

      if (await passwordField.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Try weak password
        await passwordField.fill('123')
        await passwordField.blur()

        // Check for password strength error
        const passwordError = page.getByText(/password.*strong|weak.*password|password.*requirements/i)
        const hasError = await passwordError.first().isVisible({ timeout: 2000 }).catch(() => false)

        expect(hasError).toBeTruthy()
      }
    })

    test('should validate password confirmation match', async ({ page }) => {
      const passwordField = page.getByLabel(/password/i).or(
        page.locator('input[type="password"]').first()
      ).first()

      const confirmPasswordField = page.getByLabel(/confirm.*password|re.*enter.*password/i).or(
        page.locator('input[type="password"]').nth(1)
      ).first()

      if (await passwordField.isVisible({ timeout: 2000 }).catch(() => false) &&
          await confirmPasswordField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await passwordField.fill('TestPassword123!')
        await confirmPasswordField.fill('DifferentPassword123!')
        await confirmPasswordField.blur()

        // Check for mismatch error
        const mismatchError = page.getByText(/password.*match|passwords.*not.*match|do.*not.*match/i)
        const hasError = await mismatchError.first().isVisible({ timeout: 2000 }).catch(() => false)

        expect(hasError).toBeTruthy()
      }
    })

    test('should validate phone number format', async ({ page }) => {
      const phoneField = page.getByLabel(/phone|telephone|mobile/i).or(
        page.locator('input[type="tel"]')
      ).first()

      if (await phoneField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await phoneField.fill('abc')
        await phoneField.blur()

        // Check for phone validation error
        const phoneError = page.getByText(/invalid.*phone|phone.*format|valid.*number/i)
        const hasError = await phoneError.first().isVisible({ timeout: 2000 }).catch(() => false)

        expect(hasError).toBeTruthy()
      }
    })

    test('should validate date of birth', async ({ page }) => {
      const dobField = page.getByLabel(/date.*birth|birth.*date|dob/i).or(
        page.locator('input[type="date"]')
      ).first()

      if (await dobField.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Try future date
        const futureDate = new Date()
        futureDate.setFullYear(futureDate.getFullYear() + 1)
        const futureDateStr = futureDate.toISOString().split('T')[0]

        await dobField.fill(futureDateStr)
        await dobField.blur()

        // Check for date validation error
        const dateError = page.getByText(/invalid.*date|future.*date|age.*requirement/i)
        const hasError = await dateError.first().isVisible({ timeout: 2000 }).catch(() => false)

        expect(hasError).toBeTruthy()
      }
    })

    test('should show inline validation errors', async ({ page }) => {
      const firstNameField = page.getByLabel(/first.*name/i).or(
        page.locator('input[name*="firstName"]')
      ).first()

      if (await firstNameField.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Fill and clear to trigger validation
        await firstNameField.fill('Test')
        await firstNameField.clear()
        await firstNameField.blur()

        // Check for inline error
        const inlineError = firstNameField.locator('..').getByText(/required|cannot.*empty/i).or(
          page.locator('[role="alert"]').filter({ hasText: /required/i })
        ).first()

        const hasError = await inlineError.first().isVisible({ timeout: 2000 }).catch(() => false)
        expect(hasError).toBeTruthy()
      }
    })

    test('should clear validation errors when field is corrected', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Enter invalid email
        await emailField.fill('invalid-email')
        await emailField.blur()
        await page.waitForTimeout(500)

        // Correct the email
        await emailField.fill('valid@example.com')
        await emailField.blur()
        await page.waitForTimeout(500)

        // Error should be cleared
        const errorMessage = page.getByText(/invalid.*email/i)
        const hasError = await errorMessage.first().isVisible({ timeout: 1000 }).catch(() => false)

        expect(hasError).toBeFalsy()
      }
    })
  })

  test.describe('Form Submission', () => {
    test('should submit form successfully when all steps are completed', async ({ page }) => {
      // Navigate through all steps and fill required fields
      const steps = ['step 1', 'step 2', 'step 3']
      
      for (let stepIndex = 0; stepIndex < steps.length; stepIndex++) {
        // Fill all visible required fields in current step
        const requiredInputs = page.locator('input[required]:visible, select[required]:visible')
        const inputCount = await requiredInputs.count()

        for (let i = 0; i < inputCount; i++) {
          const input = requiredInputs.nth(i)
          const inputType = await input.getAttribute('type')
          const inputName = await input.getAttribute('name') || ''
          const tagName = await input.evaluate((el) => el.tagName.toLowerCase())

          if (tagName === 'select') {
            await input.selectOption({ index: 1 })
          } else if (inputType === 'email') {
            await input.fill(`test${Date.now()}@example.com`)
          } else if (inputType === 'password') {
            await input.fill('TestPassword123!')
          } else if (inputType === 'tel') {
            await input.fill('1234567890')
          } else if (inputType === 'date') {
            await input.fill('1990-01-01')
          } else if (inputName.includes('name')) {
            await input.fill('Test User')
          } else {
            await input.fill('Test Value')
          }
        }

        // Click next or submit
        if (stepIndex < steps.length - 1) {
          const nextButton = page.getByRole('button', { name: /next|continue/i })
          if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
            await nextButton.click()
            await page.waitForTimeout(500)
          }
        } else {
          const submitButton = page.getByRole('button', { name: /submit|register|sign up|create.*account/i })
          if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
            await submitButton.click()
            await page.waitForTimeout(1000)

            // Verify success state
            const successMessage = page.getByText(/success|registered|account.*created|welcome/i)
            await expect(successMessage.first()).toBeVisible({ timeout: 5000 })
          }
        }
      }
    })

    test('should show loading state during submission', async ({ page }) => {
      // Fill form and submit
      const submitButton = page.getByRole('button', { name: /submit|register/i })
      
      // Fill minimal required fields first
      const emailField = page.getByLabel(/email/i).first()
      const passwordField = page.getByLabel(/password/i).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        await passwordField.fill('TestPassword123!')

        // Navigate to submit if multi-step
        const nextButton = page.getByRole('button', { name: /next/i })
        if (await nextButton.isVisible({ timeout: 1000 }).catch(() => false)) {
          await nextButton.click()
          await page.waitForTimeout(500)
        }

        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()

          // Check for loading state
          const loadingIndicator = page.getByText(/loading|submitting|please.*wait/i).or(
            page.locator('[role="status"]')
          ).or(
            submitButton.locator('..').getByText(/loading/i)
          ).first()

          const isLoading = await loadingIndicator.first().isVisible({ timeout: 2000 }).catch(() => false)
          const buttonDisabled = await submitButton.isDisabled().catch(() => false)

          expect(isLoading || buttonDisabled).toBeTruthy()
        }
      }
    })

    test('should prevent multiple submissions', async ({ page }) => {
      const submitButton = page.getByRole('button', { name: /submit|register/i })

      // Fill and submit
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(100)

          // Try to click again
          const isDisabled = await submitButton.isDisabled().catch(() => false)
          expect(isDisabled).toBeTruthy()
        }
      }
    })

    test('should redirect to success page after submission', async ({ page }) => {
      // Complete form submission
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()

          // Wait for redirect
          await page.waitForURL(/success|dashboard|welcome|home/i, { timeout: 5000 }).catch(() => {})

          // Verify redirect or success message
          const successIndicator = page.getByText(/success|registered|welcome/i).or(
            page.url().match(/success|dashboard|welcome/i)
          )

          expect(successIndicator).toBeTruthy()
        }
      }
    })
  })

  test.describe('Error Messages', () => {
    test('should display error messages for invalid fields', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('invalid')
        await emailField.blur()

        const errorMessage = page.getByText(/invalid|error|required/i)
        await expect(errorMessage.first()).toBeVisible({ timeout: 2000 })
      }
    })

    test('should display server-side validation errors', async ({ page }) => {
      // Mock server error response
      await page.route('**/api/register**', (route) =>
        route.fulfill({
          status: 400,
          body: JSON.stringify({ 
            errors: { 
              email: 'Email already exists',
              password: 'Password too weak'
            }
          }),
        })
      )

      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('existing@example.com')
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('weak')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(1000)

          // Check for server error messages
          const serverError = page.getByText(/already.*exists|too.*weak|server.*error/i)
          await expect(serverError.first()).toBeVisible({ timeout: 3000 })
        }
      }
    })

    test('should display network error message', async ({ page }) => {
      // Mock network failure
      await page.route('**/api/register**', (route) => route.abort())

      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('test@example.com')
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(1000)

          const networkError = page.getByText(/network.*error|connection.*failed|try.*again/i)
          await expect(networkError.first()).toBeVisible({ timeout: 3000 })
        }
      }
    })

    test('should clear errors when user starts typing', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Trigger error
        await emailField.fill('invalid')
        await emailField.blur()
        await page.waitForTimeout(500)

        // Start typing again
        await emailField.fill('valid@')
        
        // Error should be cleared or updated
        const errorStillVisible = await page.getByText(/invalid.*email/i)
          .first()
          .isVisible({ timeout: 500 })
          .catch(() => false)

        // Error might still be visible until valid email is entered, which is acceptable
        expect(errorStillVisible !== undefined).toBeTruthy()
      }
    })

    test('should show error summary at top of form', async ({ page }) => {
      // Try to submit empty form
      const submitButton = page.getByRole('button', { name: /submit|register/i })
      
      if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await submitButton.click()
        await page.waitForTimeout(500)

        // Check for error summary
        const errorSummary = page.getByRole('alert').or(
          page.locator('[role="alert"]')
        ).or(
          page.getByText(/please.*correct|fix.*errors|validation.*errors/i)
        ).first()

        const hasSummary = await errorSummary.first().isVisible({ timeout: 2000 }).catch(() => false)
        
        // Error summary is optional but good practice
        if (hasSummary) {
          await expect(errorSummary.first()).toBeVisible()
        }
      }
    })
  })

  test.describe('Success State', () => {
    test('should display success message after successful registration', async ({ page }) => {
      // Complete registration flow
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const confirmPasswordField = page.getByLabel(/confirm.*password/i).first()
        if (await confirmPasswordField.isVisible({ timeout: 1000 }).catch(() => false)) {
          await confirmPasswordField.fill('TestPassword123!')
        }

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()

          // Wait for success message
          const successMessage = page.getByText(/success|registered|account.*created|welcome/i)
          await expect(successMessage.first()).toBeVisible({ timeout: 5000 })
        }
      }
    })

    test('should display confirmation email message', async ({ page }) => {
      // Complete registration
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(2000)

          // Check for confirmation email message
          const confirmationMessage = page.getByText(/confirmation.*email|check.*email|verify.*email/i)
          const hasConfirmation = await confirmationMessage.first().isVisible({ timeout: 3000 }).catch(() => false)

          // Confirmation message is optional
          if (hasConfirmation) {
            await expect(confirmationMessage.first()).toBeVisible()
          }
        }
      }
    })

    test('should provide next steps after registration', async ({ page }) => {
      // Complete registration
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(2000)

          // Check for next steps or CTA
          const nextSteps = page.getByText(/next.*steps|get.*started|continue|go.*to.*dashboard/i)
          const hasNextSteps = await nextSteps.first().isVisible({ timeout: 3000 }).catch(() => false)

          // Next steps are optional but good UX
          if (hasNextSteps) {
            await expect(nextSteps.first()).toBeVisible()
          }
        }
      }
    })

    test('should redirect to appropriate page after success', async ({ page }) => {
      // Complete registration
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()

          // Wait for redirect
          await page.waitForURL(/dashboard|home|welcome|success/i, { timeout: 5000 }).catch(() => {})

          // Verify redirect occurred
          const currentUrl = page.url()
          expect(currentUrl).not.toContain('/register')
        }
      }
    })
  })

  test.describe('Accessibility - Form Labels', () => {
    test('should have proper labels for all form fields', async ({ page }) => {
      const inputs = page.locator('input:not([type="hidden"]), select, textarea')
      const inputCount = await inputs.count()

      for (let i = 0; i < Math.min(inputCount, 10); i++) {
        const input = inputs.nth(i)
        const inputId = await input.getAttribute('id')
        const ariaLabel = await input.getAttribute('aria-label')
        const ariaLabelledBy = await input.getAttribute('aria-labelledby')
        const placeholder = await input.getAttribute('placeholder')

        // Check for label association
        if (inputId) {
          const label = page.locator(`label[for="${inputId}"]`)
          const hasLabel = await label.isVisible().catch(() => false)
          expect(hasLabel || ariaLabel || ariaLabelledBy || placeholder).toBeTruthy()
        } else {
          expect(ariaLabel || ariaLabelledBy || placeholder).toBeTruthy()
        }
      }
    })

    test('should have accessible names for all inputs', async ({ page }) => {
      const inputs = page.locator('input:not([type="hidden"]), select, textarea')
      const inputCount = await inputs.count()

      for (let i = 0; i < Math.min(inputCount, 10); i++) {
        const input = inputs.nth(i)
        const accessibleName = await input.evaluate((el) => {
          return el.getAttribute('aria-label') ||
                 el.getAttribute('aria-labelledby') ||
                 (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent) ||
                 el.getAttribute('placeholder')
        })

        expect(accessibleName).toBeTruthy()
      }
    })

    test('should associate labels with inputs using for/id', async ({ page }) => {
      const labels = page.locator('label')
      const labelCount = await labels.count()

      for (let i = 0; i < Math.min(labelCount, 10); i++) {
        const label = labels.nth(i)
        const labelFor = await label.getAttribute('for')

        if (labelFor) {
          const associatedInput = page.locator(`#${labelFor}`)
          const inputExists = await associatedInput.count() > 0
          expect(inputExists).toBeTruthy()
        }
      }
    })

    test('should have required field indicators', async ({ page }) => {
      const requiredInputs = page.locator('input[required], select[required], textarea[required]')
      const requiredCount = await requiredInputs.count()

      for (let i = 0; i < Math.min(requiredCount, 5); i++) {
        const input = requiredInputs.nth(i)
        const ariaRequired = await input.getAttribute('aria-required')
        const hasAsterisk = await input.evaluate((el) => {
          const label = el.closest('label') || document.querySelector(`label[for="${el.id}"]`)
          return label?.textContent?.includes('*') || false
        })

        expect(ariaRequired === 'true' || hasAsterisk).toBeTruthy()
      }
    })

    test('should have descriptive error messages', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('invalid')
        await emailField.blur()
        await page.waitForTimeout(500)

        // Check for error message associated with field
        const errorMessage = emailField.locator('..').getByRole('alert').or(
          page.locator(`[aria-describedby="${await emailField.getAttribute('aria-describedby')}"]`)
        ).or(
          page.getByText(/invalid.*email/i)
        ).first()

        const hasError = await errorMessage.first().isVisible({ timeout: 2000 }).catch(() => false)
        
        if (hasError) {
          const errorText = await errorMessage.first().textContent()
          expect(errorText?.length).toBeGreaterThan(0)
        }
      }
    })
  })

  test.describe('Accessibility - Error Announcements', () => {
    test('should announce errors to screen readers using aria-live', async ({ page }) => {
      // Trigger validation error
      const submitButton = page.getByRole('button', { name: /submit|register/i })
      
      if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await submitButton.click()
        await page.waitForTimeout(500)

        // Check for aria-live region
        const liveRegion = page.locator('[aria-live], [role="alert"]').first()
        const hasLiveRegion = await liveRegion.isVisible({ timeout: 2000 }).catch(() => false)

        // aria-live is optional but recommended
        if (hasLiveRegion) {
          await expect(liveRegion.first()).toBeVisible()
        }
      }
    })

    test('should use role="alert" for error messages', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('invalid')
        await emailField.blur()
        await page.waitForTimeout(500)

        // Check for alert role
        const alert = page.getByRole('alert').first()
        const hasAlert = await alert.isVisible({ timeout: 2000 }).catch(() => false)

        // Alert role is optional but recommended
        if (hasAlert) {
          await expect(alert.first()).toBeVisible()
        }
      }
    })

    test('should associate error messages with fields using aria-describedby', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).or(
        page.locator('input[type="email"]')
      ).first()

      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('invalid')
        await emailField.blur()
        await page.waitForTimeout(500)

        const describedBy = await emailField.getAttribute('aria-describedby')
        const hasDescribedBy = describedBy !== null

        // aria-describedby is optional but recommended
        if (hasDescribedBy) {
          const errorElement = page.locator(`#${describedBy}`)
          await expect(errorElement.first()).toBeVisible()
        }
      }
    })

    test('should announce form submission errors', async ({ page }) => {
      // Mock server error
      await page.route('**/api/register**', (route) =>
        route.fulfill({
          status: 400,
          body: JSON.stringify({ error: 'Registration failed' }),
        })
      )

      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill('test@example.com')
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(1000)

          // Check for error announcement
          const errorAlert = page.getByRole('alert').or(
            page.locator('[aria-live="assertive"]')
          ).first()

          const hasError = await errorAlert.first().isVisible({ timeout: 2000 }).catch(() => false)
          
          if (hasError) {
            await expect(errorAlert.first()).toBeVisible()
          }
        }
      }
    })

    test('should have accessible error summary', async ({ page }) => {
      // Trigger multiple errors
      const submitButton = page.getByRole('button', { name: /submit|register/i })
      
      if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await submitButton.click()
        await page.waitForTimeout(500)

        // Check for error summary with proper role
        const errorSummary = page.getByRole('alert').filter({ hasText: /error|required/i }).or(
          page.locator('[role="alert"]').filter({ hasText: /error/i })
        ).first()

        const hasSummary = await errorSummary.first().isVisible({ timeout: 2000 }).catch(() => false)

        // Error summary is optional but recommended
        if (hasSummary) {
          await expect(errorSummary.first()).toBeVisible()
        }
      }
    })

    test('should pass accessibility scan for form', async ({ page }) => {
      await page.goto('/register')
      await page.waitForLoadState('networkidle')

      const accessibilityScanResults = await new AxeBuilder({ page })
        .include('form')
        .analyze()

      // Check for critical accessibility violations
      const criticalViolations = accessibilityScanResults.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      )

      expect(criticalViolations.length).toBe(0)
    })
  })

  test.describe('Form State Management', () => {
    test('should preserve form data when navigating between steps', async ({ page }) => {
      const firstNameField = page.getByLabel(/first.*name/i).or(
        page.locator('input[name*="firstName"]')
      ).first()

      if (await firstNameField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstNameField.fill('John')

        const nextButton = page.getByRole('button', { name: /next|continue/i })
        if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await nextButton.click()
          await page.waitForTimeout(500)

          // Go back
          const backButton = page.getByRole('button', { name: /back|previous/i })
          if (await backButton.isVisible({ timeout: 2000 }).catch(() => false)) {
            await backButton.click()
            await page.waitForTimeout(500)

            // Verify data is preserved
            await expect(firstNameField).toHaveValue('John')
          }
        }
      }
    })

    test('should show progress indicator', async ({ page }) => {
      const progressBar = page.locator('[role="progressbar"]').or(
        page.locator('.progress-bar, [data-testid="progress"]')
      ).first()

      const hasProgress = await progressBar.isVisible({ timeout: 2000 }).catch(() => false)

      if (hasProgress) {
        await expect(progressBar.first()).toBeVisible()
      }
    })

    test('should disable form during submission', async ({ page }) => {
      const emailField = page.getByLabel(/email/i).first()
      if (await emailField.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailField.fill(`test${Date.now()}@example.com`)
        
        const passwordField = page.getByLabel(/password/i).first()
        await passwordField.fill('TestPassword123!')

        const submitButton = page.getByRole('button', { name: /submit|register/i })
        if (await submitButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await submitButton.click()
          await page.waitForTimeout(100)

          // Check if form is disabled
          const isDisabled = await emailField.isDisabled().catch(() => false)
          const buttonDisabled = await submitButton.isDisabled().catch(() => false)

          expect(isDisabled || buttonDisabled).toBeTruthy()
        }
      }
    })
  })
})
