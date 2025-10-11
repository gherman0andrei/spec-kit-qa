# Research & Technical Decisions

## Overview
This document captures all technical research, decisions, and rationale for implementing the SauceDemo comprehensive test suite.

---

## Research Phase Findings

### 1. SauceDemo Application Analysis

**Research Task**: Understand SauceDemo application structure and patterns

**Findings**:
- Application uses consistent `data-test` attributes for all interactive elements
- 6 distinct user types with different behaviors (standard, locked, problem, performance_glitch, error, visual)
- 7 main pages in the application flow
- All products use slugified names in selectors (e.g., "Sauce Labs Backpack" → "sauce-labs-backpack")
- Prices include tax calculation (8% tax rate)
- Cart state is session-based (cleared on logout)

**Decision**: Use data-test attributes as primary selector strategy
**Rationale**: Most reliable and maintainable approach, already established pattern in codebase

---

### 2. Page Object Model Best Practices

**Research Task**: Find best practices for POM in Playwright + TypeScript

**Findings**:
- Single Responsibility Principle: Each page object represents one page
- Encapsulation: Locators should be private, methods public
- Abstraction: High-level methods that represent user actions
- Reusability: Common functionality in BasePage
- Type Safety: Use TypeScript interfaces and types

**Decision**: Extend existing BasePage pattern with strict typing
**Rationale**: 
- Already established in project (LoginPage.ts example)
- Provides consistency and maintainability
- TypeScript compiler catches errors early

**Alternatives Considered**:
- Screenplay Pattern: Too complex for this project size
- Direct Playwright calls in steps: Violates DRY, harder to maintain

---

### 3. Test Data Management Patterns

**Research Task**: Best practices for test data in BDD frameworks

**Findings**:
- External data files (JSON, YAML, TypeScript) preferred over hardcoding
- Environment variables for sensitive/environment-specific data
- Mapping/dictionary pattern for placeholder resolution
- Type-safe data access with TypeScript

**Decision**: Expand existing testData.ts with comprehensive mappings
**Rationale**:
- Already established pattern in project
- Type-safe with TypeScript
- Single source of truth
- Easy to maintain and update
- Supports environment variables via dotenv

**Implementation Pattern**:
```typescript
export const productMappings = {
  'Sauce Labs Backpack': {
    id: 4,
    name: 'Sauce Labs Backpack',
    price: 29.99,
    selector: '[data-test="add-to-cart-sauce-labs-backpack"]',
  },
};

// Usage in steps:
const product = testDataMapping.products['Sauce Labs Backpack'];
await page.click(product.selector);
```

---

### 4. Step Definition Reusability

**Research Task**: Patterns for reusable Cucumber step definitions

**Findings**:
- Generic steps should be in common file
- Feature-specific steps should be separate
- Avoid step duplication (causes Cucumber conflicts)
- Use regular expressions for flexible matching
- Parameters enable step reusability

**Decision**: Heavy reuse of common.steps.ts, create specialized steps only when needed
**Rationale**:
- Prevents "Duplicate step definition" errors
- Maintains single source of truth for common actions
- Reduces maintenance burden
- Follows DRY principle

**Reuse Strategy**:
- ✅ Navigation: Use existing `Given I am on the {string} page`
- ✅ Input: Use existing `When I enter {string} in the {string} field`
- ✅ Clicks: Use existing `When I click the {string} button`
- ❌ Product-specific: Create new `When I add {string} to cart`
- ❌ Cart validation: Create new `Then the cart badge should show {string}`

---

### 5. Accessibility Testing with Playwright

**Research Task**: Best practices for automated accessibility testing

**Findings**:
- Playwright has built-in accessibility testing capabilities
- axe-core integration recommended for comprehensive checks
- Focus on keyboard navigation, ARIA attributes, contrast
- Screen reader text validation possible via accessibility tree

**Decision**: Create accessibilityHelpers.ts with Playwright accessibility API
**Rationale**:
- Native Playwright support (no external dependencies initially)
- Can enhance with axe-core later if needed
- Covers WCAG 2.1 Level AA requirements

**Example Implementation**:
```typescript
export class AccessibilityHelpers {
  static async checkKeyboardNavigation(page: Page): Promise<boolean> {
    // Tab through elements and verify focus
  }
  
  static async checkAriaLabels(page: Page, selector: string): Promise<boolean> {
    const element = page.locator(selector);
    const ariaLabel = await element.getAttribute('aria-label');
    return !!ariaLabel;
  }
}
```

---

### 6. Performance Testing Patterns

**Research Task**: Performance testing patterns in Playwright

**Findings**:
- Playwright has Performance API for metrics
- Web Vitals (LCP, FID, CLS) measurable via JavaScript
- Network timing via HAR files
- Custom timing measurements possible

**Decision**: Create performanceHelpers.ts with custom metrics
**Rationale**:
- Measure real user experience metrics
- Track performance regression
- Identify bottlenecks early

**Metrics to Capture**:
- Page load time (DOMContentLoaded, networkidle)
- Time to Interactive (TTI)
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Action response times (add to cart, checkout)

---

### 7. Cross-Browser Testing Strategy

**Research Task**: Cross-browser testing best practices

**Findings**:
- Playwright supports Chromium, Firefox, WebKit
- Browser-specific quirks minimal with modern browsers
- Mobile viewports via device emulation
- Parallel execution reduces runtime

**Decision**: Use Playwright's built-in browser support with parallel execution
**Rationale**:
- Already configured in playwright.config.ts
- No additional tools needed
- Fast execution with parallelization
- Consistent API across browsers

