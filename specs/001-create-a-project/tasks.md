---
description: "Task list for Test Automation Framework implementation"
---

# Tasks: Reusable Test Automation Framework with Playwright, TypeScript & Cucumber

**Input**: Design documents from `/specs/001-create-a-project/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- Test automation project structure
- Paths: `features/`, `src/pages/`, `src/steps/`, `src/fixtures/`, `src/utils/`, `src/types/`, `src/config/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 [P] Create root directory structure: `features/examples/`, `src/{pages,steps,fixtures,utils,types,config}/`, `test-results/`, `screenshots/`, `videos/`, `reports/` ✅ COMPLETE
- [x] T002 [P] Initialize package.json with dependencies: @playwright/test ^1.40.0, @cucumber/cucumber ^10.0.0, typescript ^5.0.0, dotenv ^16.0.0 ✅ COMPLETE
- [x] T003 [P] Create tsconfig.json with strict mode enabled (strict: true, noImplicitAny: true) ✅ COMPLETE
- [x] T004 [P] Create playwright.config.ts with multi-browser support (chromium, firefox, webkit) ✅ COMPLETE
- [x] T005 [P] Create cucumber.config.js with parallel execution configuration ✅ COMPLETE
- [x] T006 [P] Create .env.example template with ENV, BASE_URL, BROWSER, HEADLESS variables ✅ COMPLETE
- [x] T007 [P] Create .eslintrc.js with TypeScript rules and max-lines-per-function: 15 ✅ COMPLETE
- [x] T008 [P] Create .prettierrc for code formatting ✅ COMPLETE
- [x] T009 [P] Create .gitignore (exclude node_modules/, .env, test-results/, screenshots/, videos/) ✅ COMPLETE
- [x] T010 [P] Create README.md with framework documentation and usage instructions ✅ COMPLETE

**Checkpoint**: Basic project structure and configuration complete ✅ PHASE 1 COMPLETE

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T011 [P] Create src/types/pageObjects.ts: Define IPageObject interface with navigate(), isLoaded(), waitForPageLoad() ✅ COMPLETE
- [x] T012 [P] Create src/types/testData.ts: Define UserData, PageData, ElementData, MessageData, TestDataMapping interfaces ✅ COMPLETE
- [x] T013 [P] Create src/types/config.ts: Define EnvironmentConfig, BrowserConfig, TimeoutConfig, LogEntry interfaces ✅ COMPLETE
- [x] T014 Create src/types/index.ts: Export all types and re-export Playwright types (Page, BrowserContext, Browser) ✅ COMPLETE
- [x] T015 [P] Create src/utils/envConfig.ts: Implement loadEnvironmentConfig() to load env-specific configs from JSON files ✅ COMPLETE
- [x] T016 [P] Create src/utils/logger.ts: Implement Logger class with info(), warn(), error(), debug() methods and color-coded output ✅ COMPLETE
- [x] T017 [P] Create src/utils/waitHelpers.ts: Implement waitForVisible(), waitForHidden(), waitForNetworkIdle(), retryAction() ✅ COMPLETE
- [x] T018 [P] Create src/utils/assertions.ts: Implement assertVisible(), assertHidden(), assertElementText(), assertUrlContains() ✅ COMPLETE
- [x] T019 Create src/config/browsers.json: Browser-specific settings (viewport, headless, args) for chromium/firefox/webkit ✅ COMPLETE
- [x] T020 [P] Create src/config/environments/dev.json: Dev environment config (baseUrl, apiUrl, timeouts) ✅ COMPLETE
- [x] T021 [P] Create src/config/environments/staging.json: Staging environment config ✅ COMPLETE
- [x] T022 [P] Create src/config/environments/production.json: Production environment config ✅ COMPLETE
- [x] T023 Create src/fixtures/browserContext.ts: Implement initializeBrowser(), createBrowserContext(), createPage(), closeBrowser() ✅ COMPLETE
- [x] T024 Create src/pages/BasePage.ts: Implement abstract BasePage class with IPageObject methods and protected helpers ✅ COMPLETE

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel ✅ PHASE 2 COMPLETE

---

## Phase 3: User Story 1 - Create Test Scenarios Using Gherkin (Priority: P1) 🎯 MVP

