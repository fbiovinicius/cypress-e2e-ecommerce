/// <reference types="cypress" />

describe('Carrinho de Compras', () => {
  beforeEach(() => {
    cy.visit('/products')
    cy.url().should('include', '/products')
  })

  it('Deve adicionar um produto ao carrinho', () => {
    cy.get('.features_items .product-image-wrapper').first().within(() => {
      cy.get('a[href*="/product_details"]').first().click()
    })

    cy.get('button.btn.btn-default.cart').click()
    cy.get('#cartModal')
      .should('be.visible')
      .and('contain', 'Added!')

    cy.get('#cartModal a[href*="/view_cart"]').click()
    cy.url().should('include', '/view_cart')
    cy.get('#cart_info_table tbody tr').should('have.length.greaterThan', 0)
  })

  it('Deve verificar quantidades no carrinho', () => {
    cy.addProductToCart(0)

    cy.get('#cartModal a[href*="/view_cart"]').click()
    cy.url().should('include', '/view_cart')

    cy.get('#cart_info_table tbody tr').first().find('.cart_quantity').should('contain', '1')
  })

  it('Deve remover um produto do carrinho', () => {
    cy.addProductToCart(0)

    cy.get('#cartModal a[href*="/view_cart"]').click()
    cy.url().should('include', '/view_cart')

    cy.get('#cart_info_table tbody tr').first().as('produtoNoCarrinho')
    cy.get('@produtoNoCarrinho').find('.cart_quantity_delete').click()

    cy.get('#cart_info_table tbody tr').should('have.length', 0)
  })
})
