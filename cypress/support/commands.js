// ============================================
// Comandos customizados do Cypress
// ============================================

Cypress.Commands.add('login', (username, password) => {
  cy.session(username, () => {
    cy.visit('/login')
    cy.get('[data-qa="login-email"]').type(username)
    cy.get('[data-qa="login-password"]').type(password)
    cy.get('[data-qa="login-button"]').click()
    cy.url().should('include', '/account')
  })
})

Cypress.Commands.add('addProductToCart', (productIndex = 0) => {
  cy.get('.features_items .product-image-wrapper').eq(productIndex).within(() => {
    cy.get('a[href*="/product_details"]').first().click()
  })
  cy.get('.product-information').should('be.visible')
  cy.get('button.btn.btn-default.cart').click()
  cy.get('#cartModal').should('be.visible')
  cy.get('.modal-body u').should('contain', 'Cart')
})

Cypress.Commands.add('registerUser', (user) => {
  cy.visit('/signup')
  cy.get('[data-qa="signup-name"]').type(user.name)
  cy.get('[data-qa="signup-email"]').type(user.email)
  cy.get('[data-qa="signup-button"]').click()
  cy.url().should('include', '/signup')
  cy.get('#id_gender1').check()
  cy.get('[data-qa="password"]').type(user.password)
  cy.get('[data-qa="days"]').select(user.birthDay)
  cy.get('[data-qa="months"]').select(user.birthMonth)
  cy.get('[data-qa="years"]').select(user.birthYear)
  cy.get('[data-qa="first_name"]').type(user.firstName)
  cy.get('[data-qa="last_name"]').type(user.lastName)
  cy.get('[data-qa="address"]').type(user.address)
  cy.get('[data-qa="country"]').select(user.country)
  cy.get('[data-qa="state"]').type(user.state)
  cy.get('[data-qa="city"]').type(user.city)
  cy.get('[data-qa="zipcode"]').type(user.zipcode)
  cy.get('[data-qa="mobile_number"]').type(user.mobile)
  cy.get('[data-qa="create-account"]').click()
  cy.url().should('include', '/account_created')
  cy.get('[data-qa="continue-button"]').click()
})
