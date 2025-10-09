# Playwright + TypeScript + Cucumber Test Automation Framework

A comprehensive, reusable test automation framework built with Playwright, TypeScript, and Cucumber BDD. Features the Page Object Model pattern, parameterized step definitions, and centralized test data management for maximum reusability and maintainability.

## 🎯 Key Features

- ✅ **BDD with Cucumber** - Business-readable Gherkin scenarios
- ✅ **TypeScript Strict Mode** - Full type safety and compile-time checks
- ✅ **Page Object Model** - Maintainable UI abstraction layer
- ✅ **Reusable Steps** - Parameterized step definitions with placeholders
- ✅ **Centralized Test Data** - No hard-coded values in tests
- ✅ **Multi-Environment** - Configurable via environment variables
- ✅ **Parallel Execution** - Fast test runs with isolated browser contexts
- ✅ **Rich Reporting** - HTML reports, screenshots, videos, and traces
- ✅ **Cross-Browser** - Chromium, Firefox, and WebKit support

## 📋 Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
npx playwright install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your application URLs and credentials
```

### 3. Run Tests

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Run specific feature
npm test -- --name "Login"

# Run smoke tests only
npm run test:smoke
```

## 📁 Project Structure

```
├── features/              # Cucumber feature files
│   └── examples/         # Example feature files
├── src/
│   ├── pages/           # Page Object Model classes
│   │   ├── BasePage.ts  # Base page with common methods
│   │   └── examples/    # Example page objects
│   ├── steps/           # Step definitions
│   │   ├── common.steps.ts    # Reusable common steps
│   │   └── examples/          # Example step definitions
│   ├── fixtures/        # Test setup and data
│   │   ├── hooks.ts           # Cucumber hooks
│   │   ├── world.ts           # Custom World class
│   │   ├── testData.ts        # Test data mappings
│   │   └── browserContext.ts  # Browser management
│   ├── utils/           # Helper utilities
│   │   ├── logger.ts          # Structured logging
│   │   ├── assertions.ts      # Custom assertions
│   │   └── envConfig.ts       # Environment config
│   ├── types/           # TypeScript type definitions
│   └── config/          # Configuration files
│       └── environments/      # Environment-specific configs
├── playwright.config.ts   # Playwright configuration
├── cucumber.config.js     # Cucumber configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## 🎭 Writing Tests

### Create a Feature File

Create `features/my-test.feature`:

```gherkin
Feature: Homepage

  Scenario: User views homepage
    Given I am on the "home" page
    Then I should see "Welcome" on the page
```

### Add Test Data Mapping

Edit `src/fixtures/testData.ts`:

```typescript
export const pageMappings = {
  'home': {
    path: '/',
    title: 'Home Page'
  }
};
```

### Create a Page Object (if needed)

Create `src/pages/HomePage.ts`:

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly locators = {
    welcomeMessage: '[data-testid="welcome"]'
  };

  constructor(page: Page) {
    super(page, '/');
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.getElementText(this.locators.welcomeMessage);
  }
}
```

### Create Step Definitions (if needed)

Create `src/steps/home.steps.ts`:

```typescript
import { Then } from '@cucumber/cucumber';
import { HomePage } from '../pages/HomePage';

Then('I should see welcome message', async function() {
  const homePage = this.getPageObject(HomePage);
  const message = await homePage.getWelcomeMessage();
  expect(message).toContain('Welcome');
});
```

## 🔧 Configuration

### Environment Variables

Key variables in `.env`:

```bash
ENV=dev                    # Environment: dev, staging, production
BASE_URL=https://...       # Application base URL
BROWSER=chromium          # Browser: chromium, firefox, webkit
HEADLESS=true             # Run headless (true/false)
PARALLEL=2                # Number of parallel workers
```

### Environment Configs

Each environment has a config file in `src/config/environments/`:

- `dev.json` - Development environment
- `staging.json` - Staging environment  
- `production.json` - Production environment

## 🧪 Test Data Management

### Using Placeholders

Instead of hard-coding values:

```gherkin
# ❌ Bad - hard-coded
When I login with "john@example.com" and "password123"

# ✅ Good - using placeholder
When I login as "valid_user"
```

### Placeholder Naming Convention

All placeholders use **snake_case** for consistency:

