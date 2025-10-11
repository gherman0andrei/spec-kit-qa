# Implementation Plan: SauceDemo Comprehensive Test Suite

**Project**: Playwright Spec Kit - SauceDemo Test Automation
**Created**: January 11, 2025
**Feature Spec**: TEST_COVERAGE.md
**Target**: Implement 250+ test scenarios across 14 feature files

---

## Executive Summary

This implementation plan outlines the development of a comprehensive test automation suite for SauceDemo (https://www.saucedemo.com) following the Page Object Model (POM) pattern with reusable step definitions and data-driven approach.

**Key Principles:**
- ✅ Follow existing POM pattern (BasePage → specific pages)
- ✅ Reuse step definitions via common.steps.ts
- ✅ No hardcoded values - use testData.ts mappings
- ✅ DRY principle - no duplicate step implementations
- ✅ Data-driven testing via testData fixtures
- ✅ Clear separation of concerns (Pages, Steps, Data, Utils)

---

## Phase 0: Research & Technical Context

### Current Project Structure Analysis

**Existing Patterns:**
- ✅ BasePage abstract class with common methods
- ✅ Page Objects in `src/pages/` extending BasePage
- ✅ Step definitions in `src/steps/` using Cucumber
- ✅ Data mappings in `src/fixtures/testData.ts`
- ✅ CustomWorld for context sharing
- ✅ Logger utility for debugging

**Existing Test Data Categories:**
1. `userMappings` - User credentials
2. `pageMappings` - Page paths and metadata
3. `elementMappings` - UI element selectors
4. `messageMappings` - Expected messages

### Technical Decisions

#### Decision 1: Page Object Structure
**Decision**: Extend existing POM pattern with additional page objects
**Rationale**: 
- Maintains consistency with existing LoginPage.ts
- Provides maintainability and reusability
- Follows BasePage inheritance pattern

**New Page Objects Needed:**
1. `ProductsPage.ts` - Product catalog
2. `ProductDetailPage.ts` - Individual product details
3. `CartPage.ts` - Shopping cart
4. `CheckoutStepOnePage.ts` - Checkout information form
5. `CheckoutStepTwoPage.ts` - Order overview
6. `CheckoutCompletePage.ts` - Order confirmation

#### Decision 2: Step Definition Strategy
**Decision**: Create feature-specific step files that import and reuse common steps
**Rationale**:
- Avoid duplication of generic steps (already in common.steps.ts)
- Create specialized steps only when needed
- Maintain single source of truth for common actions

**New Step Files Needed:**
1. `product.steps.ts` - Product-specific actions
2. `cart.steps.ts` - Cart-specific actions
3. `checkout.steps.ts` - Checkout-specific actions
4. `navigation.steps.ts` - Navigation-specific actions
5. `accessibility.steps.ts` - A11y-specific validations
6. `performance.steps.ts` - Performance validations

#### Decision 3: Test Data Expansion
**Decision**: Expand testData.ts with all required mappings
**Rationale**:
- Centralized data management
- Easy updates without touching test code
- Environment variable support for sensitive data

**New Data Mappings Needed:**
1. Product data (names, prices, descriptions)
2. Checkout form fields
3. Error messages (comprehensive)
4. Sort options
5. Menu items
6. URL paths for all pages

#### Decision 4: Utility Functions
**Decision**: Create reusable utilities for common operations
**Rationale**:
- Avoid code duplication across step definitions
- Consistent implementations of complex operations
- Easy to test and maintain

**New Utilities Needed:**
1. `cartHelpers.ts` - Cart badge parsing, item counting
2. `sortHelpers.ts` - Product sorting validation
3. `priceHelpers.ts` - Price calculation and formatting
4. `accessibilityHelpers.ts` - A11y checks
5. `performanceHelpers.ts` - Performance measurements

---

## Phase 1: Data Model & Contracts

### 1.1 Enhanced Test Data Model

**File**: `src/fixtures/testData.ts` (expand existing)

```typescript
// Product data mapping
export const productMappings = {
  'Sauce Labs Backpack': {
    id: 4,
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack',
    price: 29.99,
    priceDisplay: '$29.99',
    image: '/static/media/sauce-backpack-1200x1500.jpg',
    selector: '[data-test="item-4-title-link"]',
  },
  'Sauce Labs Bike Light': {
    id: 0,
    name: 'Sauce Labs Bike Light',
    price: 9.99,
    priceDisplay: '$9.99',
    selector: '[data-test="item-0-title-link"]',
  },
  // ... all 6 products
};

// Sort options mapping
export const sortMappings = {
  'Name (A to Z)': {
    value: 'az',
    selector: 'option[value="az"]',
  },
  'Name (Z to A)': {
    value: 'za',
    selector: 'option[value="za"]',
  },
  'Price (low to high)': {
    value: 'lohi',
    selector: 'option[value="lohi"]',
  },
  'Price (high to low)': {
    value: 'hilo',
    selector: 'option[value="hilo"]',
  },
};

// Checkout field mappings
export const checkoutFieldMappings = {
  'First Name': {
    selector: '[data-test="firstName"]',
    type: 'text',
    required: true,
  },
  'Last Name': {
    selector: '[data-test="lastName"]',
    type: 'text',
    required: true,
  },
  'Zip Code': {
    selector: '[data-test="postalCode"]',
    type: 'text',
    required: true,
  },
};

// Menu items mapping
export const menuMappings = {
  'All Items': {
    selector: '[data-test="inventory-sidebar-link"]',
    url: '/inventory.html',
  },
  'About': {
    selector: '[data-test="about-sidebar-link"]',
    url: 'https://saucelabs.com/',
  },
  'Logout': {
    selector: '[data-test="logout-sidebar-link"]',
    url: '/',
  },
  'Reset App State': {
    selector: '[data-test="reset-sidebar-link"]',
  },
};

// Enhanced page mappings (expand existing)
export const pageMappings = {
  login: {
    path: '/',
    title: 'Swag Labs',
    loadIndicator: '[data-test="username"]',
  },
  products: {
    path: '/inventory.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="inventory-container"]',
  },
  cart: {
    path: '/cart.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="cart-list"]',
  },
  'checkout-step-one': {
    path: '/checkout-step-one.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="firstName"]',
  },
  'checkout-step-two': {
    path: '/checkout-step-two.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="payment-info-label"]',
  },
  'checkout-complete': {
    path: '/checkout-complete.html',
    title: 'Swag Labs',
    loadIndicator: '[data-test="complete-header"]',
  },
};

// Enhanced error messages (expand existing)
export const messageMappings = {
  error_account_locked: {
    text: 'Epic sadface: Sorry, this user has been locked out',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_username_required: {
    text: 'Epic sadface: Username is required',
    type: 'error',
  },
  error_password_required: {
    text: 'Epic sadface: Password is required',
    type: 'error',
  },
  error_credentials_mismatch: {
    text: 'Epic sadface: Username and password do not match any user in this service',
    type: 'error',
  },
  error_firstname_required: {
    text: 'Error: First Name is required',
    type: 'error',
    selector: '[data-test="error"]',
  },
  error_lastname_required: {
    text: 'Error: Last Name is required',
    type: 'error',
  },
  error_postalcode_required: {
    text: 'Error: Postal Code is required',
    type: 'error',
  },
  success_order_complete: {
    text: 'Thank you for your order!',
    type: 'success',
    selector: '[data-test="complete-header"]',
  },
};
```

### 1.2 Page Object Model Structure

#### File: `src/pages/ProductsPage.ts`

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private readonly locators = {
    inventoryContainer: '[data-test="inventory-container"]',
    inventoryItem: '.inventory_item',
    productName: '.inventory_item_name',
    productDescription: '.inventory_item_desc',
    productPrice: '.inventory_item_price',
    productImage: '.inventory_item_img',
    addToCartButton: (productName: string) => `[data-test="add-to-cart-${this.slugify(productName)}"]`,
    removeButton: (productName: string) => `[data-test="remove-${this.slugify(productName)}"]`,
    cartBadge: '[data-test="shopping-cart-badge"]',
    cartLink: '[data-test="shopping-cart-link"]',
    sortDropdown: '[data-test="product-sort-container"]',
    menuButton: '[id="react-burger-menu-btn"]',
    productsHeader: '[data-test="title"]',
  } as const;

  constructor(page: Page) {
    super(page, '/inventory.html');
  }

  async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    await this.waitForElement(this.locators.inventoryContainer);
  }

  async addProductToCart(productName: string): Promise<void> {
    const selector = this.locators.addToCartButton(productName);
    await this.clickElement(selector, `Add ${productName} to cart`);
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const selector = this.locators.removeButton(productName);
    await this.clickElement(selector, `Remove ${productName} from cart`);
  }

  async getCartBadgeCount(): Promise<number> {
    const isVisible = await this.isElementVisible(this.locators.cartBadge);
    if (!isVisible) return 0;
    
    const text = await this.getElementText(this.locators.cartBadge);
    return parseInt(text, 10) || 0;
  }

  async selectSortOption(sortOption: string): Promise<void> {
    await this.page.selectOption(this.locators.sortDropdown, { label: sortOption });
  }

  async getProductNames(): Promise<string[]> {
    return await this.page.locator(this.locators.productName).allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.page.locator(this.locators.productPrice).allTextContents();
    return priceTexts.map(price => parseFloat(price.replace('$', '')));
  }

  async clickProduct(productName: string): Promise<void> {
    await this.page.locator(this.locators.productName, { hasText: productName }).click();
  }

  async openMenu(): Promise<void> {
    await this.clickElement(this.locators.menuButton, 'menu');
  }

  async clickCartIcon(): Promise<void> {
    await this.clickElement(this.locators.cartLink, 'cart');
  }

  private slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
}
```

#### File: `src/pages/CartPage.ts`

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly locators = {
    cartList: '[data-test="cart-list"]',
    cartItem: '.cart_item',
    cartItemName: '.inventory_item_name',
    cartItemPrice: '.inventory_item_price',
    cartItemQuantity: '.cart_quantity',
    removeButton: (productName: string) => `[data-test="remove-${this.slugify(productName)}"]`,
    continueShoppingButton: '[data-test="continue-shopping"]',
    checkoutButton: '[data-test="checkout"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
  } as const;

  constructor(page: Page) {
    super(page, '/cart.html');
  }

  async waitForPageLoad(): Promise<void> {
    await super.waitForPageLoad();
    await this.waitForElement(this.locators.cartList);
  }

  async getCartItemCount(): Promise<number> {
    return await this.page.locator(this.locators.cartItem).count();
  }

  async getCartItemNames(): Promise<string[]> {
    return await this.page.locator(this.locators.cartItemName).allTextContents();
  }

  async isProductInCart(productName: string): Promise<boolean> {
    const items = await this.getCartItemNames();
    return items.includes(productName);
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const selector = this.locators.removeButton(productName);
    await this.clickElement(selector, `Remove ${productName}`);
  }

  async clickContinueShopping(): Promise<void> {
    await this.clickElement(this.locators.continueShoppingButton, 'Continue Shopping');
  }

  async clickCheckout(): Promise<void> {
    await this.clickElement(this.locators.checkoutButton, 'Checkout');
  }

  async isCartEmpty(): Promise<boolean> {
    return (await this.getCartItemCount()) === 0;
  }

  private slugify(text: string): string {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
}
```

