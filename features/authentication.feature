Feature: User Authentication
  As a user
  I want to authenticate with the application
  So that I can access the e-commerce platform

  Background:
    Given I am on the "login" page

  @smoke @authentication
  Scenario: Successful login with standard user
    When I login as "valid_user"
    Then I should be logged in
    And the current URL should contain "/inventory.html"
    And I should see the products page header

  @smoke @authentication
  Scenario: Successful logout
    When I login as "valid_user"
    And I click the "menu" button
    And I click the "logout" link
    Then I should be on the "login" page
    And I should see the login form

  @authentication
  Scenario: Session persistence after login
    When I login as "valid_user"
    Then I should be logged in
    When I refresh the page
    Then I should still be logged in
    And the current URL should contain "/inventory.html"

  @authentication
  Scenario: Direct access to protected page without login
    When I navigate to "/inventory.html"
    Then I should be redirected to the login page

  @authentication
  Scenario Outline: Login with different user types
    When I login as "<user_type>"
    Then I should be logged in
    And the current URL should contain "/inventory.html"

    Examples:
      | user_type                  |
      | valid_user                 |
      | admin_user                 |
      | problem_user               |
      | performance_glitch_user    |
      | error_user                 |
      | visual_user                |

  @negative @authentication
  Scenario: Login with locked account
    When I login as "locked_user"
    Then the login should fail
    And I should see login error "error_account_locked"
    And I should remain on the login page

  @negative @authentication
  Scenario: Login with empty username
    When I enter "" in the "username" field
    And I enter "secret_sauce" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username is required"

  @negative @authentication
  Scenario: Login with empty password
    When I enter "standard_user" in the "username" field
    And I enter "" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Password is required"

  @negative @authentication
  Scenario: Login with both fields empty
    When I click the "login" button
    Then the login should fail
    And I should see an error message "Username is required"

  @negative @authentication
  Scenario: Login with invalid credentials
    When I enter "invalid_user" in the "username" field
    And I enter "wrong_password" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username and password do not match"

  @negative @authentication
  Scenario: Login with valid username but invalid password
    When I enter "standard_user" in the "username" field
    And I enter "wrong_password" in the "password" field
    And I click the "login" button
    Then the login should fail
    And I should see an error message "Username and password do not match"

  @negative @authentication
  Scenario: Multiple failed login attempts
    When I attempt to login with invalid credentials 3 times
    Then I should see an error message
    And the login form should still be accessible

  @security @authentication
  Scenario: Password field masking
    When I enter "secret_sauce" in the "password" field
    Then the password field should mask the input

  @accessibility @authentication
  Scenario: Login form keyboard navigation
    When I tab through the login form
    Then I should be able to reach all form fields
    And I should be able to submit the form using Enter key

