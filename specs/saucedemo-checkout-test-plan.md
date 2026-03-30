# SauceDemo E-Commerce Checkout Test Plan

## Application Overview

This is a comprehensive test plan for the SauceDemo E-Commerce application covering the complete checkout workflow. The application is a web-based shopping platform that allows users to browse products, manage their shopping cart, and complete the checkout process. The test plan is organized into logical test suites covering login, product browsing, shopping cart operations, checkout, order confirmation, and error handling scenarios. All test scenarios are designed to be executed on the Chromium browser and cover both happy path and negative testing scenarios.

## Test Scenarios

### 1. Login & Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC-101: Successful login with valid credentials

**File:** `tests/login-authentication/TC-101-valid-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed with username and password input fields
    - expect: Logo 'Swag Labs' is visible
    - expect: Login button is present
  2. Enter 'standard_user' in the Username field
    - expect: Username 'standard_user' is visible in the Username field
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled (hidden chars shown)
    - expect: Login button is enabled
  4. Click the Login button
    - expect: User is redirected to the products inventory page (URL: /inventory.html)
    - expect: Page title shows 'Swag Labs'
    - expect: Product list is displayed with at least 6 products

#### 1.2. TC-102: Login with invalid password

**File:** `tests/login-authentication/TC-102-invalid-password.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is loaded and ready for input
  2. Enter 'standard_user' in the Username field
    - expect: Username is entered correctly
  3. Enter 'invalid_password' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: Error message is displayed: 'Epic sadface: Username and password do not match any user in this service'
    - expect: User remains on the login page
    - expect: Username and password fields are still visible

#### 1.3. TC-103: Login with invalid username

**File:** `tests/login-authentication/TC-103-invalid-username.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'invalid_user' in the Username field
    - expect: Username is entered
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: Error message is displayed: 'Epic sadface: Username and password do not match any user in this service'
    - expect: User remains on the login page

#### 1.4. TC-104: Login with empty username field

**File:** `tests/login-authentication/TC-104-empty-username.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
    - expect: Username and Password fields are empty
  2. Leave Username field empty and enter 'secret_sauce' in Password field
    - expect: Username field remains empty
    - expect: Password field is filled
  3. Click the Login button
    - expect: Error message is displayed indicating username is required
    - expect: User remains on login page

#### 1.5. TC-105: Login with empty password field

**File:** `tests/login-authentication/TC-105-empty-password.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'standard_user' in Username field and leave Password field empty
    - expect: Username field is filled
    - expect: Password field remains empty
  3. Click the Login button
    - expect: Error message is displayed indicating password is required
    - expect: User remains on login page

#### 1.6. TC-106: Login with locked out user account

**File:** `tests/login-authentication/TC-106-locked-out-user.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'locked_out_user' in Username field and 'secret_sauce' in Password field
    - expect: Both fields are populated
  3. Click the Login button
    - expect: Error message is displayed: 'Epic sadface: Sorry, this user has been locked out.'
    - expect: User remains on login page

### 2. Product Browsing & Sorting

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC-201: View product inventory

**File:** `tests/product-browsing/TC-201-view-products.spec.ts`

**Steps:**
  1. Login with valid credentials (standard_user / secret_sauce)
    - expect: User is logged in and on inventory page
  2. Verify all products are displayed
    - expect: 6 products are displayed: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red)
    - expect: Each product shows name, description, price, and 'Add to cart' button
    - expect: All prices are visible: $29.99, $9.99, $15.99, $49.99, $7.99, $15.99

#### 2.2. TC-202: Sort products by Name (A to Z)

**File:** `tests/product-browsing/TC-202-sort-name-az.spec.ts`

**Steps:**
  1. Login and navigate to products page
    - expect: Products page is displayed with sorting dropdown visible
  2. Select 'Name (A to Z)' from sorting dropdown
    - expect: Products are sorted alphabetically by name
    - expect: First product shown is 'Sauce Labs Backpack'
    - expect: Order is: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test T-Shirt