#### Files Summary for Remaining Pages:
- `src/pages/ProductDetailPage.ts` - Product detail view
- `src/pages/CheckoutStepOnePage.ts` - Checkout information form
- `src/pages/CheckoutStepTwoPage.ts` - Order review/overview
- `src/pages/CheckoutCompletePage.ts` - Order confirmation
- `src/pages/NavigationMenu.ts` - Shared navigation menu component

### 1.3 Step Definitions Strategy

**Reuse Pattern**: Most steps already exist in `common.steps.ts`

**Existing Reusable Steps:**
- ✅ `Given I am on the {string} page`
- ✅ `When I click the {string} button`
- ✅ `When I enter {string} in the {string} field`
- ✅ `Then I should see the page title {string}`

**New Step Files Needed:**

#### File: `src/steps/product.steps.ts`

```typescript
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../fixtures/world';
import { ProductsPage } from '../pages/ProductsPage';

When('I add {string} to cart', async function (this: CustomWorld, productName: string) {
  const productsPage = new ProductsPage(this.page!);
  await productsPage.addProductToCart(productName);
});

When('I select sort option {string}', async function (this: CustomWorld, sortOption: string) {
  const productsPage = new ProductsPage(this.page!);
  await productsPage.selectSortOption(sortOption);
});

When('I click on product {string}', async function (this: CustomWorld, productName: string) {
  const productsPage = new ProductsPage(this.page!);
  await productsPage.clickProduct(productName);
});

Then('the cart badge should show {string}', async function (this: CustomWorld, expectedCount: string) {
  const productsPage = new ProductsPage(this.page!);
  const actualCount = await productsPage.getCartBadgeCount();
  expect(actualCount).toBe(parseInt(expectedCount, 10));
});

Then('products should be sorted by {string}', async function (this: CustomWorld, sortType: string) {
  const productsPage = new ProductsPage(this.page!);
  
  if (sortType.includes('Name')) {
    const names = await productsPage.getProductNames();
    const sorted = sortType.includes('Z to A') 
      ? [...names].sort().reverse()
      : [...names].sort();
    expect(names).toEqual(sorted);
  } else if (sortType.includes('Price')) {
    const prices = await productsPage.getProductPrices();
    const sorted = sortType.includes('high to low')
      ? [...prices].sort((a, b) => b - a)
      : [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  }
});
```

