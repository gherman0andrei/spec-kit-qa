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

  @smoke
  Scenario: Login with problem user
    When I login as "problem_user"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

  @performance
  Scenario: Login with performance glitch user
    When I login as "performance_glitch_user"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

  Scenario: Login with error user
    When I login as "error_user"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

  Scenario: Login with visual user
    When I login as "visual_user"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

  @negative
  Scenario: Login with empty username
    When I enter "" in the "username" field
    And I enter "secret_sauce" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username is required"

  @negative
  Scenario: Login with empty password
    When I enter "standard_user" in the "username" field
    And I enter "" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Password is required"

  @negative
  Scenario: Login with both fields empty
    When I click the "login" button
    Then the login should fail
    And I should see an error message "Username is required"

  @negative
  Scenario: Login with invalid username
    When I enter "invalid_user" in the "username" field
    And I enter "secret_sauce" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username and password do not match"

  @negative
  Scenario: Login with invalid password
    When I enter "standard_user" in the "username" field
    And I enter "wrong_password" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username and password do not match"

  @negative
  Scenario: Login with invalid username and password
    When I enter "invalid_user" in the "username" field
    And I enter "wrong_password" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username and password do not match"

  @security
  Scenario: Password field should mask input
    When I enter "standard_user" in the "username" field
    And I enter "secret_sauce" in the "password" field
    Then the "password" field should be masked

  @security
  Scenario: Verify password is not visible in page source
    When I enter "standard_user" in the "username" field
    And I enter "secret_sauce" in the "password" field
    Then the password should not be visible in the page source

  @ui
  Scenario: Error message can be dismissed
    When I login as "locked_user"
    Then I should see login error "error_account_locked"
    When I click the error dismiss button
    Then the error message should not be visible

  @accessibility
  Scenario: Login form should be keyboard accessible
    When I tab to the "username" field
    And I enter "standard_user" in the focused field
    And I tab to the "password" field
    And I enter "secret_sauce" in the focused field
    And I press "Enter"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

  @ui
  Scenario: Login button should be clickable
    When I enter "standard_user" in the "username" field
    And I enter "secret_sauce" in the "password" field
    Then the "login" button should be enabled
    And the "login" button should be visible

  @security
  Scenario: Multiple failed login attempts
    When I enter "standard_user" in the "username" field
    And I enter "wrong_password" in the "password" field
    And I click the "login" button
    And I click the "login" button
    And I click the "login" button
    Then the login should fail
    And I should see an error message

  # Scenario Outline: Data-driven testing with multiple examples
  # The Examples table provides different data sets for the same scenario
  # Each row in Examples runs the scenario with those specific values
  Scenario Outline: Login with different user types
    When I login as "<user_type>"
    Then I should see "<expected_result>"

    # Examples: Test data table
    # <user_type> and <expected_result> are placeholders replaced by each row
    Examples:
      | user_type                | expected_result     |
      | valid_user               | Products            |
      | admin_user               | Products            |
      | locked_user              | locked out          |
      | problem_user             | Products            |
      | performance_glitch_user  | Products            |
      | error_user               | Products            |
      | visual_user              | Products            |

  @negative
  Scenario Outline: Login with invalid credentials combinations
    When I enter "<username>" in the "username" field
    And I enter "<password>" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "<error_message>"

    Examples:
      | username      | password      | error_message                           |
      |               | secret_sauce  | Username is required                    |
      | standard_user |               | Password is required                    |
      |               |               | Username is required                    |
      | invalid_user  | secret_sauce  | Username and password do not match      |
      | standard_user | wrong_pass    | Username and password do not match      |
      | invalid_user  | wrong_pass    | Username and password do not match      |

  @security
  Scenario Outline: Special characters in credentials
    When I enter "<username>" in the "username" field
    And I enter "<password>" in the "password" field
    And I click the "login" button
    Then the login should fail

    Examples:
      | username          | password          |
      | user<script>      | secret_sauce      |
      | user'; DROP TABLE | secret_sauce      |
      | standard_user     | pass<script>      |
      | user@#$%          | secret_sauce      |
