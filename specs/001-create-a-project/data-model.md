# Data Model: Test Automation Framework

**Feature**: 001-create-a-project  
**Date**: 2025-10-09  
**Status**: Complete

## Overview

This document defines the data structures and entities used throughout the test automation framework. All entities are TypeScript interfaces/types to ensure type safety.

## Core Entities

### 1. Page Object Interface

```typescript
interface IPageObject {
  readonly page: Page;
  readonly url?: string;
  
  navigate(): Promise<void>;
  isLoaded(): Promise<boolean>;
  waitForPageLoad(): Promise<void>;
}
```

**Purpose**: Base contract that all Page Objects must implement  
**Key Fields**:
- `page`: Playwright Page instance for browser interactions
- `url`: Optional page URL for navigation
- `navigate()`: Navigate to the page
- `isLoaded()`: Verify page is fully loaded
- `waitForPageLoad()`: Wait for page-specific loading indicators

### 2. Test Data Mapping

```typescript
interface TestDataMapping {
  users: Record<string, UserData>;
  pages: Record<string, PageData>;
  elements: Record<string, ElementData>;
  [key: string]: Record<string, any>;
}

interface UserData {
  username: string;
  password: string;
  role?: string;
  displayName?: string;
}

interface PageData {
  path: string;
  title: string;
  loadIndicator?: string;
}

interface ElementData {
  selector: string;
  type: 'button' | 'input' | 'link' | 'text';
  label?: string;
}
```

**Purpose**: Centralized test data with placeholder-to-value mappings  
**Validation Rules**:
- All placeholder keys must be unique within their category
- User passwords must meet minimum complexity (if specified)
- Page paths must start with `/`
- Element selectors must be valid CSS or data-testid format

### 3. Environment Configuration

```typescript
interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiUrl?: string;
  browser: BrowserConfig;
  timeouts: TimeoutConfig;
  credentials?: CredentialConfig;
}

interface BrowserConfig {
  defaultBrowser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  viewport: { width: number; height: number };
  slowMo?: number;
}

interface TimeoutConfig {
  default: number;      // Default timeout for actions (ms)
  navigation: number;   // Page navigation timeout (ms)
  assertion: number;    // Assertion timeout (ms)
}

interface CredentialConfig {
  [key: string]: string;  // Key-value pairs from .env
}
```

**Purpose**: Environment-specific settings and configuration  
**Validation Rules**:
- baseUrl must be a valid URL
- All timeout values must be positive integers
- Viewport width/height must be ≥ 320px (minimum mobile size)

### 4. Custom World (Cucumber Context)

```typescript
interface ICustomWorld extends IWorld {
  // Playwright instances
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  
  // Test context
  testData: TestDataMapping;
  config: EnvironmentConfig;
  
  // Helper methods
  getPageObject<T extends IPageObject>(PageClass: new (page: Page) => T): T;
  resolveData(placeholder: string, category: string): any;
  
  // State tracking
  currentUser?: UserData;
  currentPage?: string;
}
```

**Purpose**: Shared context across Cucumber steps  
**Lifecycle**: Created per scenario, disposed after scenario completion  
**Key Fields**:
- Playwright instances are initialized in Before hook
- Test data loaded from mappings
- Helper methods for common operations

### 5. Step Definition Context

```typescript
interface StepContext {
  world: ICustomWorld;
  placeholder: string;
  resolvedValue: any;
}
```

**Purpose**: Type-safe context passed through step definitions  
**Usage**: Enables autocomplete and type checking in step implementations

### 6. Logger Entry

```typescript
interface LogEntry {
  timestamp: Date;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  context?: {
    scenario?: string;
    step?: string;
    url?: string;
    [key: string]: any;
  };
}
```

**Purpose**: Structured logging for observability  
**Validation Rules**:
- Timestamp automatically set to current time
- Context must include scenario name when available

### 7. Test Result

```typescript
interface TestResult {
  scenarioName: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  error?: ErrorInfo;
  attachments: Attachment[];
}

interface ErrorInfo {
  message: string;
  stack?: string;
  screenshot?: string;
  trace?: string;
}

interface Attachment {
  type: 'image/png' | 'video/webm' | 'application/zip';
  path: string;
  description?: string;
}
```

**Purpose**: Capture test execution results for reporting  
**Lifecycle**: Created per scenario, persisted to report files

## Data Relationships

```
CustomWorld (1) ─── contains ──> (1) TestDataMapping
                └── contains ──> (1) EnvironmentConfig
                └── has ──────> (0..1) Browser
                └── has ──────> (0..1) BrowserContext
                └── has ──────> (0..1) Page

TestDataMapping (1) ─── contains ──> (*) UserData
                    └── contains ──> (*) PageData
                    └── contains ──> (*) ElementData

Page (1) ─── used by ──> (*) IPageObject

TestResult (1) ─── contains ──> (0..1) ErrorInfo
               └── contains ──> (*) Attachment
```

## State Management

### Scenario Lifecycle

1. **Before Hook**: 
   - Create CustomWorld instance
   - Load TestDataMapping from files
   - Load EnvironmentConfig based on ENV variable
   - Initialize Browser (shared across scenarios in same worker)
   - Create new BrowserContext (isolated per scenario)
   - Create new Page within context

2. **During Steps**:
   - Steps access `this.page`, `this.testData`, etc.
   - Page Objects instantiated on-demand via `getPageObject()`
   - Data resolved from placeholders via `resolveData()`

3. **After Hook**:
   - Capture screenshot if failed
   - Save trace if failed
   - Close page
   - Close context
   - Log results

### Data Flow

```
.env file + environment JSON 
    ↓
EnvironmentConfig loaded
    ↓
CustomWorld initialized with config
    ↓
Step accesses data via placeholder
    ↓
resolveData() looks up in TestDataMapping
    ↓
Real value used in Page Object method
```

## Validation Rules Summary

### Data Integrity
- All required fields must be present
- Types must match interface definitions
- Foreign keys (placeholders) must reference existing data

### Business Rules
- User placeholders must exist in userMappings before use
- Page URLs must be accessible from baseUrl
- Element selectors must be findable on their respective pages

### Technical Constraints
- All interfaces must be exported from types/index.ts
- No `any` types allowed (use `unknown` with type guards if needed)
- All data files must be valid JSON (for JSON files) or proper TS exports

## File Locations

- **Type Definitions**: `src/types/*.ts`
- **Test Data Mappings**: `src/fixtures/testData.ts`
- **Environment Configs**: `src/config/environments/*.json`
- **Custom World**: `src/fixtures/world.ts`
- **Logger Interface**: `src/utils/logger.ts`

## Extension Points

To add new data types:

1. Define interface in `src/types/`
2. Add to TestDataMapping if it's test data
3. Add to EnvironmentConfig if it's environment-specific
4. Update resolveData() to handle new category
5. Export from `src/types/index.ts`

Example - Adding Product data:
```typescript
// In types/testData.ts
interface ProductData {
  id: string;
  name: string;
  price: number;
}

// In fixtures/testData.ts
export const productMappings: Record<string, ProductData> = {
  'test_product': { id: 'PROD-001', name: 'Test Widget', price: 29.99 }
};

// In world.ts
resolveData(placeholder: string, category: 'product'): ProductData {
  return productMappings[placeholder];
}
```