#### File: `src/steps/cart.steps.ts`

```typescript
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../fixtures/world';
import { CartPage } from '../pages/CartPage';
import { ProductsPage } from '../pages/ProductsPage';

When('I click the shopping cart icon', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page!);
  await productsPage.clickCartIcon();
});

When('I remove {string} from cart', async function (this: CustomWorld, productName: string) {
  const cartPage = new CartPage(this.page!);
  await cartPage.removeProductFromCart(productName);
});

Then('I should see {string} in the cart', async function (this: CustomWorld, productName: string) {
  const cartPage = new CartPage(this.page!);
  const isInCart = await cartPage.isProductInCart(productName);
  expect(isInCart).toBeTruthy();
});

Then('the cart should be empty', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page!);
  const isEmpty = await cartPage.isCartEmpty();
  expect(isEmpty).toBeTruthy();
});
```

### 1.4 Utility Helpers

#### File: `src/utils/cartHelpers.ts`

```typescript
export class CartHelpers {
  static parseCartBadge(text: string): number {
    return parseInt(text, 10) || 0;
  }

  static calculateTotal(prices: number[]): number {
    return prices.reduce((sum, price) => sum + price, 0);
  }

  static formatPrice(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }

  static calculateTax(subtotal: number, taxRate: number = 0.08): number {
    return parseFloat((subtotal * taxRate).toFixed(2));
  }
}
```

