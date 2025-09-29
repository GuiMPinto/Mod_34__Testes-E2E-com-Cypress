const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  reporter:'mochawesome', // Reporta ao CYPRESS uso do MOCHAWESOME 
  
  // As configurações do MOCHAWESOME
  reporterOptions: { 
    reportDir: 'cypress/relatorio', // Local onde vai estar o arquivo
    overwrite: true, // Toda vez que rodar os testes sobreescrever o relatório
    html: true, // o relatório deve ser criado em html
    json: false, // o relatório não deve em JSon.
    timestamp: 'ddmmyyyy_HHMMss'  // dia mês ano _ Hora Minutos Segundos
  }
});