#### 2.3. TC-203: Sort products by Name (Z to A)

**File:** `tests/product-browsing/TC-203-sort-name-za.spec.ts`

**Steps:**
  1. Login and navigate to products page
    - expect: Products page is displayed
  2. Select 'Name (Z to A)' from sorting dropdown
    - expect: Products are sorted in reverse alphabetical order
    - expect: First product shown is 'Test.allTheThings() T-Shirt (Red)'
    - expect: Last product shown is 'Sauce Labs Backpack'

#### 2.4. TC-204: Sort products by Price (Low to High)

**File:** `tests/product-browsing/TC-204-sort-price-low-high.spec.ts`

**Steps:**
  1. Login and navigate to products page
    - expect: Products page is displayed with default sorting
  2. Select 'Price (low to high)' from sorting dropdown
    - expect: Products are sorted by price in ascending order
    - expect: First product is 'Sauce Labs Onesie' ($7.99)
    - expect: Last product is 'Sauce Labs Fleece Jacket' ($49.99)

#### 2.5. TC-205: Sort products by Price (High to Low)

**File:** `tests/product-browsing/TC-205-sort-price-high-low.spec.ts`

**Steps:**
  1. Login and navigate to products page
    - expect: Products page is loaded
  2. Select 'Price (high to low)' from sorting dropdown
    - expect: Products are sorted by price in descending order
    - expect: First product is 'Sauce Labs Fleece Jacket' ($49.99)
    - expect: Last product is 'Sauce Labs Onesie' ($7.99)

#### 2.6. TC-206: Verify sorting does not affect cart contents

**File:** `tests/product-browsing/TC-206-sorting-preserve-cart.spec.ts`

**Steps:**
  1. Login and add 'Sauce Labs Backpack' to cart
    - expect: Product is added to cart
    - expect: Cart count shows '1'
  2. Sort products by 'Price (high to low)'
    - expect: Products are reordered
    - expect: Cart count still shows '1'
  3. Click on cart icon to view cart
    - expect: Cart still contains 'Sauce Labs Backpack'
    - expect: Cart is not cleared by sorting operation

### 3. Shopping Cart Operations

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC-301: Add single product to cart

**File:** `tests/shopping-cart/TC-301-add-single-product.spec.ts`

**Steps:**
  1. Login with valid credentials
    - expect: User is on products page
  2. Click 'Add to cart' button for 'Sauce Labs Backpack'
    - expect: Button changes from 'Add to cart' to 'Remove'
    - expect: Cart badge appears in header showing '1'
  3. Verify product is added to cart by clicking cart icon
    - expect: Cart page displays the Backpack
    - expect: Quantity is shown as '1'
    - expect: Price shows '$29.99'

#### 3.2. TC-302: Add multiple different products to cart

**File:** `tests/shopping-cart/TC-302-add-multiple-products.spec.ts`

**Steps:**
  1. Login with valid credentials
    - expect: User is on products page
  2. Add 'Sauce Labs Backpack' to cart
    - expect: Cart badge shows '1'
  3. Add 'Sauce Labs Bike Light' to cart
    - expect: Cart badge shows '2'
  4. Add 'Sauce Labs Bolt T-Shirt' to cart
    - expect: Cart badge shows '3'
  5. Click cart icon to view cart
    - expect: Cart contains 3 different products
    - expect: Each product shows quantity '1'
    - expect: Prices are correct: $29.99, $9.99, $15.99

#### 3.3. TC-303: Add same product multiple times

**File:** `tests/shopping-cart/TC-303-add-duplicate-products.spec.ts`

**Steps:**
  1. Login and add 'Sauce Labs Backpack' to cart
    - expect: Product is added, cart badge shows '1'
  2. Click 'Add to cart' for 'Sauce Labs Backpack' again
    - expect: Button remains as 'Remove'
    - expect: Cart badge shows '2'
  3. Click cart icon to view cart contents
    - expect: Cart shows 'Sauce Labs Backpack' with quantity '2'
    - expect: Price for this item appears once