#### File: `src/utils/sortHelpers.ts`

```typescript
export class SortHelpers {
  static isSortedAlphabetically(items: string[], ascending: boolean = true): boolean {
    const sorted = [...items].sort();
    const expected = ascending ? sorted : sorted.reverse();
    return JSON.stringify(items) === JSON.stringify(expected);
  }

  static isSortedNumerically(items: number[], ascending: boolean = true): boolean {
    const sorted = [...items].sort((a, b) => ascending ? a - b : b - a);
    return JSON.stringify(items) === JSON.stringify(sorted);
  }
}
```

---

## Phase 2: Implementation Roadmap

### Sprint 1: Core Foundation (Week 1)
**Goal**: Implement basic product browsing and cart functionality

**Tasks:**
1. ✅ Expand `testData.ts` with product and page mappings
2. ✅ Create `ProductsPage.ts` with all locators and methods
3. ✅ Create `CartPage.ts` with all locators and methods
4. ✅ Implement `product.steps.ts` for product interactions
5. ✅ Implement `cart.steps.ts` for cart operations
6. ✅ Create `cartHelpers.ts` utility
7. ✅ Test authentication.feature scenarios
8. ✅ Test product-catalog.feature scenarios
9. ✅ Test shopping-cart.feature basic scenarios

**Deliverables:**
- 2 new page objects
- 2 new step definition files
- 1 utility helper
- ~50 passing test scenarios

