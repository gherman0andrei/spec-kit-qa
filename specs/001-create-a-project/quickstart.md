# Quickstart Guide: Test Automation Framework

**Feature**: 001-create-a-project  
**Date**: 2025-10-09  
**For**: QA Engineers and Test Automation Developers

## Overview

This guide will help you quickly set up and start using the Playwright + TypeScript + Cucumber test automation framework.

## Prerequisites

- **Node.js**: Version 18.0 or higher
- **npm**: Version 9.0 or higher
- **Git**: For version control
- **IDE**: VS Code recommended (with TypeScript and Cucumber extensions)

## Quick Setup (5 minutes)

### 1. Install Dependencies

```bash
# Install all dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### 2. Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your settings
nano .env  # or use your preferred editor
```

**Required environment variables**:
```bash
ENV=dev                          # dev, staging, or production
BASE_URL=https://your-app.com    # Target application URL
BROWSER=chromium                 # chromium, firefox, or webkit
HEADLESS=true                    # true for CI, false for local debugging
```

### 3. Run Example Tests

```bash
# Run all tests
npm test

# Run specific feature
npm test -- --name "Login"

# Run with specific browser
BROWSER=firefox npm test

# Run with visible browser (debug mode)
HEADLESS=false npm test
```

## Project Structure Overview

```
features/              # Your feature files go here
  └── examples/        # Example feature files (reference these)
      └── login.feature

src/
  ├── pages/          # Page Object classes
  ├── steps/          # Step definitions
  ├── fixtures/       # Test data and setup
  ├── utils/          # Helper functions
  └── types/          # TypeScript types
```

## Creating Your First Test (10 minutes)

### Step 1: Create Feature File

Create `features/my-first-test.feature`:

```gherkin
Feature: My First Test

  Scenario: User can view homepage
    Given I am on the "home" page
    Then I should see the page title "Welcome"
```

### Step 2: Add Test Data

Edit `src/fixtures/testData.ts`:

```typescript
export const pageMappings = {
  'home': { 
    path: '/', 
    title: 'Welcome to Our App' 
  },
  // ... other pages
};
```

### Step 3: Run Your Test

```bash
npm test -- --name "My First Test"
```

That's it! The framework uses existing common steps, so no additional code needed.

## Adding a New Page Object (15 minutes)

### Step 1: Create Page Object Class

Create `src/pages/ProductPage.ts`:

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  // Define locators (prefer data-testid)
  private readonly locators = {
    productTitle: '[data-testid="product-title"]',
    addToCartButton: '[data-testid="add-to-cart"]',
    price: '[data-testid="product-price"]',
  } as const;

  constructor(page: Page) {
    super(page, '/products');
  }

  // Expose user actions as methods
  async addToCart(): Promise<void> {
    await this.page.click(this.locators.addToCartButton);
  }

  async getProductTitle(): Promise<string> {
    return await this.page.textContent(this.locators.productTitle) || '';
  }

  async getPrice(): Promise<number> {
    const priceText = await this.page.textContent(this.locators.price) || '0';
    return parseFloat(priceText.replace('$', ''));
  }
}
```

### Step 2: Create Step Definitions

Create `src/steps/product.steps.ts`:

```typescript
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';

When('I add the product to cart', async function() {
  const productPage = this.getPageObject(ProductPage);
  await productPage.addToCart();
});

Then('I should see product {string}', async function(productName: string) {
  const productPage = this.getPageObject(ProductPage);
  const title = await productPage.getProductTitle();
  expect(title).toBe(productName);
});
```

### Step 3: Use in Feature File

```gherkin
Scenario: Add product to cart
  Given I am on the "product" page
  When I add the product to cart
  Then I should see "Added to cart" message
