# Feature: User Login
# This feature demonstrates BDD (Behavior-Driven Development) testing with Cucumber
# Gherkin syntax uses Given/When/Then format for business-readable test scenarios
# Placeholders like "valid_user" map to real test data in src/fixtures/testData.ts
Feature: User Login
  As a user
  I want to login to the application
  So that I can access my account
  # Background: Steps that run before each scenario
  # These setup steps are executed once per scenario automatically
  Background:
    Given I am on the "login" page
  # Smoke tests are tagged with @smoke for quick validation
  @smoke
  Scenario: Successful login with valid credentials
    # The placeholder "valid_user" resolves to test data from testData.ts
    # This makes tests reusable - same step works with any user type
    When I login as "valid_user"
    Then I should be logged in
    And the current URL should contain "/dashboard# Feature: User Login
# This feature demonstrates BDD (Behavior-Driven Development) testing with Cucumra# This feature demonWh# Gherkin syntax uses Given/When/Then format for business-readable test scenarios
# Placeholders like "valid_user" map to real test data in src/fixtures/testData.orFeature: User Login
  As a user
  I want to login to the application
  So that I ed  As a user
  I wae   I want tld  So that I can access my account
 ro  # Background: Steps that run bna  # These setup steps are executed once per scenarmp  Background:
    Given I am on the "login" page
  # Smoke tests am    Given I  #  # Smoke tests are tagged with @en  @smoke
  Scenario: Successful login with valid credentiawi  Scenaer    # The placeholder "valid_user" resolves to tes      # This makes tests reusable - same step works with any user type
         When I login as "valid_user"
    Then I should be logged in
   ac    Then I should be logged in
r_    And the current URL shoul|
# This feature demonstrates BDD (Behavior-Driven Development) testing n sh# Placeholders like "valid_user" map to real test data in src/cat /Users/andreigherman/WebstormProjects/playright-spec-kit/features/examples/login.feature
ls -la /Users/andreigherman/WebstormProjects/playright-spec-kit/features/examples/
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && .specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks
cat /Users/andreigherman/WebstormProjects/playright-spec-kit/src/utils/envConfig.ts
cat /Users/andreigherman/WebstormProjects/playright-spec-kit/src/config/environments/dev.json
cat /Users/andreigherman/WebstormProjects/playright-spec-kit/src/types/config.ts
find /Users/andreigherman/WebstormProjects/playright-spec-kit/src/types -name "*.ts" -exec cat {} \;
cat /Users/andreigherman/WebstormProjects/playright-spec-kit/specs/001-create-a-project/tasks.md | grep -A 15 "Phase 6:"
cat /Users/andreigherman/WebstormProjects/playright-spec-kit/src/fixtures/world.ts
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --noEmit
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && .specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks
cat /Users/andreigherman/WebstormProjects/playright-spec-kit/src/steps/common.steps.ts
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --noEmit
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --noEmit 2>&1 | head -50
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && rm -rf node_modules/.cache && npx tsc --build --force
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && node -e "
try {
  const world = require('./src/fixtures/world.ts');
  const loginPage = require('./src/pages/examples/LoginPage.ts');
  console.log('✅ All imports are valid');
  console.log('✅ CustomWorld exported:', !!world.CustomWorld);
  console.log('✅ LoginPage exported:', !!loginPage.LoginPage);
} catch(e) {
  console.log('Note: Runtime check - TypeScript files need compilation');
}
"
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --noEmit --skipLibCheck 2>&1 && echo "✅ TypeScript compilation: SUCCESS"
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && ls -la src/fixtures/world.ts src/pages/examples/LoginPage.ts
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && ls -la src/fixtures/world.ts
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --traceResolution --noEmit 2>&1 | grep -A5 "login.steps.ts" | head -30
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --noEmit
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx tsc --noEmit
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npm run test
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx cucumber-js --version
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && ls -la features/examples/
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx cucumber-js --dry-run --format progress 2>&1
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && find features -type f -name "*.feature" 2>/dev/null
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx cucumber-js --format progress --require-module ts-node/register --require 'src/**/*.ts' 2>&1
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npx ts-node --version && npx cucumber-js --help 2>&1 | head -20
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && timeout 10 npx cucumber-js features/examples/login.feature 2>&1 || echo "Exit code: $?"
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && node -e "console.log('Node is working')" && echo "Shell is working"
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npm test 2>&1 | tee test-output.log; cat test-output.log
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && npm run test > test-results.txt 2>&1 & sleep 5 && cat test-results.txt
cd /Users/andreigherman/WebstormProjects/playright-spec-kit && cat > tsconfig.cucumber.json << 'EOF'
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "module": "commonjs",
    "target": "ES2022",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "node"
  },
  "ts-node": {
    "transpileOnly": true,
    "files": true
  },
  "include": [
    "src/**/*",
    "features/**/*"
  ]
}
