# Quick Start Guide - SauceDemo Test Implementation

## Overview
This guide helps developers quickly get started implementing the SauceDemo comprehensive test suite following the established patterns.

---

## Prerequisites

✅ Node.js v18+ installed
✅ Project dependencies installed (`npm install`)
✅ Playwright browsers installed (`npx playwright install`)
✅ Familiarity with TypeScript, Playwright, and Cucumber

---

## Project Structure Quick Reference

```
src/
├── fixtures/
│   ├── testData.ts          ← ADD new data mappings here
│   └── world.ts             ← Context for test execution
├── pages/
│   ├── BasePage.ts          ← Extend this for new pages
│   ├── ProductsPage.ts      ← CREATE (example below)
│   └── CartPage.ts          ← CREATE
├── steps/
│   ├── common.steps.ts      ← REUSE existing steps
│   ├── product.steps.ts     ← CREATE new feature steps
│   └── cart.steps.ts        ← CREATE
└── utils/
    ├── logger.ts            ← Use for debugging
    └── cartHelpers.ts       ← CREATE helper utilities
```

---

## Step 1: Expand Test Data (Start Here)

**File**: `src/fixtures/testData.ts`

Add new product data mapping:

```typescript
export const productMappings = {
  'Sauce Labs Backpack': {
    id: 4,
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack',
    price: 29.99,
    priceDisplay: '$29.99',
    selector: '[data-test="add-to-cart-sauce-labs-backpack"]',
  },
  'Sauce Labs Bike Light': {
    id: 0,
    name: 'Sauce Labs Bike Light',
    price: 9.99,
    priceDisplay: '$9.99',
    selector: '[data-test="add-to-cart-sauce-labs-bike-light"]',
  },
  // Add all 6 products...
};

// Add to main export
export const testDataMapping = {
  users: userMappings,
  pages: pageMappings,
  elements: elementMappings,
  messages: messageMappings,
  products: productMappings,  // NEW
};
```

**Why First**: All other components depend on test data

---

## Step 2: Create Page Objects

**Template**: Use existing `LoginPage.ts` as reference

### Example: ProductsPage.ts

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  // 1. Define locators (private, readonly)
  private readonly locators = {
    inventoryContainer: '[data-test="inventory-container"]',
    addToCartButton: (productName: string) => 
      `[data-test="add-to-cart-${this.slugify(productName)}"]`,
    cartBadge: '[data-test="shopping-cart-badge"]',
    sortDropdown: '[data-test="product-sort-container"]',
  } as const;

  // 2. Constructor sets URL
  constructor(page: Page) {
    super(page, '/inventory.html');
  }

  // 3. Override waitForPageLoad
  async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    await this.waitForElement(this.locators.inventoryContainer);
  }

  // 4. Public methods for user actions
  async addProductToCart(productName: string): Promise<void> {
    const selector = this.locators.addToCartButton(productName);
    await this.clickElement(selector, `Add ${productName} to cart`);
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.isElementVisible(this.locators.cartBadge);
    if (!isVisible) return 0;
    
    const text = await this.getElementText(this.locators.cartBadge);
    return parseInt(text, 10) || 0;
  }

  // 5. Helper methods (private)
  private slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
}
```

**Key Principles**:
- ✅ Extend BasePage
- ✅ Use data-test selectors
- ✅ Private locators, public methods
- ✅ High-level user actions
- ✅ No assertions in page objects

---

## Step 3: Create Step Definitions

**Important**: REUSE existing steps from `common.steps.ts` when possible!

### Check Existing Steps First

```typescript
// Already available in common.steps.ts:
Given('I am on the {string} page', ...)           // ✅ REUSE
When('I click the {string} button', ...)          // ✅ REUSE
When('I enter {string} in the {string} field', ...) // ✅ REUSE
Then('the current URL should contain {string}', ...) // ✅ REUSE
```

### Create New Steps Only When Needed

**File**: `src/steps/product.steps.ts`

```typescript
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../fixtures/world';
import { ProductsPage } from '../pages/ProductsPage';

// NEW step - product-specific action
When('I add {string} to cart', async function (this: CustomWorld, productName: string) {
  const productsPage = new ProductsPage(this.page!);
  await productsPage.addProductToCart(productName);
});

// NEW step - cart badge validation
Then('the cart badge should show {string}', async function (this: CustomWorld, count: string) {
  const productsPage = new ProductsPage(this.page!);
  const actualCount = await productsPage.getCartBadgeCount();
  expect(actualCount).toBe(parseInt(count, 10));
});
```

**Avoid Duplication**: Don't create steps that already exist!

---

## Step 4: Write Feature Files

**Template**: Follow existing `login.feature` format

```gherkin
Feature: Shopping Cart Management
  As a customer
  I want to manage items in my shopping cart
  So that I can select products I want to purchase

  Background:
    Given I am on the "login" page          # ← REUSE existing step
    When I login as "valid_user"            # ← REUSE existing step
    Then I should be logged in              # ← REUSE existing step

  @smoke @cart
  Scenario: Add single item to cart
    When I add "Sauce Labs Backpack" to cart  # ← NEW product step
    Then the cart badge should show "1"       # ← NEW cart step
```

---

## Step 5: Create Utilities (As Needed)

**File**: `src/utils/cartHelpers.ts`

```typescript
export class CartHelpers {
  static parseCartBadge(text: string): number {
    return parseInt(text, 10) || 0;
  }

