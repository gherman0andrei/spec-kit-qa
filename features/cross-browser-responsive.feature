Feature: Cross-Browser and Responsive Testing
  As a user on different devices and browsers
  I want the application to work consistently
  So that I have a good experience regardless of my platform

  Background:
    Given I am on the "login" page

  @cross-browser @smoke
  Scenario: Login functionality across browsers
    When I login as "valid_user"
    Then I should be logged in successfully
    And the products page should display correctly
    And all features should work as expected

  @cross-browser
  Scenario: Product catalog rendering across browsers
    When I login as "valid_user"
    And I am on the products page
    Then all products should display correctly
    And product images should load properly
    And layout should be consistent

  @cross-browser
  Scenario: Shopping cart functionality across browsers
    When I login as "valid_user"
    And I add products to cart
    And I view the cart
    Then cart functionality should work identically
    And cart display should be correct

  @cross-browser
  Scenario: Checkout process across browsers
    When I login as "valid_user"
    And I complete a full checkout
    Then all checkout steps should work properly
    And form submissions should succeed

  @responsive @mobile
  Scenario: Mobile responsive layout - Login
    Given I am using a mobile viewport
    When I am on the login page
    Then the login form should be mobile-friendly
    And buttons should be appropriately sized
    And text should be readable without zooming

  @responsive @mobile
  Scenario: Mobile responsive layout - Products
    Given I am using a mobile viewport
    When I login as "valid_user"
    Then products should stack vertically
    And images should scale appropriately
    And the layout should adapt to screen size

  @responsive @mobile
  Scenario: Touch interactions on mobile
    Given I am using a mobile viewport
    When I login as "valid_user"
    And I tap on products
    And I use touch gestures
    Then all interactions should work smoothly
    And buttons should be easy to tap

  @responsive @tablet
  Scenario: Tablet responsive layout
    Given I am using a tablet viewport
    When I login as "valid_user"
    Then the layout should optimize for tablet size
    And navigation should be tablet-friendly
    And content should be appropriately sized

  @responsive
  Scenario: Responsive cart badge
    Given I am using different viewport sizes
    When I login as "valid_user"
    And I add items to cart
    Then the cart badge should be visible at all sizes
    And should be positioned correctly

  @responsive
  Scenario: Responsive navigation menu
    Given I am using a mobile viewport
    When I login as "valid_user"
    And I open the menu
    Then the menu should overlay properly
    And menu items should be easily tappable

  @responsive
  Scenario: Responsive checkout form
    Given I am using a mobile viewport
    When I login as "valid_user"
    And I proceed to checkout
    Then the form should be mobile-optimized
    And form fields should be easy to fill on mobile

  @responsive
  Scenario: Orientation changes
    Given I am using a mobile viewport
    When I login as "valid_user"
    And I rotate the device orientation
    Then the layout should adapt smoothly
    And content should remain accessible

  @responsive
  Scenario: Viewport breakpoints
    When I test different viewport widths:
      | width | device_type |
      | 320   | mobile      |
      | 768   | tablet      |
      | 1024  | desktop     |
      | 1920  | large       |
    Then the layout should be appropriate for each size
    And all features should remain functional

  @cross-browser
  Scenario: Browser-specific CSS rendering
    When I login as "valid_user"
    And I check layout across browsers
    Then CSS should render consistently
    And flexbox/grid layouts should work properly
    And vendor prefixes should handle differences

  @cross-browser
  Scenario: JavaScript compatibility
    When I test across different browsers
    Then all JavaScript features should work
    And ES6+ features should be transpiled if needed
    And polyfills should cover older browsers

  @responsive
  Scenario: Font scaling and readability
    Given I test different screen sizes
    When I login as "valid_user"
    Then fonts should scale appropriately
    And text should remain readable
    And line heights should be comfortable

  @responsive
  Scenario: Image responsiveness
    Given I am using different viewports
    When I login as "valid_user"
    Then product images should scale appropriately
    And images should not be distorted
    And images should load efficiently for device

  @cross-browser @performance
  Scenario: Performance across browsers
    When I test in different browsers
    Then page load times should be acceptable
    And interactions should be responsive
    And memory usage should be reasonable

  @responsive
  Scenario: Mobile product detail view
    Given I am using a mobile viewport
    When I login as "valid_user"
    And I click on a product
    Then the product detail should display properly
    And all information should be accessible
    And navigation should be easy

  @responsive
  Scenario: Mobile cart management
    Given I am using a mobile viewport
    When I login as "valid_user"
    And I add products to cart
    And I manage cart items
    Then cart operations should work smoothly
    And UI should be touch-friendly

