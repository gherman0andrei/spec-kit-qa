Feature: Performance Testing
  As a user
  I want the application to perform well
  So that I have a fast and responsive experience

  Background:
    Given I am on the "login" page

  @performance @smoke
  Scenario: Page load time for products page
    When I login as "valid_user"
    Then the products page should load within 3 seconds
    And all images should load within 5 seconds
    And the page should be interactive within 2 seconds

  @performance
  Scenario: Login response time
    When I enter valid credentials
    And I click the login button
    Then the login should complete within 2 seconds
    And I should be redirected to products page quickly

  @performance
  Scenario: Add to cart performance
    When I login as "valid_user"
    And I click "Add to cart" for a product
    Then the cart badge should update within 500ms
    And the button should change state within 300ms

  @performance
  Scenario: Sort performance with multiple products
    When I login as "valid_user"
    And I change the sort order
    Then products should re-sort within 1 second
    And the UI should remain responsive

  @performance
  Scenario: Checkout flow performance
    When I login as "valid_user"
    And I add products to cart
    And I measure time to complete checkout
    Then each checkout step should load within 2 seconds
    And form submissions should complete within 1 second

  @performance @glitch
  Scenario: Performance with glitch user
    When I login as "performance_glitch_user"
    Then I should expect slower response times
    And page loads may take up to 10 seconds
    And the application should still function correctly

  @performance
  Scenario: Cart page load with multiple items
    When I login as "valid_user"
    And I add all 6 products to cart
    And I navigate to cart page
    Then the cart page should load within 2 seconds
    And all cart items should be displayed

  @performance
  Scenario: Product detail page load time
    When I login as "valid_user"
    And I click on any product
    Then the product detail page should load within 1 second
    And the product image should load quickly

  @performance
  Scenario: Navigation menu performance
    When I login as "valid_user"
    And I click the menu button
    Then the menu should open within 300ms
    And menu animation should be smooth

  @performance
  Scenario: Multiple rapid actions performance
    When I login as "valid_user"
    And I rapidly add and remove items from cart
    Then the application should handle all actions
    And should not freeze or crash
    And final cart state should be correct

  @performance
  Scenario: Image loading optimization
    When I login as "valid_user"
    And I am on the products page
    Then images should load progressively
    And page should be usable before all images load
    And lazy loading should be implemented if applicable

  @performance
  Scenario: Memory usage during shopping session
    When I login as "valid_user"
    And I browse products extensively
    And I add and remove items multiple times
    And I navigate through all pages
    Then memory usage should remain reasonable
    And there should be no memory leaks

  @performance
  Scenario: Concurrent user simulation
    When multiple users login simultaneously
    And they perform shopping actions concurrently
    Then the application should handle the load
    And each user should have good response times

  @performance
  Scenario: Network throttling - Slow 3G
    When I simulate slow 3G network
    And I login as "valid_user"
    Then the application should still be usable
    And critical content should load first
    And loading states should be displayed

  @performance
  Scenario: Browser cache effectiveness
    When I login as "valid_user"
    And I visit the products page
    And I note the load time
    And I refresh the page
    Then the second load should be faster
    And cached resources should be used

  @performance
  Scenario: Form validation performance
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout step one
    And I rapidly type in form fields
    Then validation should not cause lag
    And the form should remain responsive

  @performance @metrics
  Scenario: Core Web Vitals - LCP
    When I login as "valid_user"
    Then the Largest Contentful Paint should be under 2.5 seconds
    And critical rendering path should be optimized

  @performance @metrics
  Scenario: Core Web Vitals - FID
    When I login as "valid_user"
    And I interact with the page
    Then the First Input Delay should be under 100ms
    And the page should respond to interactions quickly

  @performance @metrics
  Scenario: Core Web Vitals - CLS
    When I login as "valid_user"
    And the page loads
    Then the Cumulative Layout Shift should be under 0.1
    And page elements should not shift unexpectedly

  @performance
  Scenario: API response times
    When I login as "valid_user"
    And I monitor network requests
    Then API calls should complete within acceptable time
    And there should be no unnecessary duplicate requests

