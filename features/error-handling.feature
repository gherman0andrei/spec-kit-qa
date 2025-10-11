Feature: Error Handling and Edge Cases
  As a user
  I want the application to handle errors gracefully
  So that I have a reliable experience

  Background:
    Given I am on the "login" page

  @error @smoke
  Scenario: Handle network errors gracefully
    When I login as "valid_user"
    And the network connection is interrupted
    Then the application should show appropriate error message
    And the user should be able to retry the action

  @error
  Scenario: Handle browser refresh on checkout
    When I login as "valid_user"
    And I add products to cart
    And I proceed to checkout step one
    And I fill in checkout information
    And I refresh the page
    Then I should remain on the checkout page
    And my form data should be preserved or reset gracefully

  @error
  Scenario: Handle browser back button during checkout
    When I login as "valid_user"
    And I add products to cart
    And I complete the checkout process
    And I use browser back button
    Then the application should handle this gracefully
    And I should not be able to resubmit the order

  @error @negative
  Scenario: Maximum input length handling
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    And I enter a very long string in "First Name" field
    Then the field should handle the input appropriately
    And should validate or truncate if necessary

  @error @negative
  Scenario: Special characters in checkout form
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    And I enter special characters in form fields:
      | field      | value           |
      | First Name | @#$%^&*()      |
      | Last Name  | <>?:"{}[]      |
      | Zip Code   | !@#$%          |
    Then the form should validate the input
    And should show appropriate error messages

  @error
  Scenario: Handle duplicate cart additions
    When I login as "valid_user"
    And I rapidly click "Add to cart" multiple times for same product
    Then the product should only be added once
    And the cart badge should show "1"

  @error
  Scenario: Handle removing non-existent cart items
    When I login as "valid_user"
    And I add a product to cart
    And I navigate to cart
    And I attempt to remove an item that doesn't exist
    Then the application should handle this gracefully
    And should not show errors to the user

  @error
  Scenario: Empty cart checkout attempt
    When I login as "valid_user"
    And I navigate directly to "/checkout-step-one.html"
    Then I should be redirected or shown an error
    And I should not be able to complete checkout

  @error @negative
  Scenario: SQL injection attempt in login
    When I enter "' OR '1'='1" in the "username" field
    And I enter "' OR '1'='1" in the "password" field
    And I click the login button
    Then the login should fail
    And I should see an appropriate error message
    And the system should not be compromised

  @error @negative
  Scenario: XSS attempt in checkout form
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    And I enter "<script>alert('XSS')</script>" in "First Name" field
    And I click continue
    Then the script should not execute
    And the input should be sanitized or rejected

  @error
  Scenario: Handle concurrent user sessions
    When I login as "valid_user" in one session
    And I login as "valid_user" in another session
    Then both sessions should work independently
    And cart contents should not interfere between sessions

  @error
  Scenario: Handle missing product images
    When I login as "problem_user"
    And I am on the products page
    Then missing images should show placeholder or alt text
    And the page should not break

  @error
  Scenario: Browser memory limits with large cart
    When I login as "valid_user"
    And I add all products to cart multiple times
    Then the application should handle large cart size
    And performance should remain acceptable

  @error @negative
  Scenario: Invalid URL navigation
    When I login as "valid_user"
    And I navigate to "/invalid-page.html"
    Then I should see a 404 error or be redirected
    And the application should not crash

  @error
  Scenario: Handle checkout with invalid product IDs
    When I login as "valid_user"
    And I manipulate cart to include invalid product ID
    And I attempt checkout
    Then the system should validate cart contents
    And should remove invalid items or show error

  @error
  Scenario: Rapid sorting changes
    When I login as "valid_user"
    And I rapidly change sort options multiple times
    Then the application should handle this gracefully
    And should show correct final sort order

  @error
  Scenario: Form submission timeout
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    And I wait for an extended period
    And I submit the checkout form
    Then the system should handle timeout appropriately

  @error @negative
  Scenario: Negative numbers in zip code
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    And I enter checkout information:
      | field      | value  |
      | First Name | John   |
      | Last Name  | Doe    |
      | Zip Code   | -12345 |
    And I click continue
    Then the form should validate the input
    And should show appropriate error or accept if valid

  @error
  Scenario: Multiple windows same user
    When I login as "valid_user" in window 1
    And I add products to cart in window 1
    And I open window 2 with same session
    Then cart state should be consistent across windows

  @error @performance
  Scenario: Performance degradation handling
    When I login as "performance_glitch_user"
    And I perform multiple actions rapidly
    Then the application should not crash
    And should complete all actions eventually

