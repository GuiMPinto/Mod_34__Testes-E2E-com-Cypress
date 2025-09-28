// O comentário abaixo permite o -- VS Code -- reconhecer  CYPRESS 
/// <reference types="cypress" />

describe('Testes para candidatura', () => {
    beforeEach(() => {
        cy.visit('https://ebac-jobs-e2e-bay.vercel.app/')
    })

    it('Deve levar o usuario até o formulario de inscrição',() =>{
        
        // Seleciona o primeiro elemento com a classe '.Vaga_vagaLink__DeFkk'
        cy.get('.Vaga_vagaLink__DeFkk').first().click()  

        // São 7 input os 4 de texto e 3 botão check
        cy.get('input').should('have.length', 7)

        // cy.get('input[name="nome-completo"]').type('GuiPinto')
        // cy.get('input[name="email"]').type('guipinto@admim.com')
        // cy.get('input[name="telefone"]').type('00123456789')
        // cy.get('input[name="endereco"]').type('Longe demais')

        // // Para usar o 'checkbox' deve usar o atributo 'id'
        // cy.get('#windows').check

        // cy.get('select[name="escolaridade"]').select('outros')
        // cy.get('.Aplicacao_button__tw2AE').click()
    })

    it('Deve preenchar o formulario de inscrição',() => {

        // Sem este comando neste teste não é possivel testar as entradas abaixo
        cy.get('.Vaga_vagaLink__DeFkk').first().click() 

        cy.get('input[name="nome-completo"]').type('GuiPinto')
        cy.get('input[name="email"]').type('guipinto@admim.com')
        cy.get('input[name="telefone"]').type('00123456789')
        cy.get('input[name="endereco"]').type('Longe demais')

        // Para usar o 'checkbox' deve usar o atributo 'id'
        cy.get('#windows').check

        cy.get('select[name="escolaridade"]').select('outros')
        cy.get('.Aplicacao_button__tw2AE').click()

        // cy.on fica ouvindo os eventos
        cy.on('window:alert',(mensagem) => {
            // O conteúdo da mensagem tem que ser 'Obrigado pela candidatura!' igual a mensagem padrão
            expect(mensagem).contain('Obrigado pela candidatura!')
        })
    })
    
})