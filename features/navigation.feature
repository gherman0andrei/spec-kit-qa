Feature: Navigation and Menu
  As a user
  I want to navigate through the application
  So that I can access different features and pages

  Background:
    Given I am on the "login" page
    When I login as "valid_user"
    Then I should be logged in

  @smoke @navigation
  Scenario: Open and close navigation menu
    When I am on the products page
    And I click the "menu" button
    Then the navigation menu should be visible
    And I should see menu options:
      | option           |
      | All Items        |
      | About            |
      | Logout           |
      | Reset App State  |

  @navigation
  Scenario: Navigate to All Items from menu
    When I am on the products page
    And I click the "menu" button
    And I click the "All Items" menu option
    Then I should be on the products page
    And I should see all products

  @navigation
  Scenario: Navigate to About page
    When I am on the products page
    And I click the "menu" button
    And I click the "About" menu option
    Then I should be redirected to the Sauce Labs website

  @navigation
  Scenario: Logout from navigation menu
    When I am on the products page
    And I click the "menu" button
    And I click the "Logout" menu option
    Then I should be on the login page
    And I should see the login form

  @navigation
  Scenario: Reset app state from menu
    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    And I click the "menu" button
    And I click the "Reset App State" menu option
    Then the cart should be empty
    And the cart badge should not be visible

  @navigation
  Scenario: Navigate to cart from any page
    When I am on the products page
    And I add "Sauce Labs Backpack" to cart
    And I click on product "Sauce Labs Backpack"
    And I click the shopping cart icon
    Then I should be on the cart page

  @navigation
  Scenario: Navigate using browser back button
    When I am on the products page
    And I click on product "Sauce Labs Backpack"
    And I navigate back using browser
    Then I should be on the products page

  @navigation
  Scenario: Navigate using browser forward button
    When I am on the products page
    And I click on product "Sauce Labs Backpack"
    And I navigate back using browser
    And I navigate forward using browser
    Then I should be on the product detail page

  @navigation
  Scenario: Direct URL navigation to cart
    When I navigate to "/cart.html"
    Then I should be on the cart page

  @navigation
  Scenario: Direct URL navigation to checkout
    When I add "Sauce Labs Backpack" to cart
    And I navigate to "/checkout-step-one.html"
    Then I should be on the checkout information page

  @navigation
  Scenario: Menu accessibility from different pages
    When I am on the products page
    Then the menu button should be visible
    When I click on product "Sauce Labs Backpack"
    Then the menu button should be visible
    When I navigate to "/cart.html"
    Then the menu button should be visible

  @navigation
  Scenario: Header logo visibility
    When I am on the products page
    Then I should see the "Swag Labs" logo
    When I click on product "Sauce Labs Backpack"
    Then I should see the "Swag Labs" logo
    When I navigate to "/cart.html"
    Then I should see the "Swag Labs" logo

  @navigation
  Scenario: Cart badge visibility across pages
    When I add "Sauce Labs Backpack" to cart
    Then the cart badge should show "1" on the products page
    When I click on product "Sauce Labs Bike Light"
    Then the cart badge should show "1" on the product detail page
    When I navigate to "/cart.html"
    Then the cart badge should show "1" on the cart page

  @navigation
  Scenario: Breadcrumb navigation on product details
    When I am on the products page
    And I click on product "Sauce Labs Backpack"
    And I click the "Back to products" button
    Then I should be on the products page

  @accessibility @navigation
  Scenario: Keyboard navigation through menu
    When I am on the products page
    And I open the menu using keyboard
    Then I should be able to navigate menu items using Tab key
    And I should be able to activate menu items using Enter key

  @accessibility @navigation
  Scenario: Screen reader navigation support
    When I am on the products page
    Then navigation elements should have appropriate ARIA labels
    And the menu button should have accessible name

  @negative @navigation
  Scenario: Access protected pages without authentication
    When I logout
    And I navigate to "/inventory.html"
    Then I should be redirected to the login page
    When I navigate to "/cart.html"
    Then I should be redirected to the login page

  @navigation
  Scenario: Menu closes when clicking outside
    When I am on the products page
    And I click the "menu" button
    Then the navigation menu should be visible
    When I click outside the menu
    Then the navigation menu should be hidden

  @visual @navigation
  Scenario: Menu animation and transitions
    When I am on the products page
    And I click the "menu" button
    Then the menu should slide in smoothly
    When I close the menu
    Then the menu should slide out smoothly

