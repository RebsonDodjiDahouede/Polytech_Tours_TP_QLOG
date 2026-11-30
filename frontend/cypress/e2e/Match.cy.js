/// <reference types="cypress" />

/*
Des tests sur les matchs
*/

/*
Tech Corp (Jean Joueur & Marie Lefevre) 1
Innov Ltd (Paul Moreau & Sophie Girard) 2
DataFlow (Lucas Bernard & Emma Dubois) 3
CloudNine (Hugo Petit & Lea Roux) 4
NextGen (Louis Fontaine & Chloe Mercier) 5 
ByteForge (Nathan Blanc & Camille Faure) 6
PixelPro (Theo Garnier & Manon Chevalier) 7 
NetWave (Gabriel Robin & Jade Masson) 8
CodeCraft (Raphael Simon & Alice Lemoine) 9
LogiTeam (Arthur Henry & Ines Rousseau) 10
SmartSys (Adam Mathieu & Louise Clement) 11
WebSphere (Jules Gauthier & Anna Perrin) 12
*/
describe('CreationsMatchs', () => {
  beforeEach(() => {
    cy.pageMatchs('admin@padel.com','Admin@2025!')
  })

  //Suppression de tous les matchs
  it("SuppressionTousLesMatchs", () =>{
    cy.suppressionTousLesMatchs('Gabriel Robin')
  })
  
  it("CreationMatchCorrecte", () =>{
    cy.CreationMatch('2028-01-11','18:00',7,3,5) //DataFlow Vs NextGen
  })

  it("DuplicationdeMatch", () =>{
      cy.CreationMatch('2028-01-11','18:00',7,3,5) //DataFlow Vs NextGen
    })

})
/*
describe('SuppressionMatchs', () => {
  beforeEach(() => {
    cy.pageMatchs('admin@padel.com','Admin@2025!')
  })


  it("SuppressionMatchTermine", () =>{
    cy.suppressionMatchPrecis('Jean Joueur','Tech Corp','Wednesday, October 14, 2026 à 18:00')
  })

  it("SuppressionTousLesMatchsGabrielRobin", () =>{
    cy.suppressionMatchsJoueur('Gabriel Robin')
  })

  it("SuppressionTousLesMatchsWebSphere", () =>{
    cy.suppressionMatchsJoueur('WebSphere')
  })

  

//fin des tests
})
*/