### Sprint 2: Checkout & Navigation (Week 2)
**Goal**: Complete checkout flow and navigation testing

**Tasks:**
1. ✅ Create `CheckoutStepOnePage.ts`
2. ✅ Create `CheckoutStepTwoPage.ts`
3. ✅ Create `CheckoutCompletePage.ts`
4. ✅ Create `NavigationMenu.ts` component
5. ✅ Implement `checkout.steps.ts`
6. ✅ Implement `navigation.steps.ts`
7. ✅ Create `priceHelpers.ts` utility
8. ✅ Test checkout.feature scenarios
9. ✅ Test navigation.feature scenarios
10. ✅ Test product-sorting.feature scenarios

**Deliverables:**
- 4 new page objects
- 2 new step definition files
- 1 utility helper
- ~80 passing test scenarios

### Sprint 3: Advanced Testing (Week 3)
**Goal**: Implement E2E, visual, and accessibility tests

**Tasks:**
1. ✅ Create `ProductDetailPage.ts`
2. ✅ Implement `accessibility.steps.ts`
3. ✅ Create `accessibilityHelpers.ts` utility
4. ✅ Implement visual testing steps
5. ✅ Test end-to-end-journeys.feature
6. ✅ Test visual-testing.feature
7. ✅ Test accessibility.feature
8. ✅ Test data-driven.feature

**Deliverables:**
- 1 new page object
- 2 new step definition files
- 1 utility helper
- ~70 passing test scenarios

### Sprint 4: Performance & Security (Week 4)
**Goal**: Complete non-functional testing

**Tasks:**
1. ✅ Implement `performance.steps.ts`
2. ✅ Create `performanceHelpers.ts` utility
3. ✅ Implement security testing steps
4. ✅ Test performance.feature scenarios
5. ✅ Test security.feature scenarios
6. ✅ Test error-handling.feature scenarios
7. ✅ Test cross-browser-responsive.feature scenarios
8. ✅ Full regression test run
9. ✅ Documentation updates
10. ✅ CI/CD pipeline configuration

**Deliverables:**
- 2 new step definition files
- 1 utility helper
- ~50 passing test scenarios
- Complete test suite (250+ scenarios)

---

## Code Reusability Matrix

### Shared Step Definitions (DO NOT DUPLICATE)

| Step Pattern | File | Reusable Across |
|--------------|------|-----------------|
| `Given I am on the {string} page` | common.steps.ts | ALL features |
| `When I click the {string} button` | common.steps.ts | ALL features |
| `When I enter {string} in the {string} field` | common.steps.ts | ALL features |
| `Then I should see {string}` | common.steps.ts | ALL features |
| `Then the current URL should contain {string}` | common.steps.ts | ALL features |
| `When I login as {string}` | examples/login.steps.ts | Authentication, E2E |

### Feature-Specific Steps (NEW)

| Feature Area | Step File | Unique Steps |
|--------------|-----------|--------------|
| Products | product.steps.ts | Add to cart, Sort, View details |
| Cart | cart.steps.ts | Remove from cart, Checkout |
| Checkout | checkout.steps.ts | Fill checkout form, Verify totals |
| Navigation | navigation.steps.ts | Open menu, Navigate menu items |
| Accessibility | accessibility.steps.ts | A11y validations |
| Performance | performance.steps.ts | Timing measurements |

---

## Data Management Strategy

### No Hardcoded Values Rule

**BAD** ❌:
```typescript
await page.fill('[data-test="username"]', 'standard_user');
await page.click('[data-test="login-button"]');
expect(await page.textContent('.error')).toBe('Epic sadface: Sorry, this user has been locked out');
```

