## VERSÃO 1
Instalar o CYPRESS tecnologia to p to p. Usado para fazer testes do 
FRONT ao BACK.

npm init --yes
Comando que inicializa o NODE, gerando o arquivo 'package.json'.

npm i --save-dev cypress@12.6.0
Comando que instala o CYPRESS na versão 12.6.0. Gerando o arquivo
'package-lock.json'

Dentro do arquivo package.json no escopo de 'script' coloca-se o seguinte 
código: "cypress" : "cypress"
Fazendo isso evita de acessar o arquivo que esta em : node_modules\cypress\bin\cypress.
Local onde está o executável do CYPRESS. 

npm run cypress open
Comanda que vai rodar o CYPRESS. A palavra cypress deste código é a variavel que está 
no arquivo package.json no código: "cypress" : "cypress". Referente a esquerda que parecera 
em azul. Como uma variavel ela pode assumir outras palavras. Porém por convenção usamos 
'cypress'.
Abrirá um aplicação web no qual devemos dar a permissões e seguir os seguintes passos: clicar em 'E2E Testing'; se todas as opções estiverem marcadas, clicar em continue e selecione o navegador e clique em, Start E2E Testing in Edge.
Os navegadores dão suporte ao CYPRESS tanto que abre uma aplicação web no navegador escolhido. Dentro desta aplicação clique em 'Scaffold example spec', que gerará vários exemplos para teste logo depois de clicar em OK.

É criada a pasta 'cypress' e o arquivo 'cypress.config.js'.
Em cypres/e2e/1-getting-started/todo.cy.js. Na aplicação web ao rodar o primeiro teste (todo.cy.js)  vemos o que estão sendo testados e aprovados. No documento todo.cy.js dentro do escopo de testes ( dentro do escopo de describe) vemos o código de todos estes testes. 


Dentro do arquivo 'todo.cy.js' :
beforeEach(() => { executará o que estiver aqui antes de cada teste }) 

it ('Descriçaõ de cada teste Teste'() =>{ o que o teste faz })
Cada 'it'  é um teste

cy.funçãoDoCypress.   
o 'cy' é usado para indicar que se está usando o pacote CYPRESS.

cy.visit('https://example.cypress.io/todo')
Visita o endereço dentro do escopo

cy.get('.todo-list li')
Seleciona o elemento hmtl. Neste caso o elemento, '.todo-list li'.

cy.get('.todo-list li').should('have.length', 2)
Seleciona o elemento hmtl e teste se tem 2 <li></li> dentro de <.todo-list/>. 

cy.get('.todo-list li').first().should('have.text', 'Pay electric bill')
Teste se o primeiro <li></li> tem os conteúdos: 'have.text', 'Pay electric bill'.

cy.get('[data-test=new-todo]').type(`${newItem}{enter}`)
Coloca o que está sendo digitado, função 'type' que será feito ao teclar em  ENTER na 
variável {newItem}.        

cy.get('.todo-list li')
  .should('have.length', 3)
  .last()
  .should('have.text', newItem)
Verifica se tem 3 <li></li> e a última tenha o conteúdo 'have.text' e um valor para a variável
{newItem}.  



## VERSÃO 2
Criar uma pasta chamada 'ebac-jobs' dentro da pasta 'e2e' para fazer os testes. Dentro 'e2e' criaremos o documento
'home.cy.js'. A pasta 'ebac-jobs' é criada simultânea  

## VERSÃO 3
Vamos criar os testes para candidatar a vagas. Criaremos um novo documento na pasta 'ebac-jobs' chamado 'candidatura.cy.js'. 
Utilizaremos um recurso do CYPRESS para retornar o elemento. Usa-se a mira que fica no canto superior esquerdo no aplicativo
web. Clicando no elemento desejado o seu nome irá aparecer logo abaixo do ícone da mira. 

## VERSÃO 4
npm run cypress run
Comado que permita rodar o CYPRESS apenas no VS Code. O VS Code neste caso usa um navegador sem interface chamado
ELECTRON que roda no terminal. É criado as seguintes pastas: fixtures, screenshots, support e videos. 

* fixtures: ????
* screenshots: Imagens com o relátorio dos testes 
* support: ????
* videos: Vidéos dos testes sendo feitos

cy.screenshot('Nome da Imagem')
Comando que deve ser colocado no final do teste que gera uma imagem do teste com o nome passado como 
parâmetro 'Nome da Imagem' neste caso.

npm i --save-dev mochawesome
Comando que instala pacotes para criar relatórios.

Para que seja possível criar os relatórios é necessário
ir no documento 'cypress.config.js' e dentro do escopo de 'module.exports = defineConfig ({...})' entrar 
com mais os seguintes atributos e valores: 

  reporter:'mochawesome', // Reporta ao CYPRESS uso do MOCHAWESOME 
  
  // As configurações do MOCHAWESOME
  reporterOptions: { 
    reportDir: 'cypress/relatorio', // Local onde vai estar o arquivo
    overwrite: true, // Toda vez que rodar os testes sobreescrever o relatório
    html: true, // o relatório deve ser criado em html
    json: false, // o relatório não deve em JSon.
    timestamp: 'ddmmyyyy_HHMMss'  // dia mês ano _ Hora Minutos Segundos  
  }

npm run cypress run --reporter mochawesome
Depois de feitas as devidas mudanças no documento entre com este comando para que os relatórios sejam 
criados.