#### 3.4. TC-304: View cart with multiple items

**File:** `tests/shopping-cart/TC-304-view-cart.spec.ts`

**Steps:**
  1. Add 2 different products to cart (Backpack, Bike Light)
    - expect: Both products added successfully
  2. Click on cart icon
    - expect: Cart page is displayed with 'Your Cart' heading
    - expect: QTY column shows '1' for each item
    - expect: Description column shows product names and descriptions
    - expect: Prices are visible: $29.99 and $9.99

#### 3.5. TC-305: Remove product from cart

**File:** `tests/shopping-cart/TC-305-remove-product.spec.ts`

**Steps:**
  1. Add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' to cart
    - expect: Both products added, cart badge shows '2'
  2. Click cart icon to view cart
    - expect: Cart shows 2 items
  3. Click 'Remove' button for 'Sauce Labs Backpack'
    - expect: Backpack is removed from cart
    - expect: Only 'Sauce Labs Bike Light' remains
    - expect: Cart badge updated to show '1'

#### 3.6. TC-306: Empty cart completely

**File:** `tests/shopping-cart/TC-306-empty-cart.spec.ts`

**Steps:**
  1. Add multiple products to cart (at least 3)
    - expect: Products are added to cart
  2. Click cart icon
    - expect: Cart page displays all items
  3. Click 'Remove' for each product until cart is empty
    - expect: Each product is removed on click
    - expect: Cart becomes empty
    - expect: No items are displayed in cart

#### 3.7. TC-307: Continue shopping from cart

**File:** `tests/shopping-cart/TC-307-continue-shopping.spec.ts`

**Steps:**
  1. Add a product to cart and navigate to cart page
    - expect: Cart page is displayed with items
  2. Click 'Continue Shopping' button
    - expect: User is redirected back to products page
    - expect: Cart contents are preserved (badge still shows correct count)

### 4. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC-401: Proceed to checkout from cart

**File:** `tests/checkout-process/TC-401-proceed-checkout.spec.ts`

**Steps:**
  1. Add products to cart and navigate to cart page
    - expect: Cart page is displayed with items and total price
  2. Click 'Checkout' button
    - expect: User is redirected to checkout step one page (URL: /checkout-step-one.html)
    - expect: Page title shows 'Swag Labs'
    - expect: Heading shows 'Checkout: Your Information'

#### 4.2. TC-402: Fill checkout form with valid information

**File:** `tests/checkout-process/TC-402-valid-checkout-info.spec.ts`

**Steps:**
  1. Add product to cart and click Checkout
    - expect: Checkout Step One form is displayed
  2. Enter 'John' in First Name field
    - expect: First Name field shows 'John'
  3. Enter 'Doe' in Last Name field
    - expect: Last Name field shows 'Doe'
  4. Enter '12345' in Zip/Postal Code field
    - expect: Zip/Postal Code field shows '12345'
  5. Click 'Continue' button
    - expect: User is redirected to checkout step two page (URL: /checkout-step-two.html)
    - expect: No error messages are displayed

#### 4.3. TC-403: Checkout with empty First Name

**File:** `tests/checkout-process/TC-403-empty-first-name.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: Checkout form is displayed
  2. Leave First Name empty, enter 'Doe' and '12345' in other fields
    - expect: First Name field is empty
    - expect: Other fields are filled
  3. Click 'Continue' button
    - expect: Error message is displayed: 'Error: First Name is required'
    - expect: User remains on checkout step one page

#### 4.4. TC-404: Checkout with empty Last Name

**File:** `tests/checkout-process/TC-404-empty-last-name.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: Checkout form is displayed
  2. Enter 'John' and '12345' but leave Last Name empty
    - expect: First Name and Zip fields are filled
    - expect: Last Name field is empty
  3. Click 'Continue' button
    - expect: Error message is displayed: 'Error: Last Name is required'
    - expect: User remains on checkout step one page

