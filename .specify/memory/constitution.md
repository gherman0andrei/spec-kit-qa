# Playwright Spec Kit Constitution

<!--
  SYNC IMPACT REPORT
  ==================
  Version: 0.0.0 → 1.0.0
  
  Changes Made:
  - Initial constitution creation for Playwright + TypeScript + Cucumber automation testing framework
  - Added 7 core principles covering BDD, type safety, page object pattern, maintainability, CI/CD, observability, and versioning
  - Added Technology Stack section defining required tools and versions
  - Added Quality Standards section with coverage and performance requirements
  - Governance rules established for constitution compliance
  
  Templates Status:
  ✅ .specify/templates/plan-template.md - Reviewed (already includes Constitution Check)
  ✅ .specify/templates/spec-template.md - Reviewed (scenario format aligns with BDD principle)
  ✅ .specify/templates/tasks-template.md - Reviewed (test-first approach supported)
  
  Follow-up Actions:
  - Update Technical Context in plan-template.md to include Playwright/Cucumber specifics
  - Ensure all automation test features follow BDD scenario format
-->

## Core Principles

### I. BDD-First Development (NON-NEGOTIABLE)
**Every test feature MUST start with Gherkin scenarios written in natural language.**

- All test scenarios written in Cucumber/Gherkin format (Given/When/Then) before any step implementation
- Feature files must be reviewed and approved by stakeholders (QA, BA, PO) before automation begins
- Scenarios must be independently testable and follow the "one scenario, one behavior" rule
- Step definitions must be reusable across multiple scenarios and features
- NO implementation without approved .feature files

**Rationale**: BDD ensures tests are business-readable, promotes collaboration between technical and non-technical stakeholders, and serves as living documentation. The Given/When/Then format creates clear, maintainable test specifications that anyone can understand.

### II. Type Safety & Strict TypeScript (NON-NEGOTIABLE)
**All test code MUST be written in TypeScript with strict mode enabled.**

- TypeScript strict mode must be enabled (`"strict": true` in tsconfig.json)
- No use of `any` type - use proper typing or `unknown` with type guards
- All page objects, fixtures, and utilities must have explicit type definitions
- Test data models must be strongly typed with interfaces/types
- Leverage TypeScript's compile-time checks to prevent runtime errors in tests

**Rationale**: Type safety catches errors at compile time, improves IDE support with autocomplete and refactoring, and makes test code more maintainable. Strong typing acts as inline documentation and prevents common bugs in test automation.

### III. Page Object Model Pattern (MANDATORY)
**All UI interactions MUST be encapsulated in Page Object classes.**

- Each page/component gets its own Page Object class with typed locators
- Page Objects expose high-level methods representing user actions (not raw Playwright API)
- Locators must use data-testid attributes (preferred) or stable CSS selectors (fallback)
- NO direct Playwright API calls in test step definitions
- Page Objects should return typed data or other Page Objects (fluent interface)

**Rationale**: POM separates test logic from UI implementation details, making tests resilient to UI changes. Centralizing locators and actions in Page Objects reduces duplication and improves maintainability across test suites.

### IV. Test Maintainability & Readability
**Test code quality MUST meet the same standards as production code.**

- Each step definition should be 5-15 lines max - extract complex logic to utilities
- Use descriptive variable and function names that match business domain language
- Implement custom assertions with clear failure messages
- Avoid hard-coded waits - use Playwright's auto-waiting and explicit wait conditions
- Keep test data separate from test logic (use fixtures, factories, or external files)
- Follow DRY principle: share common setup/teardown via hooks and fixtures

**Rationale**: Maintainable tests have longer lifespan and lower cost of ownership. Clear, concise test code reduces debugging time and makes it easier for new team members to contribute.

### V. Continuous Integration & Parallel Execution
**All tests MUST be designed to run in parallel in CI/CD pipelines.**

- Tests must be isolated - no shared state between scenarios
- Use browser contexts for test isolation instead of full browser instances
- Implement retry logic for flaky tests (max 2 retries) with proper logging
- Tests must clean up their own data (delete created records, reset state)
- Support multiple environments (dev, staging, prod) via configuration
- CI pipeline must fail on any test failure - no ignoring broken tests