**Goal**: Enable QA engineers to write business-readable test scenarios in Cucumber feature files

**Independent Test**: Create a .feature file with Given/When/Then scenarios, verify Cucumber recognizes it and stakeholders can read it

### Implementation Tasks for User Story 1

- [x] T025 [P] [US1] Create features/examples/login.feature: Example feature file with Background, @smoke tag, and multiple scenarios ✅ COMPLETE
- [x] T026 [P] [US1] Add Scenario Outline example in login.feature demonstrating data-driven testing with Examples table ✅ COMPLETE
- [x] T027 [US1] Create src/fixtures/world.ts: Implement CustomWorld class extending Cucumber World with page, context, browser, testData, config properties ✅ COMPLETE
- [x] T028 [US1] Add getPageObject<T>() method to CustomWorld for instantiating Page Objects ✅ COMPLETE
- [x] T029 [US1] Add resolveData() method to CustomWorld for placeholder-to-value resolution ✅ COMPLETE
- [x] T030 [P] [US1] Create src/fixtures/hooks.ts: Implement BeforeAll hook to initialize shared browser ✅ COMPLETE
- [x] T031 [US1] Implement Before hook in hooks.ts to create isolated browser context and page per scenario ✅ COMPLETE
- [x] T032 [US1] Implement After hook in hooks.ts to capture screenshots/videos/traces on failure and cleanup ✅ COMPLETE
- [x] T033 [US1] Implement AfterAll hook in hooks.ts to close browser and log summary ✅ COMPLETE
- [x] T034 [US1] Add setWorldConstructor(CustomWorld) in hooks.ts to register custom World ✅ COMPLETE

**Checkpoint US1**: Feature files can be created and Cucumber framework executes scenarios ✅ PHASE 3 COMPLETE

---

## Phase 4: User Story 2 - Implement Reusable Step Definitions with Placeholders (Priority: P1)

**Goal**: Create parameterized step definitions that can be reused across scenarios with different data

**Independent Test**: Create one step with placeholders, use it in 5+ scenarios with different values, verify all execute correctly

### Implementation Tasks for User Story 2

- [x] T035 [P] [US2] Create src/fixtures/testData.ts: Define userMappings with valid_user, admin_user, locked_user (use env vars for credentials) ✅ COMPLETE
- [x] T036 [P] [US2] Add pageMappings to testData.ts: home, login, dashboard pages with paths and titles ✅ COMPLETE
- [x] T037 [P] [US2] Add elementMappings to testData.ts: submit, cancel buttons with data-testid selectors ✅ COMPLETE
- [x] T038 [P] [US2] Add messageMappings to testData.ts: success_login, error_invalid_credentials, error_account_locked messages ✅ COMPLETE
- [x] T039 [US2] Export testDataMapping object combining all mappings in testData.ts ✅ COMPLETE
- [x] T040 [P] Create src/steps/common.steps.ts: Implement "I am on the {string} page" Given step with page mapping resolution ✅ COMPLETE
- [x] T041 [P] [US2] Add "I navigate to {string}" Given step to common.steps.ts ✅ COMPLETE
- [x] T042 [P] [US2] Add "I click the {string} button" When step using element mappings ✅ COMPLETE
- [x] T043 [P] [US2] Add "I enter {string} in the {string} field" When step for form inputs ✅ COMPLETE
- [x] T044 [P] [US2] Add "I select {string} from {string} dropdown" When step for dropdowns ✅ COMPLETE
- [x] T045 [P] [US2] Add "I should see the page title {string}" Then step for title assertions ✅ COMPLETE
- [x] T046 [P] [US2] Add "I should see {string} on the page" Then step for text visibility ✅ COMPLETE
- [x] T047 [P] [US2] Add "I should see the {string} message" Then step using message mappings ✅ COMPLETE
- [x] T048 [P] [US2] Add "the current URL should contain {string}" Then step for URL validation ✅ COMPLETE
- [x] T049 [P] [US2] Add "the {string} element should be visible" Then step for element visibility ✅ COMPLETE
- [x] T050 [P] [US2] Add wait steps: "I wait for {int} seconds", "I wait for {string} to be visible" ✅ COMPLETE

**Checkpoint US2**: Reusable parameterized steps available for use in any scenario ✅ PHASE 4 COMPLETE

