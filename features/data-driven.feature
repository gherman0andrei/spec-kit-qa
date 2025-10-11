Feature: Data-Driven Testing
  As a tester
  I want to verify functionality with different data sets
  So that I can ensure the application handles various inputs correctly

  Background:
    Given I am on the "login" page

  @data-driven @smoke
  Scenario Outline: Login with multiple valid users
    When I enter "<username>" in the "username" field
    And I enter "<password>" in the "password" field
    And I click the login button
    Then I should be logged in
    And the current URL should contain "/inventory.html"

    Examples:
      | username                | password     |
      | standard_user           | secret_sauce |
      | problem_user            | secret_sauce |
      | performance_glitch_user | secret_sauce |
      | error_user              | secret_sauce |
      | visual_user             | secret_sauce |

  @data-driven @negative
  Scenario Outline: Login with invalid credentials
    When I enter "<username>" in the "username" field
    And I enter "<password>" in the "password" field
    And I click the login button
    Then the login should fail
    And I should see an error message

    Examples:
      | username      | password        |
      |               | secret_sauce    |
      | standard_user |                 |
      |               |                 |
      | invalid_user  | secret_sauce    |
      | standard_user | wrong_password  |
      | admin         | admin123        |
      | test123       | test123         |

  @data-driven
  Scenario Outline: Add different products to cart
    When I login as "valid_user"
    And I add "<product_name>" to cart
    Then the cart badge should show "1"
    And I click the shopping cart icon
    Then I should see "<product_name>" in the cart
    And the price should be "<price>"

    Examples:
      | product_name                      | price  |
      | Sauce Labs Backpack               | $29.99 |
      | Sauce Labs Bike Light             | $9.99  |
      | Sauce Labs Bolt T-Shirt           | $15.99 |
      | Sauce Labs Fleece Jacket          | $49.99 |
      | Sauce Labs Onesie                 | $7.99  |
      | Test.allTheThings() T-Shirt (Red) | $15.99 |

  @data-driven
  Scenario Outline: Checkout with different customer information
    When I login as "valid_user"
    And I add "Sauce Labs Backpack" to cart
    And I proceed to checkout
    And I enter checkout information:
      | field      | value        |
      | First Name | <first_name> |
      | Last Name  | <last_name>  |
      | Zip Code   | <zip_code>   |
    And I click continue
    Then I should see the checkout overview page

    Examples:
      | first_name | last_name | zip_code |
      | John       | Doe       | 12345    |
      | Jane       | Smith     | 90210    |
      | Bob        | Johnson   | 10001    |
      | Alice      | Williams  | 94102    |
      | Charlie    | Brown     | 60601    |

  @data-driven @negative
  Scenario Outline: Invalid checkout information
    When I login as "valid_user"
    And I add "Sauce Labs Backpack" to cart
    And I proceed to checkout
    And I enter checkout information:
      | field      | value        |
      | First Name | <first_name> |
      | Last Name  | <last_name>  |
      | Zip Code   | <zip_code>   |
    And I click continue
    Then I should see an error message containing "<error_message>"

    Examples:
      | first_name | last_name | zip_code | error_message            |
      |            | Doe       | 12345    | First Name is required   |
      | John       |           | 12345    | Last Name is required    |
      | John       | Doe       |          | Postal Code is required  |
      |            |           |          | First Name is required   |

  @data-driven
  Scenario Outline: Product sorting verification
    When I login as "valid_user"
    And I select sort option "<sort_option>"
    Then the first product should be "<first_product>"
    And the last product should be "<last_product>"

    Examples:
      | sort_option           | first_product                     | last_product            |
      | Name (A to Z)         | Sauce Labs Backpack               | Test.allTheThings()...  |
      | Name (Z to A)         | Test.allTheThings()...            | Sauce Labs Backpack     |
      | Price (low to high)   | Sauce Labs Onesie                 | Sauce Labs Fleece Jacket|
      | Price (high to low)   | Sauce Labs Fleece Jacket          | Sauce Labs Onesie       |

  @data-driven
  Scenario Outline: Multiple items checkout price calculation
    When I login as "valid_user"
    And I add the following products to cart:
      | product                |
      | <product1>             |
      | <product2>             |
    And I proceed to checkout overview
    Then the item total should be "<item_total>"
    And the tax should be "<tax>"
    And the total should be "<total>"

    Examples:
      | product1                | product2              | item_total | tax   | total  |
      | Sauce Labs Backpack     | Sauce Labs Bike Light | $39.98     | $3.20 | $43.18 |
      | Sauce Labs Bolt T-Shirt | Sauce Labs Onesie     | $23.98     | $1.92 | $25.90 |

  @data-driven
  Scenario Outline: Browser compatibility testing
    When I use browser "<browser>"
    And I login as "valid_user"
    And I perform basic shopping workflow
    Then all features should work correctly in "<browser>"

    Examples:
      | browser |
      | chrome  |
      | firefox |
      | safari  |
      | edge    |

  @data-driven
  Scenario Outline: Viewport testing
    When I set viewport to "<width>"x"<height>"
    And I login as "valid_user"
    Then the layout should be responsive
    And all content should be accessible

    Examples:
      | width | height | device_type    |
      | 375   | 667    | iPhone SE      |
      | 390   | 844    | iPhone 12      |
      | 768   | 1024   | iPad           |
      | 1024  | 768    | iPad Landscape |
      | 1280  | 720    | Desktop HD     |
      | 1920  | 1080   | Desktop FHD    |

  @data-driven @accessibility
  Scenario Outline: Form field accessibility
    When I am on the checkout page
    Then the "<field_name>" field should have:
      | attribute | value              |
      | label     | <label_text>       |
      | required  | <is_required>      |
      | type      | <input_type>       |

    Examples:
      | field_name | label_text       | is_required | input_type |
      | firstName  | First Name       | true        | text       |
      | lastName   | Last Name        | true        | text       |
      | postalCode | Zip/Postal Code  | true        | text       |

  @data-driven
  Scenario Outline: Special characters handling in checkout
    When I login as "valid_user"
    And I add a product to cart
    And I proceed to checkout
    And I enter "<input_value>" in "<field>" field
    Then the application should handle it as "<expected_behavior>"

    Examples:
      | field      | input_value        | expected_behavior |
      | First Name | José               | accept            |
      | First Name | François           | accept            |
      | Last Name  | O'Brien            | accept            |
      | Last Name  | Smith-Jones        | accept            |
      | Zip Code   | 12345-6789         | accept or validate|
      | First Name | Test123            | accept or validate|

  @data-driven
  Scenario Outline: User type specific behavior
    When I login as "<user_type>"
    And I complete a shopping workflow
    Then I should observe "<expected_behavior>"

    Examples:
      | user_type                | expected_behavior           |
      | standard_user            | normal functionality        |
      | problem_user             | image/UI issues             |
      | performance_glitch_user  | slow response times         |
      | error_user               | potential errors            |
      | visual_user              | visual differences          |

