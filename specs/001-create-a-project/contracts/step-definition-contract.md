# Step Definition Contract

**Version**: 1.0.0  
**Purpose**: Defines standards for creating reusable Cucumber step definitions

## Step Definition Principles

### 1. Reusability First

Steps must be written with parameters to enable reuse across scenarios.

**❌ Bad - Too Specific**:
```typescript
Given('I login with john@example.com and password123', async function() {
  // Hard-coded values
});
```

**✅ Good - Reusable**:
```typescript
Given('I login as {string}', async function(userType: string) {
  const user = this.testData.users[userType];
  await loginPage.login(user.username, user.password);
});
```

### 2. Placeholder Pattern

Use Cucumber expressions with placeholders that map to test data.

**Supported Placeholder Types**:
- `{string}` - Any string value
- `{int}` - Integer number
- `{float}` - Decimal number
- `{word}` - Single word (no spaces)

**Example**:
```typescript
When('I select {int} items from the {string} category', 
  async function(count: number, category: string) {
    // count = 5, category = "electronics"
  }
);
```

### 3. Step Length Limit

Each step definition must be ≤15 lines of code.

**❌ Bad - Too Long**:
```typescript
When('I complete checkout', async function() {
  await page.click('#cart');
  await page.waitForSelector('#checkout');
  await page.fill('#name', 'Test User');
  await page.fill('#email', 'test@example.com');
  await page.fill('#address', '123 Main St');
  await page.fill('#city', 'Anytown');
  await page.selectOption('#country', 'US');
  await page.fill('#zip', '12345');
  await page.fill('#card', '4111111111111111');
  await page.fill('#cvv', '123');
  await page.click('#submit');
  // TOO LONG - hard to maintain
});
```

**✅ Good - Delegated to Page Object**:
```typescript
When('I complete checkout as {string}', async function(userType: string) {
  const user = this.testData.users[userType];
  const checkoutPage = this.getPageObject(CheckoutPage);
  await checkoutPage.fillShippingInfo(user.shippingInfo);
  await checkoutPage.fillPaymentInfo(user.paymentInfo);
  await checkoutPage.submitOrder();
});
```

## Step Definition Structure

### Given Steps (Setup)

Establish initial state or preconditions.

**Pattern**: `Given [state or context]`

```typescript
Given('I am on the {string} page', async function(pageName: string) {
  const pageUrl = this.testData.pages[pageName].path;
  await this.page.goto(`${this.config.baseUrl}${pageUrl}`);
});

Given('I am logged in as {string}', async function(userType: string) {
  const user = this.testData.users[userType];
  const loginPage = this.getPageObject(LoginPage);
  await loginPage.navigate();
  await loginPage.login(user.username, user.password);
});
```

### When Steps (Actions)

Perform user actions.

**Pattern**: `When I [action]`

```typescript
When('I click the {string} button', async function(buttonName: string) {
  const buttonLocator = this.testData.elements[buttonName].selector;
  await this.page.click(buttonLocator);
});

When('I enter {string} in the {string} field', 
  async function(value: string, fieldName: string) {
    const field = this.testData.elements[fieldName];
    const actualValue = this.resolveData(value, 'general');
    await this.page.fill(field.selector, actualValue);
  }
);
```

### Then Steps (Assertions)

Verify outcomes and expectations.

**Pattern**: `Then [expected result]`

```typescript
Then('I should see the {string} message', async function(messageType: string) {
  const message = this.testData.messages[messageType];
  const isVisible = await this.page.isVisible(`text=${message}`);
  expect(isVisible).toBe(true);
});

Then('the {string} field should contain {string}', 
  async function(fieldName: string, expectedValue: string) {
    const field = this.testData.elements[fieldName];
    const actualValue = await this.page.inputValue(field.selector);
    expect(actualValue).toBe(expectedValue);
  }
);
```

## Custom World Access

All step definitions have access to CustomWorld via `this`:

```typescript
interface ICustomWorld {
  page: Page;
  context: BrowserContext;
  testData: TestDataMapping;
  config: EnvironmentConfig;
  getPageObject<T>(PageClass: new (page: Page) => T): T;
  resolveData(placeholder: string, category: string): any;
}
```

**Usage**:
```typescript
When('I navigate to homepage', async function() {
  const homePage = this.getPageObject(HomePage);
  await homePage.navigate();
});
```

## Data Resolution Pattern

Use `resolveData()` to map placeholders to actual values:

```typescript
When('I login as {string}', async function(userType: string) {
  // userType = "valid_user"
  const userData = this.resolveData(userType, 'users');
  // userData = { username: "test@example.com", password: "Test123!" }
  
  const loginPage = this.getPageObject(LoginPage);
  await loginPage.login(userData.username, userData.password);
});
```

## Step Organization

### File Naming Convention

`[feature-area].steps.ts`

**Examples**:
- `login.steps.ts` - Login-related steps
- `checkout.steps.ts` - Checkout flow steps
- `common.steps.ts` - Shared steps used across features

### Step Grouping

Group related steps in the same file:

