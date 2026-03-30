# SCRUM-101: E-Commerce Checkout Workflow

## User Story

As an online shopper, I want to complete my purchase with a secure and intuitive checkout process so that I can buy products efficiently and securely.

---

## Application Details

**Application URL:** https://www.saucedemo.com/

**Test Credentials:**
- Username: `standard_user`
- Password: `secret_sauce`

**Alternative Test Accounts:**
- `problem_user` (login possible, UI issues)
- `performance_glitch_user` (slow load times)
- `locked_out_user` (locked account)

---

## Acceptance Criteria

### AC1: User Login and Product Selection
- [ ] User can successfully login with valid credentials
- [ ] User is redirected to the product inventory page after login
- [ ] User can view a list of available products with prices
- [ ] User can add products to cart by clicking "Add to Cart" button
- [ ] Product is added to cart and cart count is updated
- [ ] User can add multiple different products to cart

### AC2: Cart Viewing and Management
- [ ] User can access cart by clicking the cart icon
- [ ] Cart displays all added products with quantities
- [ ] Cart displays product prices and total price
- [ ] User can increase/decrease product quantity in cart
- [ ] User can remove products from cart
- [ ] Cart count updates correctly after removals
- [ ] User can proceed to checkout from cart page

### AC3: Checkout Process - Shipping Information
- [ ] User can proceed to checkout from cart
- [ ] Checkout form requests First Name, Last Name, and Postal Code
- [ ] Form validation shows error messages for empty fields
- [ ] Form validation shows error messages for invalid postal codes (non-numeric)
- [ ] User can fill in valid shipping information
- [ ] User can continue to next step after providing valid information

### AC4: Checkout Process - Payment
- [ ] Payment step displays order summary with all items
- [ ] Payment step shows subtotal, tax, and total amount
- [ ] User can review all order details before confirmation
- [ ] User can finish the checkout process
- [ ] Order confirmation page is displayed

### AC5: Order Confirmation
- [ ] Confirmation page displays success message ("Thank you for your order")
- [ ] Confirmation page displays order number or reference
- [ ] User can return to product page after successful order
- [ ] User is logged out after returning from confirmation

### AC6: Error Handling and Edge Cases
- [ ] Invalid login credentials show appropriate error message
- [ ] User session is maintained during checkout
- [ ] Duplicate items in cart are handled correctly (quantity increases)
- [ ] Special characters in name fields are handled properly
- [ ] Very long postal codes are validated correctly
- [ ] User can navigate back from confirmation page

### AC7: Product Sorting and Filtering
- [ ] User can sort products by "Name (A to Z)"
- [ ] User can sort products by "Name (Z to A)"
- [ ] User can sort products by "Price (Low to High)"
- [ ] User can sort products by "Price (High to Low)"
- [ ] Sorting does not affect items already in cart

---

## Testing Scope

### Browser Compatibility
- Chrome/Chromium
- Firefox
- Safari (if applicable)

### Devices
- Desktop (Primary focus)
- Tablet (Secondary)

### Test Environments
- Production-like test environment
- No API mocking required (use live application)

### Out of Scope
- Mobile app testing (web only)
- Performance benchmarking beyond basic load times
- Security penetration testing
- Database validation

---

## Known Issues / Notes

- Application uses standard HTML elements (no complex frameworks)
- Selectors are stable and should be reliable
- No dynamic content loading or single-page framework complexity

---

## Success Criteria

- All acceptance criteria must be validated
- Both happy path and error scenarios covered
- All major workflows tested (login → add to cart → checkout → confirm)
- Tests executable on multiple browsers
- Test execution time < 5 minutes for full suite
