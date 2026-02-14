export const testUsers = {
  valid: {
    email: `test-${Date.now()}@example.com`,
    password: 'TestPassword123!',
    name: 'Test User',
  },
  invalid: {
    email: 'invalid-email',
    password: '123',
    name: '',
  },
}

export const testTasks = {
  valid: {
    title: 'Test Task',
    description: 'This is a test task description',
    priority: 'high',
  },
  empty: {
    title: '',
    description: '',
  },
  long: {
    title: 'A'.repeat(200),
    description: 'B'.repeat(1000),
  },
}

export const generateRandomEmail = () => {
  return `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`
}
