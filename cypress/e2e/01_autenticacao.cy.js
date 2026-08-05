/// <reference types="cypress" />

describe('Autenticação - Login e Cadastro', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.get('a[href*="/login"]').first().click()
    cy.url().should('include', '/login')
  })

  context('Login', () => {
    it('Deve exibir a página de login corretamente', () => {
      cy.get('[data-qa="login-email"]').should('be.visible')
      cy.get('[data-qa="login-password"]').should('be.visible')
      cy.get('[data-qa="login-button"]').should('be.visible')
    })

    it('Deve exibir erro ao tentar login com credenciais inválidas', () => {
      cy.fixture('userData').then((data) => {
        cy.get('[data-qa="login-email"]').type(data.invalidUser.email)
        cy.get('[data-qa="login-password"]').type(data.invalidUser.password)
        cy.get('[data-qa="login-button"]').click()
      })
      cy.get('.login-form')
        .should('contain', 'Your email or password is incorrect!')
        .and('be.visible')
    })
  })

  context('Cadastro', () => {
    it('Devo exibir a página de cadastro corretamente', () => {
      cy.get('[data-qa="signup-name"]').should('be.visible')
      cy.get('[data-qa="signup-email"]').should('be.visible')
      cy.get('[data-qa="signup-button"]').should('be.visible')
    })

    it('Deve exibir erro ao tentar cadastro com email já existente', () => {
      cy.fixture('userData').then((data) => {
        cy.get('[data-qa="signup-name"]').type(data.validUser.name)
        cy.get('[data-qa="signup-email"]').type(data.validUser.email)
        cy.get('[data-qa="signup-button"]').click()
      })
      cy.get('.signup-form')
        .should('contain', 'Email Address already exist!')
        .and('be.visible')
    })
  })
})