---

## Phase 5: User Story 3 - Interact with UI Using Page Object Model (Priority: P1)

**Goal**: Encapsulate all UI interactions in Page Object classes for maintainability

**Independent Test**: Create a Page Object, use it in tests, change a locator, verify all tests still work without test code changes

### Implementation Tasks for User Story 3

- [x] T051 [P] [US3] Create src/pages/examples/LoginPage.ts: Define LoginPage class extending BasePage ✅ COMPLETE
- [x] T052 [US3] Add private readonly locators object in LoginPage with data-testid selectors for username, password, submit, error, success ✅ COMPLETE
- [x] T053 [US3] Implement constructor in LoginPage calling super(page, '/login') ✅ COMPLETE
- [x] T054 [US3] Override waitForPageLoad() in LoginPage to wait for username input visibility ✅ COMPLETE
- [x] T055 [P] [US3] Implement fillUsername(username: string) method in LoginPage ✅ COMPLETE
- [x] T056 [P] [US3] Implement fillPassword(password: string) method in LoginPage ✅ COMPLETE
- [x] T057 [P] [US3] Implement clickLoginButton() method in LoginPage ✅ COMPLETE
- [x] T058 [US3] Implement login(username: string, password: string) method combining fill + click actions ✅ COMPLETE
- [x] T059 [P] [US3] Implement getErrorMessage() method in LoginPage returning error text ✅ COMPLETE
- [x] T060 [P] [US3] Implement isErrorDisplayed() method in LoginPage returning boolean ✅ COMPLETE
- [x] T061 [P] [US3] Implement isLoginSuccessful() method in LoginPage checking success message ✅ COMPLETE
- [x] T062 [P] [US3] Create src/steps/examples/login.steps.ts: Implement "I login as {string}" When step using LoginPage ✅ COMPLETE
- [x] T063 [P] [US3] Add "I enter credentials for {string}" When step to login.steps.ts ✅ COMPLETE
- [x] T064 [P] [US3] Add "I click the login button" When step to login.steps.ts ✅ COMPLETE
- [x] T065 [P] [US3] Add "I should be logged in" Then step to login.steps.ts ✅ COMPLETE
- [x] T066 [P] [US3] Add "I should see login error {string}" Then step to login.steps.ts ✅ COMPLETE
- [x] T067 [P] [US3] Add "the login should fail" Then step to login.steps.ts ✅ COMPLETE

**Checkpoint US3**: Page Object Model pattern implemented, all UI interactions abstracted ✅ PHASE 5 COMPLETE

---

## Phase 6: User Story 4 - Configure Environment-Specific Test Execution (Priority: P2)

**Goal**: Enable running same test suite against different environments via environment variables

**Independent Test**: Run same test with ENV=dev, ENV=staging, ENV=production and verify each connects to correct URL

### Implementation Tasks for User Story 4

- [x] T068 [US4] Update src/utils/envConfig.ts: Add getConfig(key, defaultValue) helper function ✅ COMPLETE
- [x] T069 [US4] Enhance loadEnvironmentConfig() to read ENV variable and load corresponding JSON from src/config/environments/ ✅ COMPLETE
- [x] T070 [US4] Add fallback logic in loadEnvironmentConfig() to use dev.json if ENV not set ✅ COMPLETE
- [x] T071 [US4] Add error handling in loadEnvironmentConfig() to warn if environment config file missing ✅ COMPLETE
- [x] T072 [US4] Update CustomWorld constructor in world.ts to call loadEnvironmentConfig() and store in this.config ✅ COMPLETE
- [x] T073 [US4] Update common.steps.ts "I am on the {string} page" to use this.config.baseUrl from loaded environment ✅ COMPLETE
- [x] T074 [US4] Update playwright.config.ts to read baseURL from process.env.BASE_URL with fallback ✅ COMPLETE
- [x] T075 [US4] Update cucumber.config.js worldParameters to include appUrl from environment config ✅ COMPLETE
- [x] T076 [P] [US4] Update README.md with environment switching examples: ENV=staging npm test ✅ COMPLETE
- [x] T077 [P] [US4] Add troubleshooting section to README.md for environment configuration issues ✅ COMPLETE

**Checkpoint US4**: Multi-environment support complete, tests can target any environment ✅ PHASE 6 COMPLETE

