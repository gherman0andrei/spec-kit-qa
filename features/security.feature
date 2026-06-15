Feature: Security Testing
  As a security-conscious user
  I want the application to be secure
  So that my data and transactions are protected

  Background:
    Given I am on the "login" page

  @security @smoke
  Scenario: Password field security
    When I enter a password in the password field
    Then the password should be masked with dots or asterisks
    And the password should not be visible in the DOM
    And the password should not appear in browser autocomplete inappropriately

  @security
  Scenario: Session management after logout
    When I login as "valid_user"
    And I add items to cart
    And I logout
    Then the session should be terminated
    And I should not be able to access protected pages
    When I use browser back button
    Then I should not access the previous authenticated page

  @security
  Scenario: Prevent unauthorized checkout access
    When I try to access "/checkout-step-one.html" without login
    Then I should be redirected to login page
    And I should not see checkout information

  @security
  Scenario: Prevent unauthorized cart access
    When I try to access "/cart.html" without login
    Then I should be redirected to login page
    And I should not see cart contents

  @security @negative
  Scenario: SQL injection in login form
    When I enter SQL injection patterns in username:
      | pattern                    |
      | ' OR '1'='1                |
      | admin'--                   |
      | ' OR 1=1--                 |
    And I enter "password" in password field
    And I click login
    Then the login should fail
    And no SQL errors should be exposed

  @security @negative
  Scenario: XSS prevention in checkout form
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout
    And I enter XSS payloads in checkout fields:
      | field      | payload                           |
      | First Name | <script>alert('XSS')</script>     |
      | Last Name  | <img src=x onerror=alert('XSS')>  |
      | Zip Code   | javascript:alert('XSS')           |
    And I submit the form
    Then the scripts should not execute
    And the data should be properly sanitized

  @security
  Scenario: HTTPS enforcement
    When I access the application
    Then the connection should be secure (if HTTPS is used)
    And sensitive data should be transmitted securely

  @security
  Scenario: Session timeout
    When I login as "valid_user"
    And I remain inactive for extended period
    And I try to perform an action
    Then I should be logged out for security
    Or the session should still be valid with appropriate timeout

  @security
  Scenario: Browser autocomplete for sensitive fields
    When I am on the login page
    Then password field should have appropriate autocomplete settings
    And the form should follow security best practices

  @security
  Scenario: Prevent clickjacking
    When the application loads
    Then proper X-Frame-Options headers should be set
    And the page should not be embeddable in iframes maliciously

  @security
  Scenario: Content Security Policy
    When I access any page
    Then proper Content Security Policy headers should be present
    And inline scripts should follow CSP rules

  @security @negative
  Scenario: Brute force protection
    When I attempt multiple failed logins rapidly
    Then the system should implement rate limiting or lockout
    Or should have appropriate security measures

  @security
  Scenario: Secure data transmission
    When I submit checkout information
    Then sensitive data should be transmitted securely
    And no sensitive data should be in URL parameters

  @security
  Scenario: Cookie security
    When I login as "valid_user"
    Then session cookies should have HttpOnly flag
    And cookies should have Secure flag (if HTTPS)
    And cookies should have appropriate SameSite attribute

  @security @negative
  Scenario: Path traversal prevention
    When I try to access "../../../etc/passwd"
    Or navigate to "../../admin"
    Then the application should prevent path traversal
    And should return appropriate error

  @security
  Scenario: Prevent unauthorized price manipulation
    When I login as "valid_user"
    And I attempt to manipulate product prices in browser
    And I proceed to checkout
    Then the server should validate prices
    And should use server-side pricing

  @security @negative
  Scenario: HTML injection prevention
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout
    And I enter HTML tags in form fields
    Then the HTML should be escaped or sanitized
    And should not render as HTML

  @security
  Scenario: Logout from all pages
    When I login as "valid_user"
    And I navigate to products page
    Then I should be able to logout
    When I navigate to cart page
    Then I should be able to logout
    When I navigate to product detail page
    Then I should be able to logout

  @security
  Scenario: No sensitive data in error messages
    When I login with invalid credentials
    Then error messages should not reveal system information
    And should not indicate if username exists
    And should use generic error messages