#### 4.5. TC-405: Checkout with empty Postal Code

**File:** `tests/checkout-process/TC-405-empty-postal-code.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: Checkout form is displayed
  2. Enter 'John' and 'Doe' but leave Postal Code empty
    - expect: First Name and Last Name are filled
    - expect: Postal Code field is empty
  3. Click 'Continue' button
    - expect: Error message is displayed: 'Error: Postal Code is required'
    - expect: User remains on checkout step one page

#### 4.6. TC-406: Checkout with invalid postal code (non-numeric)

**File:** `tests/checkout-process/TC-406-invalid-postal-code.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: Checkout form is displayed
  2. Enter 'John', 'Doe', and 'ABCDE' as postal code
    - expect: All fields are filled with provided values
  3. Click 'Continue' button
    - expect: Error message is displayed indicating invalid postal code
    - expect: User remains on checkout step one page

#### 4.7. TC-407: Cancel checkout from step one

**File:** `tests/checkout-process/TC-407-cancel-checkout.spec.ts`

**Steps:**
  1. Proceed to checkout step one with items in cart
    - expect: Checkout form is displayed
  2. Click 'Cancel' button
    - expect: User is redirected back to cart page (URL: /cart.html)
    - expect: Cart contents are preserved
    - expect: Items and prices are still visible

#### 4.8. TC-408: Review checkout overview before confirmation

**File:** `tests/checkout-process/TC-408-checkout-overview.spec.ts`

**Steps:**
  1. Fill checkout step one with valid info and click Continue
    - expect: Checkout step two page is displayed with heading 'Checkout: Overview'
  2. Verify order summary is displayed correctly
    - expect: Order items are shown with quantities and prices
    - expect: Payment Information section shows 'SauceCard #31337'
    - expect: Shipping Information section shows 'Free Pony Express Delivery!'
  3. Verify price breakdown is visible
    - expect: Item total is displayed
    - expect: Tax amount is displayed
    - expect: Total amount is displayed
    - expect: Total calculation is correct (items + tax)

#### 4.9. TC-409: Cancel checkout from step two

**File:** `tests/checkout-process/TC-409-cancel-step-two.spec.ts`

**Steps:**
  1. Proceed to checkout step two
    - expect: Order overview is displayed
  2. Click 'Cancel' button
    - expect: User is redirected back to cart page
    - expect: Cart contents are preserved

### 5. Order Confirmation

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC-501: Complete order successfully

**File:** `tests/order-confirmation/TC-501-order-complete.spec.ts`

**Steps:**
  1. Complete checkout process up to order overview page
    - expect: Checkout overview is displayed with Finish button
  2. Click 'Finish' button to complete order
    - expect: User is redirected to order confirmation page (URL: /checkout-complete.html)
  3. Verify order confirmation page displays
    - expect: Page shows heading 'Checkout: Complete!'
    - expect: Success message 'Thank you for your order!' is displayed
    - expect: Message 'Your order has been dispatched, and will arrive just as fast as the pony can get there!' is shown

#### 5.2. TC-502: Order confirmation has Back Home button

**File:** `tests/order-confirmation/TC-502-back-home-button.spec.ts`

**Steps:**
  1. Complete order successfully and view confirmation page
    - expect: Order confirmation page is displayed
  2. Verify 'Back Home' button is present
    - expect: 'Back Home' button is visible on the confirmation page

#### 5.3. TC-503: Return to products from confirmation

**File:** `tests/order-confirmation/TC-503-return-home.spec.ts`

**Steps:**
  1. Complete order and view confirmation page
    - expect: Confirmation page is displayed
  2. Click 'Back Home' button
    - expect: User is redirected to products page (URL: /inventory.html)
    - expect: Product list is displayed
    - expect: Cart badge is reset or shows correct count

