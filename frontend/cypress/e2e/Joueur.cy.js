/// <reference types="cypress" />

describe('Parcours joueur', () => {

 let utilisateurs

  beforeEach(() => {
    cy.fixture('utilisateurs').then((data) => {
      utilisateurs = data
    })
  })

  it('Le joueur peut se connecter', () => {
    cy.login(utilisateurs.joueur.email, utilisateurs.joueur.password)
  })

  it("Charge planning", () => {
    cy.pagePlanning(utilisateurs.joueur.email, utilisateurs.joueur.password)
  })

  it("Charge matchs", () => {
    cy.pageMatchs(utilisateurs.joueur.email, utilisateurs.joueur.password)
  })

  it("Charge résultats", () => {
    cy.pageResultats(utilisateurs.joueur.email, utilisateurs.joueur.password)
  })

  it("Charge Profil", () => {
    cy.pageProfil(utilisateurs.joueur.email, utilisateurs.joueur.password)
  })

  it("Le joueur ne peut pas accéder à l'admin", () => {
  cy.login(utilisateurs.joueur.email, utilisateurs.joueur.password)
  cy.visit('/admin')
  cy.location('pathname').should('eq', '/')
})
})