---

## Phase 7: User Story 5 - Manage Test Data Through Centralized Mappings (Priority: P2)

**Goal**: Maintain all test data in centralized configuration, no hard-coded values in tests

**Independent Test**: Update a value in testData.ts, verify all tests using that placeholder reflect the new value

### Implementation Tasks for User Story 5

- [x] T078 [US5] Enhance resolveData() in CustomWorld to throw descriptive error if placeholder not found ✅ COMPLETE
- [x] T079 [US5] Add error message in resolveData() showing available placeholder values when lookup fails ✅ COMPLETE
- [x] T080 [US5] Add validation in resolveData() to check category exists before accessing ✅ COMPLETE
- [x] T081 [P] [US5] Create type guards in src/types/testData.ts for UserData, PageData, ElementData validation ✅ COMPLETE
- [x] T082 [P] [US5] Add JSDoc comments to testData.ts explaining placeholder naming convention (snake_case) ✅ COMPLETE
- [x] T083 [P] [US5] Document in testData.ts how to add new data categories (users, pages, elements, messages, custom) ✅ COMPLETE
- [x] T084 [US5] Update README.md "Working with Test Data" section with examples of adding new mappings ✅ COMPLETE
- [x] T085 [US5] Add example in README.md showing how to use placeholders in feature files ✅ COMPLETE
- [x] T086 [P] [US5] Update quickstart.md with step-by-step guide for adding test data mappings ✅ COMPLETE
- [x] T087 [P] [US5] Add validation example in quickstart.md showing error when placeholder missing ✅ COMPLETE

**Checkpoint US5**: Centralized test data management complete, no hard-coded values in framework ✅ PHASE 7 COMPLETE

---

## Phase 8: User Story 6 - Add New Tests with Minimal Setup (Priority: P3)

**Goal**: Enable new QA team members to add tests following clear patterns and examples

**Independent Test**: New team member creates feature file and page object following examples, completes within 2 hours

### Implementation Tasks for User Story 6

- [x] T088 [P] [US6] Create comprehensive README.md "Creating Your First Test" section with step-by-step guide ✅ COMPLETE
- [x] T089 [P] [US6] Add "Adding a New Page Object" section to README.md with code examples ✅ COMPLETE
- [x] T090 [P] [US6] Add "Best Practices" section to README.md with DO/DON'T examples ✅ COMPLETE
- [x] T091 [P] [US6] Create quickstart.md "Quick Setup (5 minutes)" section with installation commands ✅ COMPLETE
- [x] T092 [P] [US6] Add quickstart.md "Creating Your First Test (10 minutes)" with complete example ✅ COMPLETE
- [x] T093 [P] [US6] Add quickstart.md "Adding a New Page Object (15 minutes)" with LoginPage as template ✅ COMPLETE
- [x] T094 [P] [US6] Add quickstart.md "Working with Test Data" section showing placeholder usage ✅ COMPLETE
- [x] T095 [P] [US6] Add quickstart.md "Troubleshooting" section with common issues and solutions ✅ COMPLETE
- [x] T096 [P] [US6] Enhance login.feature with inline comments explaining Gherkin syntax and placeholder usage ✅ COMPLETE
- [x] T097 [P] [US6] Add JSDoc comments to LoginPage.ts explaining Page Object pattern and locator strategy ✅ COMPLETE
- [x] T098 [P] [US6] Add JSDoc comments to login.steps.ts explaining step definition pattern and reusability ✅ COMPLETE
- [x] T099 [P] [US6] Add JSDoc comments to BasePage.ts documenting all protected helper methods ✅ COMPLETE
- [x] T100 [P] [US6] Create src/utils/generateReport.js for HTML report generation using cucumber-html-reporter ✅ COMPLETE
- [x] T101 [US6] Update package.json scripts: add "report" and "report:open" commands ✅ COMPLETE
- [x] T102 [P] [US6] Add "Useful Commands" reference section to README.md ✅ COMPLETE
- [x] T103 [P] [US6] Add "Debugging Tests" section to README.md with PWDEBUG and trace examples ✅ COMPLETE

**Checkpoint US6**: Framework is fully documented, new team members can onboard quickly ✅ PHASE 8 COMPLETE
