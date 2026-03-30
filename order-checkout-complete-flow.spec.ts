// Complete Order Checkout Flow Test
// Comprehensive test covering the entire purchase journey from login to order confirmation
// Test covers: Login -> Browse Products -> Add to Cart -> Checkout -> Order Complete

import { test, expect } from '@playwright/test';

test.describe('Complete Order Checkout Flow', () => {
  test('Should complete a full purchase order from login to confirmation', async ({ page }) => {
    // ============================================================
    // STEP 1: Navigate to Application Login Page
    // ============================================================
    console.log('📍 Step 1: Navigating to SauceDemo login page...');
    await page.goto('https://www.saucedemo.com/');
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'order-flow-screenshots/01-login-page.png' });
    
    // Verify login page elements
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    console.log('✅ Login page loaded successfully');

    // ============================================================
    // STEP 2: User Authentication - Login with Valid Credentials
    // ============================================================
    console.log('📍 Step 2: Authenticating user with standard_user credentials...');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL(/inventory\.html/);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'order-flow-screenshots/02-logged-in-inventory.png' });
    
    // Verify user is logged in and inventory is displayed
    await expect(page.locator('text=Swag Labs').first()).toBeVisible();
    const inventoryItems = page.locator('[data-test="inventory-item"]');
    await expect(inventoryItems).toHaveCount(6);
    console.log('✅ User logged in successfully - 6 products available');

    // ============================================================
    // STEP 3: Browse and Select Product - Add to Cart
    // ============================================================
    console.log('📍 Step 3: Browsing products and adding items to cart...');
    
    // Add first product: Sauce Labs Backpack
    console.log('   📦 Adding "Sauce Labs Backpack" to cart...');
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.waitForLoadState('networkidle');
    let cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('1');
    await page.screenshot({ path: 'order-flow-screenshots/03-first-item-added.png' });
    console.log('   ✅ Sauce Labs Backpack added (Cart: 1 item)');
    
    // Add second product: Sauce Labs Bike Light
    console.log('   📦 Adding "Sauce Labs Bike Light" to cart...');
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.waitForLoadState('networkidle');
    await expect(cartBadge).toContainText('2');
    await page.screenshot({ path: 'order-flow-screenshots/04-second-item-added.png' });
    console.log('   ✅ Sauce Labs Bike Light added (Cart: 2 items)');

    // ============================================================
    // STEP 4: Navigate to Shopping Cart
    // ============================================================
    console.log('📍 Step 4: Navigating to shopping cart...');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.waitForURL(/cart\.html/);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'order-flow-screenshots/05-cart-page.png' });
    
    // Verify cart contents
    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(2);
    console.log('✅ Cart page loaded - 2 items in cart');
    
    // Verify cart item details
    await expect(page.locator('text=Sauce Labs Backpack')).toBeVisible();
    await expect(page.locator('text=Sauce Labs Bike Light')).toBeVisible();
    console.log('✅ Cart items verified');

    // ============================================================
    // STEP 5: Proceed to Checkout - Step 1 (Shipping Information)
    // ============================================================
    console.log('📍 Step 5: Proceeding to checkout - entering shipping information...');
    await page.locator('[data-test="checkout"]').click();
    await page.waitForURL(/checkout-step-one\.html/);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'order-flow-screenshots/06-checkout-step-1-form.png' });
    
    // Verify checkout form is displayed
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
    console.log('✅ Checkout form loaded');
    
    // Fill in shipping information
    console.log('   📝 Filling shipping details...');
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('94105');
    await page.screenshot({ path: 'order-flow-screenshots/07-checkout-form-filled.png' });
    console.log('   ✅ Shipping details entered: John Doe, ZIP 94105');

    // ============================================================
    // STEP 6: Continue to Checkout - Step 2 (Order Review)
    // ============================================================
    console.log('📍 Step 6: Continuing to order review page...');
    await page.locator('[data-test="continue"]').click();
    await page.waitForURL(/checkout-step-two\.html/);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'order-flow-screenshots/08-checkout-step-2-review.png' });
    
    // Verify order review page
    const overviewItems = page.locator('[data-test="inventory-item"]');
    await expect(overviewItems).toHaveCount(2);
    console.log('✅ Order review page loaded with 2 items');
    
    // Verify pricing information
    console.log('   💰 Verifying pricing details...');
    await expect(page.locator('[data-test="subtotal-label"]')).toBeVisible();
    await expect(page.locator('[data-test="tax-label"]')).toBeVisible();
    await expect(page.locator('[data-test="total-label"]')).toBeVisible();
    
    // Get order totals for logging
    const subtotalText = await page.locator('[data-test="subtotal-label"]').textContent();
    const taxText = await page.locator('[data-test="tax-label"]').textContent();
    const totalText = await page.locator('[data-test="total-label"]').textContent();
    
    console.log(`   ✅ Order totals calculated:`);
    console.log(`       ${subtotalText}`);
    console.log(`       ${taxText}`);
    console.log(`       ${totalText}`);

    // ============================================================
    // STEP 7: Complete Order - Click Finish Button
    // ============================================================
    console.log('📍 Step 7: Completing order by clicking Finish...');
    await page.locator('[data-test="finish"]').click();
    await page.waitForURL(/checkout-complete\.html/);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'order-flow-screenshots/09-order-confirmation.png' });
    console.log('✅ Order completion page reached');

    // ============================================================
    // STEP 8: Verify Order Completion
    // ============================================================
    console.log('📍 Step 8: Verifying order completion...');
    
    // Verify completion message
    const completionHeader = page.locator('[data-test="complete-header"]');
    await expect(completionHeader).toBeVisible();
    const headerText = await completionHeader.textContent();
    console.log(`   ✅ Completion message: "${headerText}"`);
    
    // Verify confirmation text
    const completionText = page.locator('[data-test="complete-text"]');
    await expect(completionText).toBeVisible();
    const confirmationText = await completionText.textContent();
    console.log(`   ✅ Confirmation details: "${confirmationText}"`);
    
    // Capture final confirmation screenshot
    await page.screenshot({ path: 'order-flow-screenshots/10-final-confirmation.png' });

    // ============================================================
    // FINAL VERIFICATION
    // ============================================================
    console.log('📍 Final Verification: Checking order success indicators...');
    
    // Verify page contains success indicators
    await expect(page.locator('text=Thank you for your order')).toBeVisible();
    console.log('✅ "Thank you for your order" message displayed');
    
    // Verify we're on the correct page
    const currentUrl = page.url();
    expect(currentUrl).toContain('checkout-complete');
    console.log(`✅ On correct page: ${currentUrl}`);
    
    // Verify back home button is available
    const backHomeButton = page.locator('[data-test="back-to-products"]');
    if (await backHomeButton.count() > 0) {
      await expect(backHomeButton).toBeVisible();
      console.log('✅ Back to products option available');
    }

    // ============================================================
    // ORDER COMPLETION SUMMARY
    // ============================================================
    console.log('\n' + '='.repeat(60));
    console.log('🎉 ORDER SUCCESSFULLY COMPLETED!');
    console.log('='.repeat(60));
    console.log('Order Summary:');
    console.log('  • User: John Doe');
    console.log('  • Postal Code: 94105');
    console.log('  • Items: 2 products');
    console.log('    - Sauce Labs Backpack');
    console.log('    - Sauce Labs Bike Light');
    console.log('  • Status: Confirmed & Completed ✅');
    console.log('  • Screenshots: 10 images captured');
    console.log('='.repeat(60) + '\n');
  });
});
