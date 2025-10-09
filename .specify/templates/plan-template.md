# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. For Playwright automation testing projects, use the structure below.
  For other project types, adapt accordingly.
-->

**Language/Version**: [e.g., TypeScript 5.0+, Python 3.11, Swift 5.9 or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., Playwright 1.40+, @cucumber/cucumber 10.0+, @faker-js/faker or NEEDS CLARIFICATION]  
**Test Framework**: [e.g., Cucumber BDD with Playwright, Playwright Test, pytest or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Web (Chrome/Firefox/Safari), Mobile Web, API or NEEDS CLARIFICATION]
**Browsers/Devices**: [e.g., Chromium primary, Firefox/WebKit for critical paths, mobile emulation or NEEDS CLARIFICATION]
**Project Type**: [single/web/mobile - determines source structure]  
**Performance Goals**: [e.g., <10min full suite, <2min per scenario, <30s per page action or NEEDS CLARIFICATION]  
**Constraints**: [e.g., parallel execution required, CI/CD integration, cross-browser support or NEEDS CLARIFICATION]  
**Scale/Scope**: [e.g., 50 scenarios, 20 page objects, 5 test environments or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**For Playwright/Cucumber automation projects, verify:**

- [ ] **BDD-First**: Feature files (.feature) created before step definitions
- [ ] **Type Safety**: TypeScript strict mode enabled, no `any` types used
- [ ] **Page Object Model**: All UI interactions encapsulated in Page Objects
- [ ] **Test Maintainability**: Step definitions ≤15 lines, no hard-coded waits
- [ ] **Parallel Execution**: Tests isolated, no shared state between scenarios
- [ ] **Observability**: Screenshots/videos on failure, tracing enabled for complex flows
- [ ] **Versioning**: Semantic versioning applied, breaking changes documented

[Additional gates determined based on constitution file for non-automation projects]

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]

# [REMOVE IF UNUSED] Option 4: Playwright Automation Testing Project
features/                 # Cucumber .feature files (Gherkin scenarios)
├── [feature-area]/
│   └── [###-feature-name].feature

src/
├── pages/               # Page Object Model classes
│   └── [PageName]Page.ts
├── steps/              # Cucumber step definitions
│   └── [feature-area].steps.ts
├── fixtures/           # Test data and setup
│   ├── testData.ts
│   └── hooks.ts
├── utils/              # Helpers and utilities
│   ├── assertions.ts
│   └── helpers.ts
└── types/              # TypeScript type definitions
    └── index.ts

tests/                   # Optional: unit tests for helpers/utils
└── unit/

playwright.config.ts     # Playwright configuration
cucumber.config.ts       # Cucumber configuration
tsconfig.json           # TypeScript strict mode config
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