**Rationale**: Parallel execution drastically reduces feedback time. Isolated tests enable true parallel execution without race conditions. CI/CD integration ensures quality gates are enforced automatically.

### VI. Observability & Debugging
**Tests MUST provide comprehensive logging and tracing for failure analysis.**

- Attach screenshots on test failure automatically
- Attach video recordings for failed test runs
- Log all API requests/responses when using Playwright's network interception
- Use Playwright's tracing feature for complex scenarios
- Implement structured logging with severity levels (info, warn, error)
- Include test context in error messages (user, environment, test data used)

**Rationale**: Rich observability data dramatically reduces time to diagnose failures, especially in CI environments where tests run headless. Automated artifacts (screenshots, videos, traces) enable debugging without reproducing issues locally.

### VII. Versioning & Breaking Changes
**Test framework follows semantic versioning with clear upgrade paths.**

- Version format: MAJOR.MINOR.PATCH
- MAJOR: Breaking changes to Page Objects, step definitions, or framework APIs
- MINOR: New features, new helpers, new page objects (backward compatible)
- PATCH: Bug fixes, documentation updates, dependency patches
- Document breaking changes in CHANGELOG.md with migration guides
- Deprecate before removing - provide at least one minor version notice

**Rationale**: Clear versioning helps teams plan upgrades and understand the impact of framework changes. Migration guides reduce friction when adopting breaking changes.

## Technology Stack

**Required Stack** (non-negotiable):
- **Playwright**: Latest stable version (≥1.40.0) for browser automation
- **TypeScript**: ≥5.0 with strict mode enabled
- **Cucumber**: @cucumber/cucumber ≥10.0 for BDD framework
- **Node.js**: ≥18.0 LTS

**Recommended Tools**:
- **Test Data**: @faker-js/faker for generating realistic test data
- **Assertions**: Playwright's expect with custom matchers
- **Reporting**: cucumber-html-reporter or Allure for test reports
- **Linting**: ESLint with TypeScript plugin + Prettier for code formatting
- **CI/CD**: GitHub Actions, GitLab CI, or Jenkins with parallelization support

**Browser Support**:
- Chromium (primary), Firefox, WebKit (Safari)
- Mobile emulation for responsive testing
- Cross-browser testing required for critical user journeys only

## Quality Standards

**Code Coverage**:
- Critical user journeys: 100% scenario coverage (P1 features)
- Main features: ≥80% scenario coverage (P2 features)
- Edge cases and error paths: ≥60% coverage

**Performance Requirements**:
- Test suite execution: <10 minutes for full suite (with parallelization)
- Individual scenario: <2 minutes maximum
- Page Object action: <30 seconds maximum (includes waits)
- API response validation: <5 seconds

**Quality Gates**:
- Zero TypeScript compilation errors
- Zero ESLint errors (warnings allowed if justified)
- All tests pass in CI before merge
- Code review required for all Page Object changes
- Cucumber feature files reviewed by non-technical stakeholders

## Governance

**Constitution Authority**: This constitution supersedes all other testing practices and guidelines. Any deviation must be explicitly justified and documented in the complexity tracking section of the implementation plan.

**Amendment Process**:
1. Proposed changes must be documented with rationale
2. Impact assessment on existing tests and framework
3. Team review and approval required
4. Migration plan for breaking changes
5. Update version number according to semantic versioning rules

**Compliance Review**:
- All PRs must pass automated checks verifying constitution compliance
- Quarterly reviews to assess if principles remain relevant
- Metrics tracked: test flakiness rate, execution time, maintenance cost

**Runtime Guidance**: Use `.specify/templates/` for feature planning and task breakdown. For agent-specific execution workflows, refer to `.github/prompts/speckit.*.prompt.md` files.

**Version**: 1.0.0 | **Ratified**: 2025-10-09 | **Last Amended**: 2025-10-09