```

## Working with Test Data

### Understanding Placeholders

Placeholders are named references to test data defined in `src/fixtures/testData.ts`. They allow you to write reusable test steps without hard-coding values.

**❌ Bad (hard-coded)**:
```gherkin
When I login with "john@example.com" and "password123"
```

**✅ Good (using placeholder)**:
```gherkin
When I login as "valid_user"
```

**Why placeholders are better:**
- ✅ Change data in one place, affects all tests
- ✅ Reuse steps across different scenarios
- ✅ Keep sensitive data in environment variables
- ✅ Make tests more readable and maintainable

### Step-by-Step: Adding Test Data Mappings

#### Step 1: Identify What Data You Need

Example: You want to test a premium subscription feature and need:
- A premium user account
- The pricing page
- An upgrade button
- A success message

#### Step 2: Add Mappings to src/fixtures/testData.ts

Open `src/fixtures/testData.ts` and add your new data:

```typescript
// Add new user
export const userMappings = {
  'valid_user': {
    username: 'john@example.com',
    password: 'SecurePass123!',
    displayName: 'John Doe'
  },
  'admin_user': {
    username: 'admin@example.com',
    password: 'AdminPass123!',
    role: 'admin'
  },
  // 👇 Add your new user
  'premium_user': {
    username: process.env.PREMIUM_USER_EMAIL || 'premium@example.com',
    password: process.env.PREMIUM_USER_PASSWORD || 'PremiumPass123!',
    subscriptionType: 'premium',
    displayName: 'Premium User'
  }
};

// Add new page
export const pageMappings = {
  'home': { path: '/', title: 'Home Page' },
  'login': { path: '/login', title: 'Login' },
  'dashboard': { path: '/dashboard', title: 'Dashboard' },
  // 👇 Add your new page
  'pricing': {
    path: '/pricing',
    title: 'Pricing Plans',
    loadIndicator: '[data-testid="pricing-table"]'
  }
};

// Add new element
export const elementMappings = {
  'submit': { selector: '[data-testid="submit-button"]', type: 'button' },
  'cancel': { selector: '[data-testid="cancel-button"]', type: 'button' },
  // 👇 Add your new element
  'upgrade_button': {
    selector: '[data-testid="upgrade-btn"]',
    type: 'button',
    label: 'Upgrade to Premium'
  }
};

// Add new message
export const messageMappings = {
  'success_login': { text: 'Login successful', type: 'success' },
  'error_invalid_credentials': { text: 'Invalid username or password', type: 'error' },
  // 👇 Add your new message
  'success_upgrade': {
    text: 'Successfully upgraded to Premium',
    type: 'success'
  }
};
```

#### Step 3: Use Placeholders in Your Feature File

Create or edit a feature file:

```gherkin
Feature: Premium Subscription

  Scenario: Free user upgrades to premium
    Given I am on the "login" page
    When I login as "valid_user"
    And I navigate to "pricing"
    And I click the "upgrade_button" button
    Then I should see the "success_upgrade" message
    And I should see "Premium Member" on the page
```

#### Step 4: Run Your Test

```bash
npm test -- --name "Free user upgrades to premium"
```

### Placeholder Naming Convention

Follow **snake_case** naming for consistency:

✅ **Good naming:**
- `valid_user`, `admin_user`, `premium_user`
- `home`, `login`, `dashboard`, `pricing`
- `submit_button`, `cancel_button`, `upgrade_button`
- `success_login`, `error_invalid_credentials`, `success_upgrade`

❌ **Avoid:**
- `validUser` (camelCase)
- `valid-user` (kebab-case)
- `VALID_USER` (SCREAMING_SNAKE_CASE)
- `user1`, `user2` (non-descriptive)

### Validation and Error Handling

#### What Happens When a Placeholder is Missing?

If you use a placeholder that doesn't exist, you'll get a clear error message:

```gherkin
Scenario: Test with typo
  When I login as "premum_user"  # Typo: should be "premium_user"
```

**Error output:**
```
❌ Error: Placeholder "premum_user" not found in category "users"

