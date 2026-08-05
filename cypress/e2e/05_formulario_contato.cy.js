/// <reference types="cypress" />

describe('Formulário de Contato', () => {
  beforeEach(() => {
    cy.visit('/contact_us')
    cy.url().should('include', '/contact_us')
  })

  it('Deve exibir o formulário de contato corretamente', () => {
    cy.get('.contact-form h2').should('contain', 'Get In Touch')
    cy.get('[data-qa="name"]').should('be.visible')
    cy.get('[data-qa="email"]').should('be.visible')
    cy.get('[data-qa="subject"]').should('be.visible')
    cy.get('[data-qa="message"]').should('be.visible')
    cy.get('[data-qa="submit-button"]').should('be.visible')
  })

  it('Deve enviar o formulário de contato com dados válidos', () => {
    cy.get('[data-qa="name"]').type('Cypress Test User')
    cy.get('[data-qa="email"]').type('cypresstest@example.com')
    cy.get('[data-qa="subject"]').type('Testing Contact Form')
    cy.get('[data-qa="message"]').type('This is a test message sent by Cypress automation.')
    cy.get('[data-qa="submit-button"]').click()

    cy.get('.status').should('contain', 'Success! Your details have been submitted successfully.')
  })

  it('Deve validar campos obrigatórios do formulário', () => {
    cy.get('[data-qa="submit-button"]').click()

    cy.on('window:alert', (alertText) => {
      expect(alertText).to.match(/Please fill|required/i)
    })
  })
})
