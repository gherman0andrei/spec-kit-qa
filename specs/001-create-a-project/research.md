# Research: Reusable Test Automation Framework

**Feature**: 001-create-a-project  
**Date**: 2025-10-09  
**Status**: Complete

## Overview

This document consolidates research findings for building a Playwright + TypeScript + Cucumber test automation framework with emphasis on reusability, maintainability, and scalability.

## Technology Stack Decisions

### 1. Playwright vs Selenium vs Cypress

**Decision**: Playwright 1.40+

**Rationale**:
- **Auto-waiting**: Built-in smart waiting reduces flaky tests without explicit waits
- **Multi-browser support**: Native support for Chromium, Firefox, WebKit with single API
- **Parallel execution**: Browser contexts enable true isolation and fast parallel runs
- **Modern features**: Network interception, video recording, tracing out of the box
- **TypeScript first-class**: Excellent TypeScript support with full type definitions
- **Active maintenance**: Microsoft-backed with rapid updates and bug fixes

**Alternatives Considered**:
- **Selenium**: Rejected - slower execution, requires explicit waits, more boilerplate
- **Cypress**: Rejected - limited to Chromium-based browsers, no true multi-tab support, different programming model

### 2. Cucumber Integration Approach

**Decision**: @cucumber/cucumber 10.0+ with custom World class

**Rationale**:
- **Business readability**: Gherkin syntax enables non-technical stakeholders to understand tests
- **Step reusability**: Cucumber expressions with parameters enable highly reusable steps
- **Separation of concerns**: Feature files separate "what" from "how"
- **Custom World**: Allows sharing Playwright page/context across steps without globals
- **Hooks system**: Before/After hooks perfect for setup/teardown and screenshot capture

**Implementation Pattern**:
```typescript
// Custom World extends IWorld to add Playwright context
class CustomWorld extends World {
  page?: Page;
  context?: BrowserContext;
  testData: Map<string, any>;
}
```

### 3. Page Object Model Architecture

**Decision**: Class-based Page Objects with typed methods

**Rationale**:
- **Maintainability**: UI changes isolated to single location
- **Type safety**: TypeScript interfaces ensure correct method signatures
- **Reusability**: Common page functionality in BasePage class
- **Fluent interface**: Methods return Page Objects for chaining
- **Locator strategy**: Prefer data-testid, fallback to stable CSS selectors

**Pattern**:
```typescript
class LoginPage extends BasePage {
  private readonly locators = {
    usernameInput: '[data-testid="login-username"]',
    passwordInput: '[data-testid="login-password"]',
    submitButton: '[data-testid="login-submit"]'
  };

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(this.locators.usernameInput, username);
    await this.page.fill(this.locators.passwordInput, password);
    await this.page.click(this.locators.submitButton);
  }
}
```

### 4. Test Data Management Strategy

**Decision**: Centralized mapping objects with placeholder resolution

**Rationale**:
- **No hard-coding**: All test data referenced by symbolic names
- **Easy updates**: Change data in one location affects all tests
- **Environment-aware**: Different data for different environments
- **Type-safe**: TypeScript interfaces for data structures

**Implementation**:
```typescript
// testData.ts
export const userMappings = {
  'valid_user': { username: 'testuser@example.com', password: 'TestPass123!' },
  'admin_user': { username: 'admin@example.com', password: 'AdminPass123!' },
  'locked_user': { username: 'locked@example.com', password: 'LockedPass123!' }
};

// In step definition
When('I login as {string}', async function(userType: string) {
  const userData = userMappings[userType];
  await loginPage.login(userData.username, userData.password);
});
```

### 5. Environment Configuration

**Decision**: dotenv + JSON config files per environment

**Rationale**:
- **.env for secrets**: Sensitive data (credentials) in .env files (gitignored)
- **JSON for settings**: Environment URLs, timeouts, browser options in JSON
- **Runtime selection**: ENV variable determines which config to load
- **Type-safe access**: TypeScript interfaces for configuration objects

**Structure**:
```
.env.example          # Template (committed)
.env                 # Actual values (gitignored)
src/config/environments/
  ├── dev.json
  ├── staging.json
  └── production.json
```

### 6. Parallel Execution Strategy

**Decision**: Cucumber parallel mode with isolated browser contexts

**Rationale**:
- **Speed**: Parallel execution reduces total runtime significantly
- **Isolation**: Each scenario gets fresh browser context
- **No shared state**: Tests cannot interfere with each other
- **Worker processes**: Cucumber workers distribute scenarios automatically

