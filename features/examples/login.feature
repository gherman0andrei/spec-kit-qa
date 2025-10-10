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
    And the current URL should contain "/inventory.html"

  Scenario: Login with admin credentials
    # Different placeholder, same step definition - demonstrates reusability
    When I login as "admin_user"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

  Scenario: Failed login with locked account
    # Error scenarios are tested the same way as success scenarios
    When I login as "locked_user"
    Then the login should fail
    And I should see login error "error_account_locked"

  # Scenario Outline: Data-driven testing with multiple examples
  # The Examples table provides different data sets for the same scenario
  # Each row in Examples runs the scenario with those specific values
  Scenario Outline: Login with different user types
    When I login as "<user_type>"
    Then I should see "<expected_result>"

    # Examples: Test data table
    # <user_type> and <expected_result> are placeholders replaced by each row
    Examples:
      | user_type   | expected_result     |
      | valid_user  | Products            |
      | admin_user  | Products            |
      | locked_user | locked out          |