```typescript
// login.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';

// Login navigation steps
Given('I am on the login page', async function() { ... });

// Login action steps
When('I login as {string}', async function(userType: string) { ... });
When('I enter credentials for {string}', async function(userType: string) { ... });

// Login verification steps
Then('I should be logged in', async function() { ... });
Then('I should see login error {string}', async function(errorType: string) { ... });
```

## Type Safety

All step parameters must be explicitly typed:

```typescript
// ✅ Good
When('I select {int} items', async function(count: number) {
  // count is number
});

// ❌ Bad
When('I select {int} items', async function(count) {
  // count is any - avoid this
});
```

## Error Messages

Provide context in error messages:

```typescript
Then('I should see {string} on the page', async function(text: string) {
  const isVisible = await this.page.isVisible(`text=${text}`);
  
  if (!isVisible) {
    throw new Error(
      `Expected to see "${text}" on page, but it was not found. ` +
      `Current URL: ${this.page.url()}`
    );
  }
});
```

## Async/Await Requirements

All steps must be async and await Playwright operations:

```typescript
// ✅ Good
When('I click button', async function() {
  await this.page.click('#button');
});

// ❌ Bad - Missing await
When('I click button', async function() {
  this.page.click('#button'); // Will cause race conditions
});
```

## Step Reuse Example

Single step definition used in multiple scenarios:

**Step Definition**:
```typescript
When('I login as {string}', async function(userType: string) {
  const user = this.testData.users[userType];
  const loginPage = this.getPageObject(LoginPage);
  await loginPage.login(user.username, user.password);
});
```

**Feature File - Scenario 1**:
```gherkin
Scenario: Admin accesses dashboard
  When I login as "admin_user"
  Then I should see the admin dashboard
```

**Feature File - Scenario 2**:
```gherkin
Scenario: Regular user views profile
  When I login as "regular_user"
  Then I should see my profile page
```

**Feature File - Scenario 3**:
```gherkin
Scenario: Locked user cannot login
  When I login as "locked_user"
  Then I should see "Account locked" error
```

## Anti-Patterns to Avoid

### ❌ 1. Hard-coded values
```typescript
When('I login', async function() {
  await page.fill('#username', 'hardcoded@example.com'); // NO
});
```

### ❌ 2. Direct Playwright calls
```typescript
Then('I see welcome message', async function() {
  await this.page.waitForSelector('#welcome'); // Should use Page Object
});
```

### ❌ 3. Shared mutable state
```typescript
let globalUser; // NO - use this.currentUser in CustomWorld
When('I set user', async function() {
  globalUser = 'test'; // Creates race conditions in parallel runs
});
```

### ❌ 4. Overly specific steps
```typescript
Given('I login with john@example.com password Test123!', 
  async function() { ... }
); // Not reusable
```

## Best Practices

### ✅ 1. Use parameter types
```typescript
defineParameterType({
  name: 'user',
  regexp: /valid_user|admin_user|locked_user/,
  transformer: (s) => testData.users[s]
});

When('I login as {user}', async function(user: UserData) {
  // user is already resolved UserData object
});
```

### ✅ 2. Keep steps atomic
Each step should do ONE thing and be combinable.

### ✅ 3. Use descriptive names
Step text should clearly describe what happens.

### ✅ 4. Leverage Page Objects
Delegate complex logic to Page Object methods.

## Testing Step Definitions

Optional unit tests for complex steps:

```typescript
// tests/unit/steps/login.steps.test.ts
describe('Login Steps', () => {
  it('should resolve user data correctly', () => {
    const userType = 'valid_user';
    const userData = resolveData(userType, 'users');
    expect(userData).toHaveProperty('username');
    expect(userData).toHaveProperty('password');
  });
});
```

## Documentation Requirements

Each step file should have a header comment:

```typescript
/**
 * Login Step Definitions
 * 
 * Reusable steps for login functionality across all features.
 * 
 * Supported user types: valid_user, admin_user, locked_user
 * See src/fixtures/testData.ts for user mappings.
 */

import { Given, When, Then } from '@cucumber/cucumber';
// ... steps ...
```
# Page Object Contract

**Version**: 1.0.0  
**Purpose**: Defines the standard interface that all Page Object classes must implement

## IPageObject Interface

All Page Object classes must implement this interface to ensure consistency and type safety.

### Contract Definition

```typescript
interface IPageObject {
  readonly page: Page;
  readonly url?: string;
  
  navigate(): Promise<void>;
  isLoaded(): Promise<boolean>;
  waitForPageLoad(): Promise<void>;
}
```

### Method Specifications

#### `navigate(): Promise<void>`

**Purpose**: Navigate browser to the page  
**Preconditions**: Page instance must be initialized  
**Postconditions**: Browser navigated to page URL, page load complete  
**Throws**: Error if navigation fails or times out

**Usage**:
```typescript
await loginPage.navigate();
```

#### `isLoaded(): Promise<boolean>`

**Purpose**: Check if page is fully loaded  
**Returns**: `true` if page loaded successfully, `false` otherwise  
**Does not throw**: Safe to call, returns boolean

**Usage**:
```typescript
const loaded = await loginPage.isLoaded();
if (!loaded) {
  throw new Error('Page failed to load');
}
```