- **Users**: `valid_user`, `admin_user`, `locked_user`
- **Pages**: `home`, `login`, `dashboard`
- **Elements**: `submit_button`, `cancel_button`, `email_input`
- **Messages**: `success_login`, `error_invalid_credentials`

### Adding New Test Data Mappings

#### Step 1: Add to src/fixtures/testData.ts

```typescript
// Add new user
export const userMappings = {
  'valid_user': {
    username: 'test@example.com',
    password: 'TestPass123!'
  },
  'premium_user': {  // New user
    username: 'premium@example.com',
    password: 'PremiumPass123!',
    subscriptionType: 'premium'
  }
};

// Add new page
export const pageMappings = {
  'login': { path: '/login', title: 'Login' },
  'pricing': {  // New page
    path: '/pricing',
    title: 'Pricing Plans',
    loadIndicator: '[data-testid="pricing-table"]'
  }
};

// Add new element
export const elementMappings = {
  'submit': { selector: '[data-testid="submit-button"]', type: 'button' },
  'upgrade_button': {  // New element
    selector: '[data-testid="upgrade-btn"]',
    type: 'button',
    label: 'Upgrade to Premium'
  }
};

// Add new message
export const messageMappings = {
  'success_login': { text: 'Login successful', type: 'success' },
  'success_upgrade': {  // New message
    text: 'Successfully upgraded to Premium',
    type: 'success'
  }
};
```

#### Step 2: Use in Feature Files

```gherkin
Feature: Premium Subscription

  Scenario: User upgrades to premium
    Given I am on the "pricing" page
    And I login as "valid_user"
    When I click the "upgrade_button" button
    Then I should see the "success_upgrade" message
    And I should see "Premium" on the page
```

### Adding Custom Data Categories

To add a new data category (e.g., API endpoints):

#### 1. Define Interface in src/types/testData.ts

```typescript
export interface ApiData {
  endpoint: string;
  method: string;
  expectedStatus: number;
}

export interface TestDataMapping {
  users: Record<string, UserData>;
  pages: Record<string, PageData>;
  elements: Record<string, ElementData>;
  messages: Record<string, MessageData>;
  apis: Record<string, ApiData>;  // New category
}
```

#### 2. Add Mappings in src/fixtures/testData.ts

```typescript
export const apiMappings = {
  'get_users': {
    endpoint: '/api/users',
    method: 'GET',
    expectedStatus: 200
  },
  'create_user': {
    endpoint: '/api/users',
    method: 'POST',
    expectedStatus: 201
  }
};

export const testDataMapping = {
  users: userMappings,
  pages: pageMappings,
  elements: elementMappings,
  messages: messageMappings,
  apis: apiMappings  // Add new category
};
```

#### 3. Use in Tests

```typescript
// In step definition
const apiData = this.resolveData<ApiData>('get_users', 'apis');
console.log(apiData.endpoint);  // '/api/users'
```

### Using Placeholders in Feature Files

#### Example 1: User Authentication

```gherkin
Scenario: Admin user can access admin panel
  Given I am on the "login" page
  When I login as "admin_user"
  Then the current URL should contain "/admin"
  And I should see "Admin Dashboard" on the page
```

#### Example 2: Form Validation

```gherkin
Scenario: Invalid login shows error
  Given I am on the "login" page
  When I login as "locked_user"
  Then I should see the "error_account_locked" message
  And the "login" page should be visible
```

#### Example 3: Data-Driven Testing

```gherkin
Scenario Outline: Login with different user types
  Given I am on the "login" page
  When I login as "<user_type>"
  Then I should see the "<expected_message>" message

  Examples:
    | user_type    | expected_message            |
    | valid_user   | success_login               |
    | locked_user  | error_account_locked        |
    | invalid_user | error_invalid_credentials   |
```

### Environment-Specific Test Data

Store sensitive data in environment variables:

```typescript
// In src/fixtures/testData.ts
export const userMappings = {
  'valid_user': {
    username: process.env.VALID_USER_USERNAME || 'test@example.com',
    password: process.env.VALID_USER_PASSWORD || 'TestPass123!',
  }
};
```

```bash
# In .env file
VALID_USER_USERNAME=real-user@company.com
VALID_USER_PASSWORD=RealPassword123!
```

### Error Handling

When a placeholder is not found, you get a descriptive error:

```
❌ Error: Placeholder "unknown_user" not found in category "users"
Available placeholders: valid_user, admin_user, locked_user
```

This helps catch typos and missing data early.
