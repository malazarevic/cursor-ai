# E2E Tests for Task Management Application

This directory contains comprehensive end-to-end tests for the task management application using Playwright.

## Test Structure

```
e2e/
├── auth/
│   ├── registration.spec.ts    # User registration tests
│   ├── login.spec.ts            # User login tests
│   └── logout.spec.ts          # User logout tests
├── tasks/
│   └── task-management.spec.ts # Task CRUD operations
├── products/
│   └── product-search.spec.ts  # Product search and filtering tests
├── accessibility/
│   └── a11y.spec.ts            # Accessibility tests
├── responsive/
│   └── responsive.spec.ts      # Responsive design tests
├── error-handling/
│   └── error-scenarios.spec.ts # Error handling tests
├── fixtures/
│   ├── auth.setup.ts           # Authentication setup
│   └── test-data.ts            # Test data utilities
└── global-setup.ts             # Global test setup
```

## Running Tests

### Install Dependencies
```bash
npm install
```

### Run All Tests
```bash
npm run test:e2e
```

### Run Tests in UI Mode
```bash
npm run test:e2e:ui
```

### Run Tests in Headed Mode
```bash
npm run test:e2e:headed
```

### Debug Tests
```bash
npm run test:e2e:debug
```

### Run Specific Test File
```bash
npx playwright test e2e/auth/login.spec.ts
```

### Run Tests in Specific Browser
```bash
npx playwright test --project=chromium
```

## Test Coverage

### Authentication Tests
- ✅ User registration with valid data
- ✅ Registration validation errors
- ✅ User login with valid credentials
- ✅ Login error handling
- ✅ User logout functionality
- ✅ Session management

### Task Management Tests
- ✅ Create new tasks
- ✅ Edit existing tasks
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ Filter tasks by status
- ✅ Search tasks
- ✅ Task statistics display

### Product Search Tests
- ✅ Search input functionality
- ✅ Category filtering
- ✅ Price range filtering
- ✅ Sort options (price, name, date)
- ✅ Pagination navigation
- ✅ Empty results handling
- ✅ Error state handling
- ✅ Combined filters

### Multi-Step Registration Form Tests
- ✅ Step navigation (next/previous)
- ✅ Step progress indicator
- ✅ Field validation (required, email, password, phone, date)
- ✅ Inline validation errors
- ✅ Form submission
- ✅ Loading states
- ✅ Success state handling
- ✅ Error messages (client and server-side)
- ✅ Accessibility checks (labels, error announcements)
- ✅ Form state preservation

### Accessibility Tests
- ✅ Automated accessibility scanning (axe-core)
- ✅ Heading hierarchy
- ✅ Form labels
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Color contrast
- ✅ Focus indicators
- ✅ Image alt text

### Responsive Design Tests
- ✅ Mobile viewport (375x667)
- ✅ Tablet viewport (768x1024)
- ✅ Desktop viewport (1920x1080)
- ✅ Orientation changes
- ✅ Touch interactions
- ✅ Horizontal scroll prevention

### Error Handling Tests
- ✅ Network errors
- ✅ 404 errors
- ✅ 500 server errors
- ✅ Validation errors
- ✅ Concurrent updates
- ✅ Session expiration
- ✅ Unauthorized access
- ✅ API timeouts

## Configuration

Tests are configured in `playwright.config.ts`. Key settings:

- **Base URL**: `http://localhost:5173` (default)
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile**: Pixel 5, iPhone 12
- **Retries**: 2 retries on CI
- **Screenshots**: On failure
- **Videos**: Retained on failure
- **Traces**: On first retry

## Authentication

Tests use Playwright's storage state to maintain authentication across tests. The auth state is saved in `e2e/.auth/user.json` after running the global setup.

## Best Practices

1. **Isolation**: Each test should be independent
2. **Cleanup**: Tests clean up after themselves
3. **Wait Strategies**: Use proper wait conditions
4. **Selectors**: Prefer role-based selectors
5. **Accessibility**: Include a11y checks
6. **Error Handling**: Test error scenarios
7. **Responsive**: Test multiple viewports

## CI/CD Integration

Tests can be run in CI/CD pipelines. Example GitHub Actions:

```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run test:e2e
```

## Troubleshooting

### Tests fail to start
- Ensure dev server is running: `npm run dev`
- Check base URL in `playwright.config.ts`

### Authentication issues
- Run global setup: `npx playwright test --global-setup e2e/global-setup.ts`
- Check `.auth/user.json` exists

### Flaky tests
- Increase timeout values
- Add proper wait conditions
- Use `waitForLoadState` where needed