**GOOD** ✅:
```typescript
const userData = this.resolveData('valid_user', 'users');
const elementData = this.resolveData('username', 'elements');
const messageData = this.resolveData('error_account_locked', 'messages');

await page.fill(elementData.selector, userData.username);
await page.click(this.resolveData('login', 'elements').selector);
expect(await page.textContent(messageData.selector)).toBe(messageData.text);
```

### Data Layer Hierarchy

```
testData.ts (Single Source of Truth)
    ↓
CustomWorld.resolveData()
    ↓
Page Objects (use resolved data)
    ↓
Step Definitions (call page methods)
    ↓
Feature Files (use placeholders)
```

---

## Quality Gates

### Before Implementation

- [ ] All page objects follow BasePage pattern
- [ ] All selectors use data-test attributes
- [ ] No hardcoded strings in step definitions
- [ ] All test data in testData.ts
- [ ] Step definitions reuse existing when possible

### During Implementation

- [ ] Code review for each page object
- [ ] Unit tests for utility helpers
- [ ] Lint and format all TypeScript files
- [ ] Update TypeScript types as needed
- [ ] Document complex logic with JSDoc

### After Implementation

- [ ] All 250+ scenarios passing
- [ ] Smoke tests complete in <10 minutes
- [ ] Full suite complete in <60 minutes
- [ ] No flaky tests (>95% pass rate)
- [ ] Test coverage report generated

---

## File Structure Summary

```
src/
├── fixtures/
│   ├── testData.ts (EXPANDED - all data mappings)
│   └── world.ts (existing)
├── pages/
│   ├── BasePage.ts (existing)
│   ├── ProductsPage.ts (NEW)
│   ├── ProductDetailPage.ts (NEW)
│   ├── CartPage.ts (NEW)
│   ├── CheckoutStepOnePage.ts (NEW)
│   ├── CheckoutStepTwoPage.ts (NEW)
│   ├── CheckoutCompletePage.ts (NEW)
│   ├── NavigationMenu.ts (NEW)
│   └── examples/
│       └── LoginPage.ts (existing)
├── steps/
│   ├── common.steps.ts (existing - reuse heavily)
│   ├── product.steps.ts (NEW)
│   ├── cart.steps.ts (NEW)
│   ├── checkout.steps.ts (NEW)
│   ├── navigation.steps.ts (NEW)
│   ├── accessibility.steps.ts (NEW)
│   ├── performance.steps.ts (NEW)
│   └── examples/
│       └── login.steps.ts (existing)
└── utils/
    ├── logger.ts (existing)
    ├── waitHelpers.ts (existing)
    ├── cartHelpers.ts (NEW)
    ├── sortHelpers.ts (NEW)
    ├── priceHelpers.ts (NEW)
    ├── accessibilityHelpers.ts (NEW)
    └── performanceHelpers.ts (NEW)
```

---

## Success Metrics

### Coverage Metrics
- ✅ 7/7 pages covered (100%)
- ✅ 6/6 user types tested (100%)
- ✅ 250+ scenarios implemented (100%)
- ✅ All critical paths covered (@smoke)

### Quality Metrics
- ✅ 0 hardcoded values in tests
- ✅ 100% step reusability where applicable
- ✅ <5% code duplication
- ✅ All data externalized to testData.ts

### Performance Metrics
- ✅ Smoke suite: <10 minutes
- ✅ Full suite: <60 minutes
- ✅ Test stability: >95% pass rate
- ✅ Parallel execution supported

---

## Next Actions

1. **Review & Approve Plan**: Stakeholder sign-off
2. **Setup Sprint 1**: Create feature branch, assign tasks
3. **Begin Implementation**: Start with testData.ts expansion
4. **Daily Standups**: Track progress, blockers
5. **End of Sprint Demos**: Show working features
6. **Continuous Integration**: Merge to main after each sprint

---

**Plan Status**: ✅ READY FOR IMPLEMENTATION
**Estimated Duration**: 4 weeks (4 sprints)
**Team Size**: 1-2 automation engineers
**Risk Level**: LOW (following established patterns)

