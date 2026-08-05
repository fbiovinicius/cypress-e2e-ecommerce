/// <reference types="cypress" />

describe('Navegação e Home', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Deve carregar a página inicial corretamente', () => {
    cy.title().should('contain', 'Automation Exercise')
    cy.get('.logo').should('be.visible')
    cy.url().should('eq', 'https://automationexercise.com/')
  })

  it('Deve exibir as categorias na barra lateral', () => {
    cy.get('#accordian')
      .should('be.visible')
    cy.get('.left-sidebar h2').first().should('contain', 'Category')
  })

  it('Deve exibir as marcas na barra lateral', () => {
    cy.get('.brands_products')
      .should('be.visible')
      .and('contain', 'Brands')
  })

  it('Deve navegar para a página de produtos', () => {
    cy.get('a[href="/products"]').first().click()
    cy.url().should('include', '/products')
    cy.get('.features_items').should('be.visible')
    cy.get('.features_items .product-image-wrapper').should('have.length.greaterThan', 0)
  })

  it('Deve navegar para a página de contato', () => {
    cy.get('a[href*="/contact_us"]').first().click()
    cy.url().should('include', '/contact_us')
    cy.get('.contact-form h2').should('contain', 'Get In Touch')
  })
})