### 6. Error Handling & Validation

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC-601: Validation error messages are clear and helpful

**File:** `tests/error-handling/TC-601-error-messages.spec.ts`

**Steps:**
  1. Attempt login with invalid credentials
    - expect: Clear error message is displayed
    - expect: Error message indicates the specific issue (invalid username or password)
  2. Proceed to checkout and submit empty form
    - expect: Specific error messages indicate which fields are required

#### 6.2. TC-602: Session maintained during checkout

**File:** `tests/error-handling/TC-602-session-maintained.spec.ts`

**Steps:**
  1. Login and add products to cart
    - expect: Products are in cart
  2. Proceed through all checkout steps
    - expect: User remains logged in throughout checkout
    - expect: Cart maintains items through all pages
  3. Cancel at any step and verify still logged in
    - expect: User remains authenticated
    - expect: Can navigate to different pages

#### 6.3. TC-603: Handling form submission with special characters in name

**File:** `tests/error-handling/TC-603-special-characters.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: Checkout form is displayed
  2. Enter special characters in First Name field: 'John@#$'
    - expect: Special characters are accepted in the field
  3. Fill other fields correctly and click Continue
    - expect: Form submission is successful or displays appropriate error if special characters are not allowed

#### 6.4. TC-604: Very long postal code handling

**File:** `tests/error-handling/TC-604-long-postal-code.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: Checkout form is displayed
  2. Enter a very long postal code: '123456789012345'
    - expect: Field accepts the input or truncates to reasonable length
  3. Fill other fields and attempt to continue
    - expect: System either accepts valid numeric code or shows appropriate validation error

#### 6.5. TC-605: Error message close button functionality

**File:** `tests/error-handling/TC-605-error-close-button.spec.ts`

**Steps:**
  1. Trigger a validation error (e.g., empty required field)
    - expect: Error message is displayed with a close button
  2. Click the close button on the error message
    - expect: Error message is dismissed/closed
    - expect: Form is still visible for correction

### 7. Edge Cases & Boundary Testing

**Seed:** `tests/seed.spec.ts`

#### 7.1. TC-701: Add all products to cart

**File:** `tests/edge-cases/TC-701-add-all-products.spec.ts`

**Steps:**
  1. Login to products page
    - expect: 6 products are available
  2. Click 'Add to cart' for each of the 6 products
    - expect: Each product is added successfully
    - expect: Cart badge updates after each addition
    - expect: Final cart badge shows '6'
  3. View cart page
    - expect: All 6 products are displayed
    - expect: Quantities show '1' for each
    - expect: Total price calculation includes all items

#### 7.2. TC-702: Add maximum quantity of single product

**File:** `tests/edge-cases/TC-702-max-quantity.spec.ts`

**Steps:**
  1. Login and add 'Sauce Labs Backpack' to cart 5 times
    - expect: Product is added multiple times
    - expect: Cart badge increases each time
  2. View cart page
    - expect: Backpack shows quantity '5'
    - expect: Price is calculated correctly (5 × $29.99)

#### 7.3. TC-703: Verify product link functionality

**File:** `tests/edge-cases/TC-703-product-links.spec.ts`

**Steps:**
  1. View products on inventory page
    - expect: Product names are displayed as links
  2. Click on product name link
    - expect: Product detail page or overlay loads
    - expect: Product information is displayed

#### 7.4. TC-704: Navigation flow - back button handling

**File:** `tests/edge-cases/TC-704-back-button.spec.ts`

**Steps:**
  1. Navigate through multiple pages: Products → Cart → Checkout Step 1 → Checkout Step 2
    - expect: Each page loads correctly
  2. Use browser back button at checkout step 2
    - expect: User navigates back to checkout step 1
    - expect: Form data is preserved or cleared appropriately

#### 7.5. TC-705: Price calculation accuracy

**File:** `tests/edge-cases/TC-705-price-calculations.spec.ts`

