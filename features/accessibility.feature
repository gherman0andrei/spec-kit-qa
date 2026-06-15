Feature: Accessibility Testing
  As a user with accessibility needs
  I want the application to be accessible
  So that I can use it with assistive technologies

  Background:
    Given I am on the "login" page

  @accessibility @smoke
  Scenario: Login form accessibility
    Then the login form should have proper labels
    And all form fields should have associated labels
    And the form should be navigable by keyboard
    And error messages should be announced to screen readers

  @accessibility
  Scenario: Keyboard navigation on login page
    When I navigate the login form using only keyboard
    Then I should be able to tab through all interactive elements
    And I should be able to submit the form with Enter key
    And focus indicators should be visible

  @accessibility
  Scenario: Screen reader support for products
    When I login as "valid_user"
    And I am on the products page
    Then product names should have semantic headings
    And product images should have descriptive alt text
    And prices should be properly labeled
    And cart buttons should have accessible names

  @accessibility
  Scenario: ARIA labels for interactive elements
    When I login as "valid_user"
    And I am on the products page
    Then the menu button should have ARIA label
    And the cart icon should have ARIA label
    And all buttons should have accessible names
    And interactive elements should have proper roles

  @accessibility
  Scenario: Keyboard navigation through products
    When I login as "valid_user"
    And I am on the products page
    Then I should be able to navigate products using Tab key
    And I should be able to activate links with Enter
    And I should be able to activate buttons with Space or Enter
    And focus order should be logical

  @accessibility
  Scenario: Sort dropdown accessibility
    When I login as "valid_user"
    And I am on the products page
    Then the sort dropdown should be keyboard accessible
    And I should be able to select options using arrow keys
    And the selected option should be announced to screen readers

  @accessibility
  Scenario: Shopping cart accessibility
    When I login as "valid_user"
    And I add "Sauce Labs Backpack" to cart
    Then the cart badge should be announced to screen readers
    And the cart count should have proper ARIA attributes
    When I click the cart icon
    Then cart items should have semantic structure
    And item quantities should be properly labeled

  @accessibility
  Scenario: Checkout form accessibility
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    Then all form fields should have visible labels
    And required fields should be marked as required
    And error messages should be associated with fields
    And form validation should be announced

  @accessibility
  Scenario: Error message accessibility
    When I click the login button
    Then error messages should have ARIA role="alert"
    And errors should be announced to screen readers
    And errors should be associated with form fields

  @accessibility
  Scenario: Focus management during navigation
    When I login as "valid_user"
    And I click the menu button
    Then focus should move to the menu
    When I close the menu
    Then focus should return to the menu button

  @accessibility
  Scenario: Color contrast compliance
    When I login as "valid_user"
    And I am on the products page
    Then text should meet WCAG AA contrast requirements
    And interactive elements should have sufficient contrast
    And focus indicators should be visible

  @accessibility
  Scenario: Skip navigation links
    When I login as "valid_user"
    Then I should be able to skip to main content
    And skip links should be keyboard accessible

  @accessibility
  Scenario: Heading hierarchy
    When I login as "valid_user"
    And I am on the products page
    Then page headings should follow proper hierarchy
    And there should be only one h1 per page
    And heading levels should not be skipped

  @accessibility
  Scenario: Link and button distinction
    When I login as "valid_user"
    And I am on the products page
    Then links should look like links
    And buttons should look like buttons
    And their purposes should be clear

  @accessibility
  Scenario: Form error recovery
    When I proceed to checkout without items
    And I try to submit checkout form with empty fields
    Then error messages should guide me to fix issues
    And I should be able to correct errors easily
    And focus should move to first error

  @accessibility
  Scenario: Cart badge screen reader announcement
    When I login as "valid_user"
    And I add products to cart one by one
    Then each cart update should be announced
    And the cart count should be readable by screen readers

  @accessibility
  Scenario: Product detail page accessibility
    When I login as "valid_user"
    And I click on a product
    Then the back button should be keyboard accessible
    And product information should have semantic structure
    And the add to cart button should be accessible

  @accessibility
  Scenario: Landmark regions
    When I login as "valid_user"
    And I am on the products page
    Then the page should have proper landmark regions
    And navigation should be in a nav element
    And main content should be in a main element
    And footer should be in a footer element

  @accessibility
  Scenario: Language attribute
    When I am on any page
    Then the page should have lang attribute
    And the language should be properly declared

