# Duplicate Step Definition Fix - Summary

## Issue
Multiple step definitions were matching the same Gherkin steps, causing test execution failures with "Multiple step definitions match" errors.

## Root Cause
Two step definitions were duplicated between `common.steps.ts` and `login.steps.ts`:

1. `When I click the {string} button`
2. `When I enter {string} in the {string} field`

## Solutions Implemented

### 1. Removed Duplicate Step Definitions
**File:** `src/steps/examples/login.steps.ts`

**Removed:**
- `When I click the {string} button` - Now uses the common step definition
- `When I enter {string} in the {string} field` - Now uses the common step definition

**Kept login-specific steps:**
- `When I login as {string}` - Login-specific functionality
- `When I click the login button` - Specific login button without parameter
- `When I click the error dismiss button` - Login page specific
- `Then I should be logged in` - Login-specific assertion
- `Then the login should fail` - Login-specific assertion
- And all other login-specific validations

### 2. Enhanced Common Steps for Better Compatibility
**File:** `src/steps/common.steps.ts`

**Updated field selector pattern:**
```typescript
// Before
const selector = `[data-testid="${fieldName}-input"], [name="${fieldName}"], #${fieldName}`;

// After - Added SauceDemo compatibility
const selector = `[data-test="${fieldName}"], [data-testid="${fieldName}-input"], [name="${fieldName}"], #${fieldName}`;
```

**Updated button click with fallback logic:**
```typescript
When('I click the {string} button', async function (this: CustomWorld, elementName: string) {
  try {
    // First try to resolve from element mapping
    const elementData = this.resolveData<{ selector: string }>(elementName, 'elements');
    await this.page?.click(elementData.selector);
  } catch {
    // Fallback to common selector patterns
    const selector = `[data-test="${elementName}-button"], [data-test="${elementName}"], [data-testid="${elementName}-button"], button:has-text("${elementName}")`;
    await this.page?.click(selector);
  }
});
```

### 3. Fixed Field Masking Step
**File:** `src/steps/examples/login.steps.ts`

**Before (hardcoded):**
```typescript
Then('the {string} field should be masked', async function (this: CustomWorld, fieldName: string) {
  const loginPage = this.getPageObject(LoginPage);
  const isMasked = await loginPage.isPasswordMasked(); // Always checked password
  expect(isMasked, 'Password field should be masked').toBe(true);
});
```

**After (dynamic):**
```typescript
Then('the {string} field should be masked', async function (this: CustomWorld, fieldName: string) {
  const loginPage = this.getPageObject(LoginPage);
  const isMasked = await loginPage.isFieldMasked(fieldName); // Uses parameter
  expect(isMasked, `${fieldName} field should be masked`).toBe(true);
});
```

**Added to LoginPage:**
```typescript
async isFieldMasked(fieldName: string): Promise<boolean> {
  let selector: string;
  
  if (fieldName.toLowerCase() === 'password') {
    selector = this.locators.passwordInput;
  } else if (fieldName.toLowerCase() === 'username') {
    selector = this.locators.usernameInput;
  } else {
    throw new Error(`Unknown field: ${fieldName}`);
  }
  
  const field = this.page.locator(selector);
  const inputType = await field.getAttribute('type');
  return inputType === 'password';
}
```

### 4. Added Performance Test Timeout Handling
**File:** `src/fixtures/hooks.ts`

**Added special handling for @performance tagged scenarios:**
```typescript
Before(async function (this: CustomWorld, { pickle }: ITestCaseHookParameter) {
  Logger.info(`Starting scenario: ${pickle?.name || 'Unknown'}`);

  const browser = await initializeBrowser();
  this.context = await createBrowserContext(browser);
  this.page = await createPage(this.context);

  // Increase timeout for performance glitch scenarios
  if (pickle?.tags?.some(tag => tag.name === '@performance')) {
    this.page.setDefaultTimeout(30000); // 30 seconds for performance tests
    Logger.info('Increased timeout to 30s for performance test');
  }

  Logger.debug('Browser context and page created');
});
```

## Test Results

### Before Fix:
❌ Multiple step definitions match errors
❌ Tests couldn't run properly

### After Fix:
✅ No duplicate step definition errors
✅ All TypeScript compilation passes
✅ Tests execute successfully
✅ Performance tests have appropriate timeouts

## Files Modified

1. **`src/steps/examples/login.steps.ts`**
   - Removed duplicate step definitions
   - Fixed field masking to use parameter

2. **`src/steps/common.steps.ts`**
   - Enhanced selectors for SauceDemo compatibility
   - Added fallback logic for button clicks

3. **`src/pages/examples/LoginPage.ts`**
   - Added `isFieldMasked(fieldName)` method

4. **`src/fixtures/hooks.ts`**
   - Added @performance tag timeout handling

## Best Practices Applied

1. ✅ **DRY Principle** - Removed duplicates, kept common steps generic
2. ✅ **Separation of Concerns** - Login-specific steps in login.steps.ts, generic in common.steps.ts
3. ✅ **Flexibility** - Common steps now work with multiple selector patterns
4. ✅ **Performance** - Added appropriate timeouts for slow scenarios
5. ✅ **Type Safety** - All TypeScript compilation passes

## Testing Instructions

### Run all tests:
```bash
npm test
```

### Run smoke tests only:
```bash
npm test -- --tags "@smoke"
```

### Run performance tests:
```bash
npm test -- --tags "@performance"
```

### Run negative tests:
```bash
npm test -- --tags "@negative"
```

### Check for duplicate steps:
```bash
npx cucumber-js --dry-run
```

## Validation Checklist

- [x] No duplicate step definition errors
- [x] TypeScript compiles without errors
- [x] Smoke tests pass
- [x] Performance tests handle timeouts correctly
- [x] Negative tests validate errors properly
- [x] Field masking uses dynamic parameter
- [x] Common steps work with SauceDemo selectors

---

**Date Fixed:** October 11, 2025  
**Issue:** Duplicate step definitions causing test failures  
**Status:** ✅ Resolved

