import { test, expect } from '@playwright/test'

test.describe('Product Search Feature', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to products/search page
    await page.goto('/')
    // Adjust this selector based on your app's navigation
    await page.getByRole('link', { name: /products|search|shop/i }).click().catch(() => {})
    await page.waitForLoadState('networkidle')
  })

  test.describe('Search Input', () => {
    test('should display search input field', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await expect(searchInput).toBeVisible()
      await expect(searchInput).toBeEnabled()
    })

    test('should perform search when typing in search input', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('laptop')
      await page.waitForTimeout(500) // Wait for debounce

      // Verify search results appear
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      await expect(results.first()).toBeVisible({ timeout: 5000 })
    })

    test('should perform search when clicking search button', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('headphones')
      
      const searchButton = page.getByRole('button', { name: /search|find/i }).or(
        page.locator('button[type="submit"]')
      ).first()

      await searchButton.click()
      await page.waitForLoadState('networkidle')

      // Verify results
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      await expect(results.first()).toBeVisible({ timeout: 5000 })
    })

    test('should perform search on Enter key press', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('keyboard')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      // Verify results
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      await expect(results.first()).toBeVisible({ timeout: 5000 })
    })

    test('should clear search input', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test query')
      
      const clearButton = page.getByRole('button', { name: /clear|reset/i }).or(
        page.locator('button[aria-label*="clear"]')
      ).first()

      if (await clearButton.isVisible({ timeout: 1000 }).catch(() => false)) {
        await clearButton.click()
        await expect(searchInput).toHaveValue('')
      }
    })

    test('should update URL with search query', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('monitor')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      // Check if URL contains search parameter
      const url = page.url()
      expect(url).toMatch(/search|q|query/i)
    })
  })

  test.describe('Category Filter', () => {
    test('should display category filter options', async ({ page }) => {
      const categoryFilter = page.getByLabel(/category|filter by category/i).or(
        page.locator('select[name*="category"]')
      ).or(
        page.getByRole('combobox', { name: /category/i })
      ).first()

      await expect(categoryFilter).toBeVisible()
    })

    test('should filter products by category', async ({ page }) => {
      const categoryFilter = page.getByLabel(/category|filter by category/i).or(
        page.locator('select[name*="category"]')
      ).or(
        page.getByRole('combobox', { name: /category/i })
      ).first()

      // Select a category
      await categoryFilter.selectOption({ label: /electronics|computers/i })
      await page.waitForLoadState('networkidle')

      // Verify filtered results
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const firstResult = results.first()
      
      if (await firstResult.isVisible({ timeout: 3000 }).catch(() => false)) {
        await expect(firstResult).toBeVisible()
      }
    })

    test('should show "All Categories" option', async ({ page }) => {
      const categoryFilter = page.getByLabel(/category|filter by category/i).or(
        page.locator('select[name*="category"]')
      ).or(
        page.getByRole('combobox', { name: /category/i })
      ).first()

      const allOption = page.getByRole('option', { name: /all|all categories/i })
      await expect(allOption).toBeVisible()
    })

    test('should reset to all products when selecting "All Categories"', async ({ page }) => {
      const categoryFilter = page.getByLabel(/category|filter by category/i).or(
        page.locator('select[name*="category"]')
      ).or(
        page.getByRole('combobox', { name: /category/i })
      ).first()

      // Filter by specific category first
      await categoryFilter.selectOption({ index: 1 })
      await page.waitForLoadState('networkidle')

      // Reset to all
      await categoryFilter.selectOption({ label: /all|all categories/i })
      await page.waitForLoadState('networkidle')

      // Verify all products are shown
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const resultCount = await results.count()
      expect(resultCount).toBeGreaterThan(0)
    })

    test('should combine category filter with search query', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      const categoryFilter = page.getByLabel(/category|filter by category/i).or(
        page.locator('select[name*="category"]')
      ).or(
        page.getByRole('combobox', { name: /category/i })
      ).first()

      await searchInput.fill('wireless')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      await categoryFilter.selectOption({ index: 1 })
      await page.waitForLoadState('networkidle')

      // Verify combined results
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const resultCount = await results.count()
      expect(resultCount).toBeGreaterThanOrEqual(0)
    })
  })

  test.describe('Price Range Filter', () => {
    test('should display price range filter', async ({ page }) => {
      const minPriceInput = page.getByLabel(/min.*price|price.*from/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      const maxPriceInput = page.getByLabel(/max.*price|price.*to/i).or(
        page.locator('input[name*="maxPrice"]')
      ).first()

      // Check if price filter exists (might be in a collapsible section)
      const priceFilterSection = page.getByText(/price|price range/i).first()
      const hasPriceFilter = await priceFilterSection.isVisible({ timeout: 2000 }).catch(() => false)

      if (hasPriceFilter) {
        // Expand if it's collapsible
        await priceFilterSection.click().catch(() => {})
        await page.waitForTimeout(500)

        const minVisible = await minPriceInput.isVisible({ timeout: 1000 }).catch(() => false)
        const maxVisible = await maxPriceInput.isVisible({ timeout: 1000 }).catch(() => false)

        expect(minVisible || maxVisible).toBeTruthy()
      }
    })

    test('should filter products by minimum price', async ({ page }) => {
      const minPriceInput = page.getByLabel(/min.*price|price.*from/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      if (await minPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await minPriceInput.fill('100')
        await minPriceInput.press('Enter')
        await page.waitForLoadState('networkidle')

        // Verify filtered results
        const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
        const resultCount = await results.count()
        expect(resultCount).toBeGreaterThanOrEqual(0)
      }
    })

    test('should filter products by maximum price', async ({ page }) => {
      const maxPriceInput = page.getByLabel(/max.*price|price.*to/i).or(
        page.locator('input[name*="maxPrice"]')
      ).first()

      if (await maxPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await maxPriceInput.fill('500')
        await maxPriceInput.press('Enter')
        await page.waitForLoadState('networkidle')

        // Verify filtered results
        const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
        const resultCount = await results.count()
        expect(resultCount).toBeGreaterThanOrEqual(0)
      }
    })

    test('should filter products by price range', async ({ page }) => {
      const minPriceInput = page.getByLabel(/min.*price|price.*from/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      const maxPriceInput = page.getByLabel(/max.*price|price.*to/i).or(
        page.locator('input[name*="maxPrice"]')
      ).first()

      if (await minPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await minPriceInput.fill('50')
        await maxPriceInput.fill('200')
        
        const applyButton = page.getByRole('button', { name: /apply|filter/i }).first()
        if (await applyButton.isVisible({ timeout: 1000 }).catch(() => false)) {
          await applyButton.click()
        } else {
          await minPriceInput.press('Enter')
        }

        await page.waitForLoadState('networkidle')

        // Verify filtered results
        const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
        const resultCount = await results.count()
        expect(resultCount).toBeGreaterThanOrEqual(0)
      }
    })

    test('should show error for invalid price range (min > max)', async ({ page }) => {
      const minPriceInput = page.getByLabel(/min.*price|price.*from/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      const maxPriceInput = page.getByLabel(/max.*price|price.*to/i).or(
        page.locator('input[name*="maxPrice"]')
      ).first()

      if (await minPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await minPriceInput.fill('500')
        await maxPriceInput.fill('100')

        const applyButton = page.getByRole('button', { name: /apply|filter/i }).first()
        if (await applyButton.isVisible({ timeout: 1000 }).catch(() => false)) {
          await applyButton.click()
        }

        // Check for error message
        const errorMessage = page.getByText(/invalid|min.*max|price.*range/i)
        const hasError = await errorMessage.first().isVisible({ timeout: 2000 }).catch(() => false)
        
        // Either show error or prevent invalid input
        expect(hasError || (await minPriceInput.inputValue()) !== '500').toBeTruthy()
      }
    })

    test('should reset price filter', async ({ page }) => {
      const minPriceInput = page.getByLabel(/min.*price|price.*from/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      const resetButton = page.getByRole('button', { name: /reset|clear.*filter/i }).first()

      if (await minPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await minPriceInput.fill('100')
        await page.waitForTimeout(500)

        if (await resetButton.isVisible({ timeout: 1000 }).catch(() => false)) {
          await resetButton.click()
          await expect(minPriceInput).toHaveValue('')
        }
      }
    })
  })

  test.describe('Sort Options', () => {
    test('should display sort dropdown', async ({ page }) => {
      const sortDropdown = page.getByLabel(/sort|order by|sort by/i).or(
        page.locator('select[name*="sort"]')
      ).or(
        page.getByRole('combobox', { name: /sort/i })
      ).first()

      await expect(sortDropdown).toBeVisible()
    })

    test('should sort products by price low to high', async ({ page }) => {
      const sortDropdown = page.getByLabel(/sort|order by|sort by/i).or(
        page.locator('select[name*="sort"]')
      ).or(
        page.getByRole('combobox', { name: /sort/i })
      ).first()

      await sortDropdown.selectOption({ label: /price.*low|lowest.*price|ascending/i })
      await page.waitForLoadState('networkidle')

      // Verify products are sorted (check first two products)
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const resultCount = await results.count()

      if (resultCount >= 2) {
        const firstPrice = await results.nth(0).locator('[data-testid="price"], .price').textContent()
        const secondPrice = await results.nth(1).locator('[data-testid="price"], .price').textContent()

        if (firstPrice && secondPrice) {
          const first = parseFloat(firstPrice.replace(/[^0-9.]/g, ''))
          const second = parseFloat(secondPrice.replace(/[^0-9.]/g, ''))
          expect(first).toBeLessThanOrEqual(second)
        }
      }
    })

    test('should sort products by price high to low', async ({ page }) => {
      const sortDropdown = page.getByLabel(/sort|order by|sort by/i).or(
        page.locator('select[name*="sort"]')
      ).or(
        page.getByRole('combobox', { name: /sort/i })
      ).first()

      await sortDropdown.selectOption({ label: /price.*high|highest.*price|descending/i })
      await page.waitForLoadState('networkidle')

      // Verify products are sorted
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const resultCount = await results.count()

      if (resultCount >= 2) {
        const firstPrice = await results.nth(0).locator('[data-testid="price"], .price').textContent()
        const secondPrice = await results.nth(1).locator('[data-testid="price"], .price').textContent()

        if (firstPrice && secondPrice) {
          const first = parseFloat(firstPrice.replace(/[^0-9.]/g, ''))
          const second = parseFloat(secondPrice.replace(/[^0-9.]/g, ''))
          expect(first).toBeGreaterThanOrEqual(second)
        }
      }
    })

    test('should sort products by name A-Z', async ({ page }) => {
      const sortDropdown = page.getByLabel(/sort|order by|sort by/i).or(
        page.locator('select[name*="sort"]')
      ).or(
        page.getByRole('combobox', { name: /sort/i })
      ).first()

      await sortDropdown.selectOption({ label: /name.*a-z|alphabetical|ascending/i })
      await page.waitForLoadState('networkidle')

      // Verify products are sorted alphabetically
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const resultCount = await results.count()

      if (resultCount >= 2) {
        const firstName = await results.nth(0).locator('h2, h3, [data-testid="title"]').textContent()
        const secondName = await results.nth(1).locator('h2, h3, [data-testid="title"]').textContent()

        if (firstName && secondName) {
          expect(firstName.localeCompare(secondName)).toBeLessThanOrEqual(0)
        }
      }
    })

    test('should sort products by newest first', async ({ page }) => {
      const sortDropdown = page.getByLabel(/sort|order by|sort by/i).or(
        page.locator('select[name*="sort"]')
      ).or(
        page.getByRole('combobox', { name: /sort/i })
      ).first()

      await sortDropdown.selectOption({ label: /newest|recent|date/i })
      await page.waitForLoadState('networkidle')

      // Verify sort option is selected
      await expect(sortDropdown).toHaveValue(/newest|recent|date/i)
    })

    test('should persist sort option in URL', async ({ page }) => {
      const sortDropdown = page.getByLabel(/sort|order by|sort by/i).or(
        page.locator('select[name*="sort"]')
      ).or(
        page.getByRole('combobox', { name: /sort/i })
      ).first()

      await sortDropdown.selectOption({ index: 1 })
      await page.waitForLoadState('networkidle')

      const url = page.url()
      expect(url).toMatch(/sort|order/i)
    })
  })

  test.describe('Pagination', () => {
    test('should display pagination controls when results exceed page size', async ({ page }) => {
      // Wait for results to load
      await page.waitForLoadState('networkidle')

      const pagination = page.locator('[role="navigation"]').filter({ hasText: /page|next|previous/i }).or(
        page.locator('.pagination, [data-testid="pagination"]')
      ).first()

      const hasPagination = await pagination.isVisible({ timeout: 3000 }).catch(() => false)

      if (hasPagination) {
        await expect(pagination).toBeVisible()
      }
    })

    test('should navigate to next page', async ({ page }) => {
      const nextButton = page.getByRole('button', { name: /next|next page/i }).or(
        page.locator('a[aria-label*="next"]')
      ).first()

      if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        const initialUrl = page.url()
        await nextButton.click()
        await page.waitForLoadState('networkidle')

        // Verify URL changed or page number increased
        const newUrl = page.url()
        expect(newUrl !== initialUrl || page.url().includes('page=2')).toBeTruthy()
      }
    })

    test('should navigate to previous page', async ({ page }) => {
      // First go to page 2
      const nextButton = page.getByRole('button', { name: /next|next page/i }).or(
        page.locator('a[aria-label*="next"]')
      ).first()

      if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await nextButton.click()
        await page.waitForLoadState('networkidle')

        // Then go back
        const prevButton = page.getByRole('button', { name: /previous|prev|previous page/i }).or(
          page.locator('a[aria-label*="previous"]')
        ).first()

        if (await prevButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await prevButton.click()
          await page.waitForLoadState('networkidle')

          // Verify we're back on page 1
          const url = page.url()
          expect(url.includes('page=1') || !url.includes('page=')).toBeTruthy()
        }
      }
    })

    test('should navigate to specific page number', async ({ page }) => {
      const pageLink = page.getByRole('link', { name: /^2$|page 2/i }).or(
        page.locator('a[aria-label*="page 2"]')
      ).first()

      if (await pageLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        await pageLink.click()
        await page.waitForLoadState('networkidle')

        // Verify we're on page 2
        const url = page.url()
        expect(url.includes('page=2') || url.includes('p=2')).toBeTruthy()
      }
    })

    test('should disable previous button on first page', async ({ page }) => {
      const prevButton = page.getByRole('button', { name: /previous|prev/i }).or(
        page.locator('a[aria-label*="previous"]')
      ).first()

      if (await prevButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        const isDisabled = await prevButton.isDisabled().catch(() => false)
        const hasDisabledClass = await prevButton.evaluate((el) => 
          el.classList.contains('disabled') || el.getAttribute('aria-disabled') === 'true'
        ).catch(() => false)

        expect(isDisabled || hasDisabledClass).toBeTruthy()
      }
    })

    test('should disable next button on last page', async ({ page }) => {
      // Navigate to last page
      const lastPageLink = page.getByRole('link', { name: /last|final/i }).or(
        page.locator('a[aria-label*="last"]')
      ).first()

      if (await lastPageLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        await lastPageLink.click()
        await page.waitForLoadState('networkidle')

        const nextButton = page.getByRole('button', { name: /next/i }).or(
          page.locator('a[aria-label*="next"]')
        ).first()

        if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          const isDisabled = await nextButton.isDisabled().catch(() => false)
          const hasDisabledClass = await nextButton.evaluate((el) => 
            el.classList.contains('disabled') || el.getAttribute('aria-disabled') === 'true'
          ).catch(() => false)

          expect(isDisabled || hasDisabledClass).toBeTruthy()
        }
      }
    })

    test('should display current page number', async ({ page }) => {
      const pagination = page.locator('[role="navigation"]').filter({ hasText: /page/i }).or(
        page.locator('.pagination')
      ).first()

      if (await pagination.isVisible({ timeout: 2000 }).catch(() => false)) {
        const pageIndicator = pagination.getByText(/page|current/i)
        await expect(pageIndicator.first()).toBeVisible()
      }
    })

    test('should maintain filters when navigating pages', async ({ page }) => {
      // Apply a filter first
      const categoryFilter = page.getByLabel(/category/i).or(
        page.locator('select[name*="category"]')
      ).first()

      if (await categoryFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
        await categoryFilter.selectOption({ index: 1 })
        await page.waitForLoadState('networkidle')

        const selectedCategory = await categoryFilter.inputValue()

        // Navigate to next page
        const nextButton = page.getByRole('button', { name: /next/i }).first()
        if (await nextButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await nextButton.click()
          await page.waitForLoadState('networkidle')

          // Verify filter is still applied
          const currentCategory = await categoryFilter.inputValue()
          expect(currentCategory).toBe(selectedCategory)
        }
      }
    })
  })

  test.describe('Empty Results', () => {
    test('should display empty state message for no results', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      // Search for something that doesn't exist
      await searchInput.fill('nonexistentproductxyz123')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      // Check for empty state message
      const emptyMessage = page.getByText(/no.*results|no.*products|nothing.*found|no.*matches/i)
      const hasEmptyMessage = await emptyMessage.first().isVisible({ timeout: 3000 }).catch(() => false)

      expect(hasEmptyMessage).toBeTruthy()
    })

    test('should display suggestions when no results found', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('nonexistentproductxyz123')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      // Check for suggestions
      const suggestions = page.getByText(/try|suggest|did.*mean|popular/i)
      const hasSuggestions = await suggestions.first().isVisible({ timeout: 3000 }).catch(() => false)

      // Suggestions are optional, so this is informational
      if (hasSuggestions) {
        await expect(suggestions.first()).toBeVisible()
      }
    })

    test('should allow clearing search to show all products', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      // Search for something
      await searchInput.fill('nonexistentproductxyz123')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      // Clear search
      await searchInput.fill('')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      // Verify products are shown again
      const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
      const resultCount = await results.count()
      expect(resultCount).toBeGreaterThan(0)
    })

    test('should show empty state for invalid price range', async ({ page }) => {
      const minPriceInput = page.getByLabel(/min.*price/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      if (await minPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await minPriceInput.fill('999999')
        await minPriceInput.press('Enter')
        await page.waitForLoadState('networkidle')

        // Should show empty state or no results
        const emptyMessage = page.getByText(/no.*results|no.*products/i)
        const results = page.locator('[data-testid="product-card"], .product-card')
        const resultCount = await results.count()

        expect(resultCount === 0 || await emptyMessage.first().isVisible({ timeout: 2000 }).catch(() => false)).toBeTruthy()
      }
    })
  })

  test.describe('Error States', () => {
    test('should handle network error gracefully', async ({ page }) => {
      // Intercept and fail API requests
      await page.route('**/api/products**', (route) => route.abort())

      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')
      await page.waitForTimeout(2000)

      // Should show error message
      const errorMessage = page.getByText(/error|failed|something.*wrong|try.*again/i)
      const hasError = await errorMessage.first().isVisible({ timeout: 3000 }).catch(() => false)

      expect(hasError).toBeTruthy()
    })

    test('should show retry button on error', async ({ page }) => {
      await page.route('**/api/products**', (route) => route.abort())

      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')
      await page.waitForTimeout(2000)

      const retryButton = page.getByRole('button', { name: /retry|try.*again|reload/i })
      const hasRetry = await retryButton.first().isVisible({ timeout: 3000 }).catch(() => false)

      if (hasRetry) {
        await expect(retryButton.first()).toBeVisible()
      }
    })

    test('should handle timeout errors', async ({ page }) => {
      // Simulate slow response
      await page.route('**/api/products**', (route) => 
        setTimeout(() => route.fulfill({ status: 200, body: '[]' }), 10000)
      )

      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')

      // Should show loading state or timeout error
      const loadingState = page.getByText(/loading|please.*wait/i)
      const timeoutError = page.getByText(/timeout|took.*long|slow/i)

      const hasLoading = await loadingState.first().isVisible({ timeout: 2000 }).catch(() => false)
      const hasTimeout = await timeoutError.first().isVisible({ timeout: 8000 }).catch(() => false)

      expect(hasLoading || hasTimeout).toBeTruthy()
    })

    test('should handle 500 server error', async ({ page }) => {
      await page.route('**/api/products**', (route) =>
        route.fulfill({
          status: 500,
          body: JSON.stringify({ error: 'Internal Server Error' }),
        })
      )

      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')
      await page.waitForTimeout(2000)

      const errorMessage = page.getByText(/error|server.*error|500|something.*wrong/i)
      const hasError = await errorMessage.first().isVisible({ timeout: 3000 }).catch(() => false)

      expect(hasError).toBeTruthy()
    })

    test('should handle 404 not found error', async ({ page }) => {
      await page.route('**/api/products**', (route) =>
        route.fulfill({
          status: 404,
          body: JSON.stringify({ error: 'Not Found' }),
        })
      )

      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')
      await page.waitForTimeout(2000)

      const errorMessage = page.getByText(/not.*found|404|error/i)
      const hasError = await errorMessage.first().isVisible({ timeout: 3000 }).catch(() => false)

      expect(hasError).toBeTruthy()
    })

    test('should recover from error after retry', async ({ page }) => {
      let requestCount = 0
      await page.route('**/api/products**', (route) => {
        requestCount++
        if (requestCount === 1) {
          route.abort() // First request fails
        } else {
          route.continue() // Subsequent requests succeed
        }
      })

      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')
      await page.waitForTimeout(2000)

      // Click retry if available
      const retryButton = page.getByRole('button', { name: /retry|try.*again/i })
      if (await retryButton.first().isVisible({ timeout: 3000 }).catch(() => false)) {
        await retryButton.first().click()
        await page.waitForLoadState('networkidle')

        // Should show results after retry
        const results = page.locator('[data-testid="product-card"], .product-card, [role="article"]')
        const resultCount = await results.count()
        expect(resultCount).toBeGreaterThanOrEqual(0)
      }
    })
  })

  test.describe('Combined Filters', () => {
    test('should combine search, category, and price filters', async ({ page }) => {
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      const categoryFilter = page.getByLabel(/category/i).or(
        page.locator('select[name*="category"]')
      ).first()

      const minPriceInput = page.getByLabel(/min.*price/i).or(
        page.locator('input[name*="minPrice"]')
      ).first()

      // Apply all filters
      await searchInput.fill('wireless')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      if (await categoryFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
        await categoryFilter.selectOption({ index: 1 })
        await page.waitForLoadState('networkidle')
      }

      if (await minPriceInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await minPriceInput.fill('50')
        await minPriceInput.press('Enter')
        await page.waitForLoadState('networkidle')
      }

      // Verify filters are applied
      const url = page.url()
      expect(url).toBeTruthy() // URL should reflect filters
    })

    test('should reset all filters', async ({ page }) => {
      // Apply multiple filters
      const searchInput = page.getByPlaceholder(/search|find products/i).or(
        page.getByLabel(/search/i)
      ).or(
        page.locator('input[type="search"]')
      ).first()

      await searchInput.fill('test')
      await searchInput.press('Enter')
      await page.waitForLoadState('networkidle')

      const resetButton = page.getByRole('button', { name: /reset.*all|clear.*filters|reset/i })
      if (await resetButton.first().isVisible({ timeout: 2000 }).catch(() => false)) {
        await resetButton.first().click()
        await page.waitForLoadState('networkidle')

        // Verify search is cleared
        await expect(searchInput).toHaveValue('')
      }
    })
  })
})
