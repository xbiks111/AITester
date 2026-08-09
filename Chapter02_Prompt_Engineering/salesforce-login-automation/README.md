# Salesforce Login Automation Framework

Enterprise-level Playwright with TypeScript automation framework for Salesforce login page testing.

## Overview

This framework provides comprehensive test automation for the Salesforce login page (https://login.salesforce.com/?locale=in) using:

- **Playwright** - Modern browser automation framework
- **TypeScript** - Type-safe JavaScript superset
- **Cucumber** - BDD testing framework with Gherkin syntax
- **Page Object Model** - Design pattern for maintainable test code

## Features

- ✅ Enterprise-grade architecture with clean separation of concerns
- ✅ Page Object Model with constructor initialization
- ✅ CSS selectors only (no XPath)
- ✅ Robust exception handling with custom error classes
- ✅ Cucumber Hooks for setup/teardown
- ✅ Tag-based test execution
- ✅ Comprehensive error reporting
- ✅ Screenshot capture on failure
- ✅ Environment-based configuration
- ✅ Retry logic for flaky operations
- ✅ Structured logging

## Project Structure

```
salesforce-login-automation/
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── playwright.config.ts      # Playwright configuration
├── cucumber.config.ts        # Cucumber configuration
├── .env                      # Environment variables
├── .eslintrc.json            # ESLint configuration
├── features/                 # Cucumber feature files
│   ├── login-valid.feature   # Valid login scenarios
│   └── login-invalid.feature # Invalid login scenarios
├── step-definitions/         # Cucumber step definitions
│   ├── login.steps.ts        # Login step definitions
│   └── hooks.ts              # Cucumber hooks
├── pages/                    # Page Object Model
│   ├── base.page.ts          # Base page class
│   └── login.page.ts         # Login page object
├── support/                  # Support utilities
│   ├── world.ts              # Custom Cucumber World
│   ├── exception-handler.ts  # Exception handling utilities
│   └── test-data.ts          # Test data constants
└── reports/                  # Test reports and screenshots
```

## Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Playwright browsers installed

## Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Install Playwright system dependencies (Linux only)
npx playwright install-deps
```

## Configuration

Create a `.env` file with your test configuration:

```env
# Application URLs
SALESFORCE_LOGIN_URL=https://login.salesforce.com/?locale=in

# Test Credentials
SALESFORCE_VALID_USERNAME=your-email@company.com
SALESFORCE_VALID_PASSWORD=your-password

# Browser Configuration
HEADLESS=true
BROWSER=chromium
```

## Running Tests

```bash
# Run all tests
npm test

# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Run valid login tests
npm run test:valid

# Run invalid login tests
npm run test:invalid

# Run with specific tags
npx cucumber-js --tags "@valid and @smoke"

# Run in headed mode
npm run test:headed

# Run with debug
npm run test:debug
```

## Test Reports

After running tests, reports are generated in the `reports/` directory:

- `reports/cucumber-report.html` - HTML report
- `reports/cucumber-report.json` - JSON report
- `reports/screenshots/` - Screenshots on failure
- `reports/traces/` - Playwright traces on failure

## Writing Tests

### Feature File Example

```gherkin
@valid @smoke
Scenario: Successful login with valid credentials
  When I enter valid username and password
  And I click the login button
  Then I should be logged in successfully
```

### Step Definition Example

```typescript
When('I enter valid username and password', async function () {
  await loginPage.enterUsername(testData.validCredentials.username);
  await loginPage.enterPassword(testData.validCredentials.password);
});
```

### Page Object Example

```typescript
public async enterUsername(username: string): Promise<void> {
  const usernameField = await this.waitForElement('#username', 'visible');
  await usernameField.fill(username);
}
```

## Exception Handling

The framework provides custom exception classes:

- `AutomationError` - Base automation error
- `ElementNotFoundError` - Element not found
- `ElementNotVisibleError` - Element not visible
- `ElementNotInteractableError` - Element not interactable
- `TimeoutError` - Operation timeout
- `NavigationError` - Navigation failure
- `AuthenticationError` - Authentication failure
- `ValidationError` - Validation failure
- `ConfigurationError` - Configuration error
- `BrowserError` - Browser-related error
- `ScreenshotError` - Screenshot capture error
- `TestDataError` - Test data error

## License

MIT