  static calculateTotal(prices: number[]): number {
    return prices.reduce((sum, price) => sum + price, 0);
  }

  static calculateTax(subtotal: number): number {
    return parseFloat((subtotal * 0.08).toFixed(2));
  }
}
```

**When to Create Utilities**:
- ✅ Complex calculations (price, tax)
- ✅ Reusable validations (sorting, formatting)
- ✅ Cross-cutting concerns (accessibility checks)

---

## Development Workflow

### 1. Feature First (BDD Approach)
```bash
1. Write feature file with scenarios
2. Run tests (they will fail - undefined steps)
3. Implement missing steps
4. Create/update page objects as needed
5. Add test data to testData.ts
6. Run tests again (should pass)
```

### 2. Run Tests

```bash
# Run all tests
npm test

# Run specific feature
npm test features/shopping-cart.feature

# Run by tag
npm test -- --tags "@smoke"

# Debug mode
npm run test:debug
```

### 3. Debugging Tips

```typescript
// Use Logger in page objects
import { Logger } from '../utils/logger';

Logger.info('Adding product to cart', { productName });
Logger.debug('Cart badge count', { count });
```

```bash
# Run with headed browser
npx playwright test --headed

# Run single scenario
npm test features/cart.feature:10  # Line number
```

---

## Common Patterns

### Pattern 1: Data-Driven Steps

```typescript
// BAD ❌ - Hardcoded
When('I login', async function() {
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
});

// GOOD ✅ - Data-driven
When('I login as {string}', async function(userKey: string) {
  const user = this.resolveData(userKey, 'users');
  await loginPage.login(user.username, user.password);
});
```

### Pattern 2: Reusable Validations

```typescript
// Create generic validation in common.steps.ts
Then('I should see {string} in the {string}', async function(text, context) {
  const isVisible = await this.page!.locator(`text=${text}`).isVisible();
  expect(isVisible).toBeTruthy();
});

// Use in multiple features
Then I should see "Sauce Labs Backpack" in the "cart"
Then I should see "Thank you" in the "confirmation"
```

### Pattern 3: Page Object Chaining

```typescript
// In page objects
async addToCartAndCheckout(productName: string): Promise<void> {
  await this.addProductToCart(productName);
  await this.clickCartIcon();
  // Returns control to step definition
}

// In steps
When('I add {string} and checkout', async function(product) {
  const page = new ProductsPage(this.page!);
  await page.addToCartAndCheckout(product);
});
```

---

## Testing Checklist

Before committing code:

- [ ] All tests pass locally
- [ ] No hardcoded values (check testData.ts)
- [ ] No duplicate step definitions
- [ ] Page objects extend BasePage
- [ ] Selectors use data-test attributes
- [ ] Added JSDoc comments for complex logic
- [ ] Ran linter (`npm run lint`)
- [ ] Ran formatter (`npm run format`)

---

## Troubleshooting

### Issue: "Multiple step definitions matched"
**Cause**: Duplicate step definitions across files
**Fix**: Remove duplicate, keep in common.steps.ts

### Issue: "Cannot resolve data for key 'xyz'"
**Cause**: Missing entry in testData.ts
**Fix**: Add mapping to appropriate category

### Issue: "Element not found"
**Cause**: Wrong selector or timing issue
**Fix**: Check data-test attribute, add explicit wait

### Issue: "Flaky test - passes sometimes"
**Cause**: Race condition, network timing
**Fix**: Use Playwright auto-waiting, add waitForElement

---

## Example Implementation Flow

**Scenario**: Implement "Add to Cart" feature

```bash
# 1. Create feature file
touch features/shopping-cart.feature

# 2. Write scenarios (using placeholders from testData.ts)
# See examples above

# 3. Run to see undefined steps
npm test features/shopping-cart.feature

# 4. Add product data
# Edit src/fixtures/testData.ts → add productMappings

# 5. Create ProductsPage
# src/pages/ProductsPage.ts → add locators & methods

# 6. Create product steps
# src/steps/product.steps.ts → implement "I add {string} to cart"

# 7. Run tests
npm test features/shopping-cart.feature

# 8. Debug failures
npm run test:debug

# 9. Iterate until all pass
```

---

## Next Steps

1. **Read**: IMPLEMENTATION_PLAN.md for full roadmap
2. **Review**: research.md for technical decisions
3. **Reference**: data-model.md for data structures
4. **Start**: Sprint 1 - Core Foundation (testData + ProductsPage + CartPage)

---

## Getting Help

### Code Examples
- `src/pages/examples/LoginPage.ts` - Page object example
- `src/steps/examples/login.steps.ts` - Step definition example
- `src/steps/common.steps.ts` - Reusable steps

### Documentation
- [Playwright Docs](https://playwright.dev/)
- [Cucumber.js Docs](https://github.com/cucumber/cucumber-js)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Project Docs
- TEST_COVERAGE.md - Feature overview
- IMPLEMENTATION_PLAN.md - Development plan
- research.md - Technical decisions

---

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run smoke tests
npm test -- --tags "@smoke"

# Run specific feature
npm test features/authentication.feature

# Debug mode
npm run test:debug

# Generate report
npm run test:report

# Lint code
npm run lint

# Format code
npm run format
```

---

**Ready to Start?** → Begin with Sprint 1: Expand testData.ts ✅

**Questions?** → Review IMPLEMENTATION_PLAN.md for detailed guidance

**Need Help?** → Check existing examples in src/pages/examples/