**Browser Matrix**:
- Chromium (latest) - Primary
- Firefox (latest) - Secondary
- WebKit (latest) - Secondary
- Mobile Chrome (emulated)
- Mobile Safari (emulated)

---

### 8. Error Handling & Resilience

**Research Task**: Patterns for handling flaky tests

**Findings**:
- Auto-waiting in Playwright reduces flakiness
- Explicit waits for dynamic content
- Retry mechanisms for network-dependent tests
- Screenshots on failure for debugging

**Decision**: Use BasePage wait helpers + smart retry logic
**Rationale**:
- Playwright auto-waits for most actions
- Custom waitForElement for special cases
- Retry at test level (Cucumber retry) not action level
- Screenshots already configured in project

**Wait Strategy**:
```typescript
// Implicit waits (Playwright default)
await page.click(selector); // Auto-waits for element

// Explicit waits (when needed)
await page.waitForSelector(selector, { state: 'visible', timeout: 5000 });

// Custom waits (BasePage)
await this.waitForElement(selector, 10000);
```

---

### 9. Test Data for Different User Types

**Research Task**: Handling multiple user personas in tests

**Findings**:
- SauceDemo has 6 user types with different behaviors
- problem_user shows broken images
- performance_glitch_user has artificial delays
- visual_user has CSS issues
- locked_out_user cannot login

**Decision**: Map all user types in testData.ts with metadata
**Rationale**:
- Document expected behavior per user
- Enable user-specific assertions
- Support data-driven testing

**User Type Mapping**:
```typescript
export const userMappings = {
  valid_user: {
    username: 'standard_user',
    password: 'secret_sauce',
    canLogin: true,
    expectedBehavior: 'normal',
  },
  problem_user: {
    username: 'problem_user',
    password: 'secret_sauce',
    canLogin: true,
    expectedBehavior: 'broken_images',
    issues: ['Images may not load correctly'],
  },
  locked_user: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    canLogin: false,
    expectedError: 'Epic sadface: Sorry, this user has been locked out',
  },
};
```

---

### 10. Price Calculation Logic

**Research Task**: Understand SauceDemo pricing and tax calculation

**Findings** (from browser inspection):
- Item prices are fixed (e.g., Backpack: $29.99, Bike Light: $9.99)
- Tax rate: 8% (0.08)
- Tax calculation: subtotal * 0.08, rounded to 2 decimals
- Total = Item total + Tax

**Decision**: Create priceHelpers.ts with exact calculation logic
**Rationale**:
- Consistent price validation across tests
- Reusable calculation functions
- Easy to update if tax rate changes

**Example**:
```typescript
export class PriceHelpers {
  static readonly TAX_RATE = 0.08;
  
  static calculateSubtotal(prices: number[]): number {
    return prices.reduce((sum, price) => sum + price, 0);
  }
  
  static calculateTax(subtotal: number): number {
    return parseFloat((subtotal * this.TAX_RATE).toFixed(2));
  }
  
  static calculateTotal(subtotal: number, tax: number): number {
    return parseFloat((subtotal + tax).toFixed(2));
  }
}
```

---

## Technology Stack Summary

### Core Technologies
- **Playwright**: v1.40+ - Browser automation
- **TypeScript**: v5.0+ - Type safety
- **Cucumber**: v10.0+ - BDD framework
- **Node.js**: v18+ - Runtime environment

### Testing Utilities
- **@playwright/test**: Assertions and expect
- **dotenv**: Environment variable management
- **Winston/Custom Logger**: Test logging

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Husky**: Pre-commit hooks (if configured)

---

## Architecture Decisions

### Layered Architecture

```
┌─────────────────────────────────┐
│   Feature Files (Gherkin)       │  ← Business-readable specs
└─────────────┬───────────────────┘
              │
┌─────────────▼───────────────────┐
│   Step Definitions (TypeScript) │  ← Glue code
└─────────────┬───────────────────┘
              │
┌─────────────▼───────────────────┐
│   Page Objects (POM)            │  ← UI abstraction
└─────────────┬───────────────────┘
              │
┌─────────────▼───────────────────┐
│   Playwright API                │  ← Browser automation
└─────────────────────────────────┘
```

**Benefits**:
- Clear separation of concerns
- Easy to maintain and update
- Reusable components
- Testable in isolation

---

## Risk Mitigation

### Identified Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Flaky tests | High | Use Playwright auto-waiting, explicit waits, retry logic |
| Maintenance burden | Medium | DRY principle, reusable steps, POM pattern |
| Data coupling | Medium | External testData.ts, no hardcoded values |
| Browser differences | Low | Parallel cross-browser testing, consistent Playwright API |
| Test execution time | Medium | Parallel execution, smoke test subset, efficient selectors |
| Team knowledge | Low | Comprehensive documentation, code comments, examples |

---

## Future Enhancements

### Phase 2 (Post-MVP)
1. **Visual Regression**: Integrate Percy or Playwright screenshot comparison
2. **API Testing**: Add API contract tests for backend validation
3. **Advanced A11y**: Integrate axe-core for deeper accessibility checks
4. **Performance Monitoring**: Add lighthouse integration for Core Web Vitals
5. **Test Data Factory**: Dynamic test data generation with Faker.js
6. **Parallel Optimization**: Further optimize parallel execution strategies

---

## References

### Documentation
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [Page Object Model Pattern](https://martinfowler.com/bliki/PageObject.html)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### Code Examples
- Existing project: `src/pages/examples/LoginPage.ts`
- Existing project: `src/steps/common.steps.ts`
- Existing project: `src/fixtures/testData.ts`

---

**Document Status**: ✅ COMPLETE
**Last Updated**: January 11, 2025
**Next Step**: Begin Sprint 1 implementation

