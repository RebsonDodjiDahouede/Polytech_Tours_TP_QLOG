/// <reference types="cypress" />

describe('Authentification échoué', () => {
   it("Connexion avec un mauvais mot de passe", () => {
    cy.visit('/login')
    cy.get('[data-cy=email]').type('joueur@padel.com')
    cy.get('[data-cy=password]').type('Joueur@2025')
    cy.get('[data-cy=submit]').click()
    cy.location('pathname').should('eq', '/login')
    cy.contains('Mot de passe incorrect').should('be.visible')
  })
})