**Configuration**:
```javascript
// cucumber.config.ts
export default {
  parallel: 4, // 4 parallel workers
  retry: 2,    // Retry flaky tests
  worldParameters: {
    browserPerWorker: false // Share browser, isolate contexts
  }
};
```

### 7. Reporting and Observability

**Decision**: Multiple reporters + Playwright tracing

**Rationale**:
- **cucumber-html-reporter**: Human-readable HTML reports
- **JSON reporter**: Machine-readable for CI integration
- **Playwright screenshots**: Auto-capture on failure
- **Playwright videos**: Record failed test runs
- **Playwright trace**: Detailed timeline for debugging

**Implementation**:
```typescript
// In hooks.ts
After(async function(scenario) {
  if (scenario.result.status === Status.FAILED) {
    // Attach screenshot
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
    
    // Attach trace
    await this.context.tracing.stop({ path: `traces/${scenario.name}.zip` });
  }
});
```

## Best Practices Identified

### Cucumber Step Definitions

1. **Use Cucumber Expressions over RegEx**:
   ```typescript
   // Good
   Given('I navigate to {string} page', async function(pageName: string) {})
   
   // Avoid
   Given(/^I navigate to "([^"]*)" page$/, async function(pageName: string) {})
   ```

2. **Keep steps atomic and reusable**:
   - Each step should do ONE thing
   - Steps should be combinable in different orders
   - Avoid steps that are too specific to one scenario

3. **Parameter types for type safety**:
   ```typescript
   defineParameterType({
     name: 'user',
     regexp: /valid_user|admin_user|locked_user/,
     transformer: (s) => userMappings[s]
   });
   ```

### Page Object Patterns

1. **Locator encapsulation**:
   - All locators as private readonly properties
   - No public access to raw locators
   - Methods represent user actions, not UI structure

2. **Smart waiting**:
   - Rely on Playwright auto-waiting
   - Add explicit waits only when necessary
   - Use waitForSelector with state options

3. **Error handling**:
   - Throw descriptive errors with context
   - Include current URL and element state in errors
   - Use custom error classes for different failure types

### Test Data Management

1. **Placeholder naming convention**:
   - Use snake_case for placeholder names: `valid_user`, `test_product`
   - Prefix with context when needed: `login_valid_user`, `checkout_test_product`

2. **Environment-specific overrides**:
   ```typescript
   const baseData = { timeout: 30000 };
   const envData = require(`./environments/${process.env.ENV}.json`);
   export const config = { ...baseData, ...envData };
   ```

3. **Type definitions for data**:
   ```typescript
   interface UserData {
     username: string;
     password: string;
     role?: string;
   }
   
   export const userMappings: Record<string, UserData> = { ... };
   ```

## Risk Mitigation

### Identified Risks

1. **Risk**: Flaky tests due to timing issues
   - **Mitigation**: Use Playwright auto-waiting, avoid hard-coded sleeps, implement retry logic

2. **Risk**: Tests breaking on UI changes
   - **Mitigation**: POM pattern isolates changes, prefer data-testid over fragile selectors

3. **Risk**: Slow test execution
   - **Mitigation**: Parallel execution, efficient browser context reuse, headless mode

4. **Risk**: Difficult debugging in CI
   - **Mitigation**: Screenshots, videos, traces, structured logging with context

5. **Risk**: Test data conflicts in parallel runs
   - **Mitigation**: Unique data per scenario, cleanup hooks, isolated browser contexts

## Dependencies and Versions

### Core Dependencies
```json
{
  "@playwright/test": "^1.40.0",
  "@cucumber/cucumber": "^10.0.0",
  "typescript": "^5.0.0",
  "dotenv": "^16.0.0"
}
```

### Dev Dependencies
```json
{
  "@types/node": "^20.0.0",
  "ts-node": "^10.9.0",
  "cucumber-html-reporter": "^7.0.0",
  "eslint": "^8.50.0",
  "@typescript-eslint/parser": "^6.0.0",
  "@typescript-eslint/eslint-plugin": "^6.0.0",
  "prettier": "^3.0.0"
}
```

### Browser Versions
- Chromium: Latest stable (auto-updated by Playwright)
- Firefox: Latest stable (auto-updated by Playwright)
- WebKit: Latest stable (auto-updated by Playwright)

## Conclusion

The proposed architecture balances:
- **Reusability**: Parameterized steps, base classes, shared utilities
- **Maintainability**: POM pattern, TypeScript strict mode, clear structure
- **Scalability**: Parallel execution, environment configs, extensible design
- **Observability**: Rich logging, screenshots, videos, traces

All decisions align with the Constitution principles and support the framework's goals of being easy to understand and extend.