#### `waitForPageLoad(): Promise<void>`

**Purpose**: Wait for page-specific loading indicators  
**Postconditions**: All page elements ready for interaction  
**Throws**: Error if page doesn't load within timeout

**Usage**:
```typescript
await loginPage.navigate();
await loginPage.waitForPageLoad();
```

## BasePage Implementation

All page objects should extend BasePage which provides default implementations.

```typescript
abstract class BasePage implements IPageObject {
  constructor(public readonly page: Page, public readonly url?: string) {}
  
  async navigate(): Promise<void> {
    if (!this.url) throw new Error('Page URL not defined');
    await this.page.goto(this.url);
    await this.waitForPageLoad();
  }
  
  async isLoaded(): Promise<boolean> {
    // Default: check if page.url() matches expected
    if (!this.url) return true;
    return this.page.url().includes(this.url);
  }
  
  async waitForPageLoad(): Promise<void> {
    // Default: wait for network idle
    await this.page.waitForLoadState('networkidle');
  }
}
```

## Page Object Method Patterns

### 1. Action Methods

Methods that perform user actions (click, type, select)

**Pattern**:
```typescript
async methodName(param: Type): Promise<void | PageObject>
```

**Example**:
```typescript
async clickLoginButton(): Promise<void> {
  await this.page.click(this.locators.loginButton);
}

async login(username: string, password: string): Promise<DashboardPage> {
  await this.fillUsername(username);
  await this.fillPassword(password);
  await this.clickLoginButton();
  return new DashboardPage(this.page);
}
```

### 2. Query Methods

Methods that retrieve information from the page

**Pattern**:
```typescript
async getMethodName(): Promise<ReturnType>
async isMethodName(): Promise<boolean>
async hasMethodName(): Promise<boolean>
```

**Example**:
```typescript
async getErrorMessage(): Promise<string> {
  return await this.page.textContent(this.locators.errorMessage);
}

async isLoggedIn(): Promise<boolean> {
  return await this.page.isVisible(this.locators.userMenu);
}
```

### 3. Wait Methods

Methods that wait for specific conditions

**Pattern**:
```typescript
async waitForMethodName(): Promise<void>
```

**Example**:
```typescript
async waitForSuccessMessage(): Promise<void> {
  await this.page.waitForSelector(this.locators.successMessage, {
    state: 'visible',
    timeout: 5000
  });
}
```

## Locator Management

### Locator Storage

All locators must be stored as private readonly properties:

```typescript
class LoginPage extends BasePage {
  private readonly locators = {
    usernameInput: '[data-testid="login-username"]',
    passwordInput: '[data-testid="login-password"]',
    submitButton: '[data-testid="login-submit"]',
    errorMessage: '[data-testid="login-error"]'
  } as const;
}
```

### Locator Strategy Priority

1. **data-testid** (preferred): `[data-testid="element-id"]`
2. **Stable ID**: `#unique-id`
3. **Stable class**: `.unique-class-name`
4. **Text content**: `text=Button Label` (use sparingly)
5. **XPath**: Only as last resort

## Error Handling Contract

All page object methods should:

1. Let Playwright errors bubble up (don't catch silently)
2. Add context to errors when helpful
3. Use descriptive error messages

**Example**:
```typescript
async login(username: string, password: string): Promise<void> {
  try {
    await this.page.fill(this.locators.usernameInput, username);
  } catch (error) {
    throw new Error(`Failed to fill username field: ${error.message}`);
  }
}
```

## Type Safety Requirements

1. All methods must have explicit return types
2. No use of `any` type
3. Use TypeScript strict mode
4. Generic types for reusable methods

**Example**:
```typescript
async selectDropdownOption<T extends string>(
  locator: string, 
  value: T
): Promise<void> {
  await this.page.selectOption(locator, value);
}
```

## Fluent Interface Pattern

Page objects can return other page objects for method chaining:

```typescript
class LoginPage extends BasePage {
  async loginAs(username: string, password: string): Promise<DashboardPage> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.submit();
    return new DashboardPage(this.page);
  }
}

// Usage in step definition
const dashboardPage = await loginPage.loginAs('user', 'pass');
await dashboardPage.verifyWelcomeMessage();
```

## Testing Contract Compliance

To verify a page object follows the contract:

```typescript
// Example test (optional - for framework maintainers)
describe('LoginPage Contract', () => {
  it('should implement IPageObject', () => {
    const page = {} as Page;
    const loginPage = new LoginPage(page);
    
    expect(loginPage).toHaveProperty('page');
    expect(loginPage).toHaveProperty('navigate');
    expect(loginPage).toHaveProperty('isLoaded');
    expect(loginPage).toHaveProperty('waitForPageLoad');
  });
});
```

## Migration Path

When adding new requirements to the contract:

1. Update interface in types/pageObjects.ts
2. Update BasePage implementation
3. Mark old pattern as deprecated with @deprecated
4. Provide at least one minor version before removing
5. Document in CHANGELOG.md

## Examples

See implementation examples in:
- `src/pages/BasePage.ts` - Base implementation
- `src/pages/examples/LoginPage.ts` - Complete example page object

