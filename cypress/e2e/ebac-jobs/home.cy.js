// O comentário abaixo permite o -- VS Code -- reconhecer  CYPRESS 
/// <reference types="cypress" />

describe('Testes para home', () => {
    it('Deve renderizar 4 Vagas',() =>{
        cy.visit('https://ebac-jobs-e2e-bay.vercel.app/')
        cy.get('.ListaVagas_vagas__gmNZn > li').should('have.length', 4)
    })
    it('Deve filtrar "fullstack" ',() =>{
        cy.visit('https://ebac-jobs-e2e-bay.vercel.app/')
        cy.get('.FormVagas_campo__E1ppF').type('fullstack') 
        cy.get('button[type="submit"]').click()
    })
})