**Steps:**
  1. Add multiple items with different prices to cart: Backpack ($29.99) + Onesie ($7.99) + Bolt T-Shirt ($15.99)
    - expect: All items are added to cart
  2. View cart and verify subtotal
    - expect: Subtotal = $53.97 (29.99 + 7.99 + 15.99)
  3. Proceed to checkout overview
    - expect: Item total matches cart subtotal
    - expect: Tax calculation is correct (approximately 8% of subtotal)
    - expect: Final total = item total + tax

#### 7.6. TC-706: Empty product name or price handling

**File:** `tests/edge-cases/TC-706-missing-product-info.spec.ts`

**Steps:**
  1. View products inventory page
    - expect: All products display complete information
    - expect: No missing names or prices

#### 7.7. TC-707: Checkout with minimum required information

**File:** `tests/edge-cases/TC-707-minimum-checkout-info.spec.ts`

**Steps:**
  1. Add single product to cart
    - expect: Product added
  2. Proceed to checkout with minimal valid data: First Name='A', Last Name='B', Postal='0'
    - expect: System accepts minimal but valid input
    - expect: Checkout proceeds to overview

#### 7.8. TC-708: Large number formatting in totals

**File:** `tests/edge-cases/TC-708-large-total-formatting.spec.ts`

**Steps:**
  1. Add expensive items multiple times to create large total (e.g., 5× Fleece Jacket = $249.95)
    - expect: All items added successfully
  2. View cart and checkout overview
    - expect: Large totals are formatted correctly with proper decimal places
    - expect: Currency symbol is displayed correctly

### 8. UI Element Validation & Visual Tests

**Seed:** `tests/seed.spec.ts`

#### 8.1. TC-801: Verify header elements on all pages

**File:** `tests/ui-validation/TC-801-header-elements.spec.ts`

**Steps:**
  1. Navigate through all main pages of the application (products, cart, checkout)
    - expect: Each page displays 'Swag Labs' logo in header
  2. Verify shopping cart icon is visible on all pages
    - expect: Cart icon with badge is visible on products page
    - expect: Cart badge updates correctly

#### 8.2. TC-802: Verify button states and labels

**File:** `tests/ui-validation/TC-802-button-validation.spec.ts`

**Steps:**
  1. View products page and verify Add to cart buttons
    - expect: All products have 'Add to cart' buttons
    - expect: Buttons are clickable
  2. Click Add to cart and verify button changes to Remove
    - expect: Button text changes from 'Add to cart' to 'Remove'
  3. View checkout pages and verify button labels
    - expect: Checkout step 1 has 'Continue' button
    - expect: Checkout step 2 has 'Finish' button

#### 8.3. TC-803: Verify form field types and attributes

**File:** `tests/ui-validation/TC-803-form-fields.spec.ts`

**Steps:**
  1. Proceed to checkout step one
    - expect: First Name field is text input
    - expect: Last Name field is text input
    - expect: Postal Code field is text input
  2. Attempt to interact with each field
    - expect: Fields are properly focusable
    - expect: Keyboard input works correctly

#### 8.4. TC-804: Verify data table structure in cart and checkout

**File:** `tests/ui-validation/TC-804-table-structure.spec.ts`

**Steps:**
  1. Add items to cart and view cart page
    - expect: Table headers are visible: QTY, Description
    - expect: Product data is displayed in rows
  2. Proceed to checkout overview
    - expect: Order items are displayed in table format
    - expect: All columns are properly aligned

#### 8.5. TC-805: Verify footer elements on all pages

**File:** `tests/ui-validation/TC-805-footer-elements.spec.ts`

**Steps:**
  1. Navigate to different pages (login, products, cart, checkout, confirmation)
    - expect: Footer is visible on all pages
  2. Verify footer content
    - expect: Social media links are present: Twitter, Facebook, LinkedIn
    - expect: Copyright information is displayed