Available placeholders in "users":
  - valid_user
  - admin_user
  - locked_user
  - premium_user

Did you mean "premium_user"?
```

#### What Happens When a Category is Missing?

```typescript
const data = this.resolveData('some_api', 'apis');  // Category doesn't exist
```

**Error output:**
```
❌ Error: Category "apis" not found in test data mapping

Available categories:
  - users
  - pages
  - elements
  - messages
```

#### Testing Your Data Mappings

You can verify your placeholders are correct:

```bash
# Run a specific test to verify your new data
npm test -- --name "your scenario name"

# Check logs for placeholder resolution
# The framework logs which placeholders are being resolved
```

### Adding a Custom Data Category

Need a category that doesn't exist (like API endpoints or database queries)?

#### 1. Define Type in src/types/testData.ts

```typescript
export interface ApiData {
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  expectedStatus: number;
  headers?: Record<string, string>;
}

export interface TestDataMapping {
  users: Record<string, UserData>;
  pages: Record<string, PageData>;
  elements: Record<string, ElementData>;
  messages: Record<string, MessageData>;
  apis: Record<string, ApiData>;  // 👈 Add new category
}
```

#### 2. Create Mappings in src/fixtures/testData.ts

```typescript
export const apiMappings = {
  'get_users': {
    endpoint: '/api/v1/users',
    method: 'GET',
    expectedStatus: 200
  },
  'create_user': {
    endpoint: '/api/v1/users',
    method: 'POST',
    expectedStatus: 201,
    headers: { 'Content-Type': 'application/json' }
  }
};

export const testDataMapping = {
  users: userMappings,
  pages: pageMappings,
  elements: elementMappings,
  messages: messageMappings,
  apis: apiMappings  // 👈 Add to mapping
};
```

#### 3. Use in Step Definitions

```typescript
import { When } from '@cucumber/cucumber';

When('I call the {string} API', async function(apiName: string) {
  const apiData = this.resolveData<ApiData>(apiName, 'apis');
  
  const response = await fetch(`${this.config.apiUrl}${apiData.endpoint}`, {
    method: apiData.method,
    headers: apiData.headers
  });
  
  expect(response.status).toBe(apiData.expectedStatus);
});
```

### Using Environment Variables for Sensitive Data

**Never commit passwords or API keys!** Use environment variables:

#### In src/fixtures/testData.ts:
```typescript
export const userMappings = {
  'production_admin': {
    username: process.env.PROD_ADMIN_USERNAME || 'fallback@example.com',
    password: process.env.PROD_ADMIN_PASSWORD || 'FallbackPass123!',
    apiKey: process.env.PROD_ADMIN_API_KEY
  }
};
```

#### In .env file (never commit this):
```bash
PROD_ADMIN_USERNAME=real.admin@company.com
PROD_ADMIN_PASSWORD=RealSecurePassword123!
PROD_ADMIN_API_KEY=sk-1234567890abcdef
```

#### In .env.example (safe to commit):
```bash
PROD_ADMIN_USERNAME=your_admin_email
PROD_ADMIN_PASSWORD=your_admin_password
PROD_ADMIN_API_KEY=your_api_key
```

### Common Mistakes and Solutions

#### Mistake 1: Using Wrong Category

```typescript
// ❌ Wrong
const user = this.resolveData('valid_user', 'pages');  // valid_user is in 'users' not 'pages'

// ✅ Correct
const user = this.resolveData('valid_user', 'users');
```

#### Mistake 2: Typo in Placeholder Name

```gherkin
# ❌ Typo
When I login as "vlaid_user"  

# ✅ Correct
When I login as "valid_user"
```

The framework will show you available options when this happens!

#### Mistake 3: Hard-coding Values

```gherkin
# ❌ Don't do this
When I enter "john@example.com" in the "username" field
And I enter "password123" in the "password" field

# ✅ Do this instead
When I login as "valid_user"
```
