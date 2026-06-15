Feature: End-to-End User Journeys
  As a customer
  I want to complete full shopping journeys
  So that I can successfully purchase products

  Background:
    Given I am on the "login" page

  @smoke @e2e
  Scenario: Complete happy path purchase journey
    When I login as "valid_user"
    And I browse the product catalog
    And I add "Sauce Labs Backpack" to cart
    And I view the product detail for "Sauce Labs Bike Light"
    And I add it to cart from the detail page
    And I proceed to checkout
    And I complete the checkout with valid information
    Then I should see order confirmation
    And the cart should be empty

  @e2e
  Scenario: Browse, compare, and purchase journey
    When I login as "valid_user"
    And I sort products by "Price (low to high)"
    And I view details of the cheapest product
    And I go back to products
    And I view details of the most expensive product
    And I add the current product to cart
    And I continue shopping
    And I add 2 more products to cart
    And I complete the purchase
    Then I should see order confirmation

  @e2e
  Scenario: Change mind during shopping journey
    When I login as "valid_user"
    And I add 3 products to cart
    And I view cart
    And I remove 1 product from cart
    And I continue shopping
    And I add 1 different product to cart
    And I complete the checkout process
    Then the order should contain 3 items

  @e2e
  Scenario: Multiple purchases in same session
    When I login as "valid_user"
    And I add "Sauce Labs Backpack" to cart
    And I complete the checkout process
    Then I should see order confirmation
    When I click "Back Home"
    And I add "Sauce Labs Bike Light" to cart
    And I complete the checkout process
    Then I should see order confirmation

  @e2e
  Scenario: Window shopping journey
    When I login as "valid_user"
    And I browse all products
    And I view details of each product
    And I add multiple items to cart
    And I view cart
    And I remove all items
    And I continue shopping
    Then the cart should be empty
    And all products should be available to add

  @e2e
  Scenario: Comparison shopping journey
    When I login as "valid_user"
    And I sort products by "Price (high to low)"
    And I note the most expensive item
    And I sort products by "Price (low to high)"
    And I note the cheapest item
    And I add both items to cart
    And I complete the checkout process
    Then both items should be in the order

  @e2e @performance
  Scenario: Performance glitch user complete journey
    When I login as "performance_glitch_user"
    And I wait for products to load
    And I add "Sauce Labs Backpack" to cart
    And I complete the checkout process with delays
    Then I should eventually see order confirmation

  @e2e
  Scenario: Recover from abandoned cart
    When I login as "valid_user"
    And I add multiple items to cart
    And I start checkout process
    And I cancel checkout
    And I view cart
    Then all items should still be in cart
    When I resume checkout
    And I complete the purchase
    Then I should see order confirmation

  @e2e
  Scenario: Full catalog purchase
    When I login as "valid_user"
    And I add all 6 products to cart
    And I verify cart contains all products
    And I complete the checkout process
    Then the order should contain all 6 products
    And the total price should reflect all items

  @e2e @negative
  Scenario: Session timeout during shopping
    When I login as "valid_user"
    And I add items to cart
    And I wait for session to expire
    And I try to checkout
    Then I should be redirected to login page

  @e2e
  Scenario: Multi-user sequential sessions
    When I login as "valid_user"
    And I add "Sauce Labs Backpack" to cart
    And I logout
    And I login as "problem_user"
    Then the cart should be empty for the new user
    When I add "Sauce Labs Bike Light" to cart
    And I complete the checkout process
    Then I should see order confirmation

