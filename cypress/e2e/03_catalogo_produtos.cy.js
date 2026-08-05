/// <reference types="cypress" />

describe('Catálogo de Produtos', () => {
  beforeEach(() => {
    cy.visit('/products')
    cy.url().should('include', '/products')
  })

  it('Deve exibir a lista de produtos', () => {
    cy.get('.features_items')
      .should('be.visible')
      .and('exist')
    cy.get('.features_items .product-image-wrapper').should('have.length.greaterThan', 0)
  })

  it('Deve buscar um produto por nome', () => {
    const searchTerm = 'Blue'
    cy.get('#search_product').type(searchTerm)
    cy.get('#submit_search').click()

    cy.get('.features_items .product-image-wrapper').each(($product) => {
      cy.wrap($product).find('.productinfo p').invoke('text').then((text) => {
        expect(text.toLowerCase()).to.include(searchTerm.toLowerCase())
      })
    })
  })

  it('Deve abrir a página de detalhes de um produto', () => {
    cy.get('.features_items .product-image-wrapper').first().within(() => {
      cy.get('a[href*="/product_details"]').first().click()
    })

    cy.url().should('include', '/product_details')
    cy.get('.product-information')
      .should('be.visible')
      .and('contain', 'Category')
  })

  it('Deve navegar entre categorias', () => {
    cy.get('#accordian').should('be.visible')
    cy.get('#accordian a').contains('Women').click()

    cy.get('#accordian a[href*="/category_products/1"]').contains('Dress').first().click()
    cy.url().should('include', '/category_products')
    cy.get('.features_items .product-image-wrapper').should('have.length.greaterThan', 0)
  })
})
