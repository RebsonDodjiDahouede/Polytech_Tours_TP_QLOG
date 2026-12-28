/// <reference types="cypress" />

describe('Parcours visiteur', () => {

  it("Le visiteur peut accéder à l'accueil", () => {
    cy.visit('/')
    cy.location('pathname').should('eq', '/')
  })

  it("Le visiteur peut accéder à la connexion", () => {
  cy.visit('/login')
  cy.get('[data-cy=email]').should('be.visible')
  cy.get('[data-cy=password]').should('be.visible')
  cy.get('[data-cy=submit]').should('be.visible')
})

  it("Le visiteur ne peut pas accéder au planning", () => {
    cy.visit('/planning')
    cy.location('pathname').should('eq', '/login')
  })

   it("Le visiteur ne peut pas accéder aux matchs", () => {
    cy.visit('/matches')
    cy.location('pathname').should('eq', '/login')
  })

  it("Le visiteur ne peut pas accéder aux résultats", () => {
    cy.visit('/results')
    cy.location('pathname').should('eq', '/login')
  })

  it("Le visiteur ne peut pas accéder à son profil", () => {
    cy.visit('/profile')
    cy.location('pathname').should('eq', '/login')
  })

  it("Le visiteur ne peut pas accéder à l'admin", () => {
    cy.visit('/admin')
    cy.location('pathname').should('eq', '/login')
  })

})