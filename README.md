# Cypress E2E - Automação de Testes em E-commerce

Projeto de automação de testes End-to-End (E2E) usando **Cypress** contra uma aplicação de e-commerce de demonstração (Automation Exercise).

## Tecnologias

- [Cypress](https://www.cypress.io/) - Framework de automação de testes E2E
- [GitHub Actions](https://docs.github.com/en/actions) - CI/CD
- [Mochawesome](https://github.com/adamgruber/mochawesome) - Relatórios de execução

## Estrutura do Projeto

```
cypress-e2e-ecommerce/
  cypress/
    e2e/                    - Arquivos de testes E2E
      01_autenticacao.cy.js
      02_navegacao_home.cy.js
      03_catalogo_produtos.cy.js
      04_carrinho.cy.js
      05_formulario_contato.cy.js
    fixtures/               - Dados de teste (mock data)
      userData.json
    support/                - Comandos customizados e configurações
      commands.js
      e2e.js
  .github/workflows/         - Pipeline CI no GitHub Actions
    ci.yml
  cypress.config.js          - Configuração do Cypress
  package.json
```

## Cenários de Teste

| Arquivo | Cobertura |
|---|---|
| `01_autenticacao.cy.js` | Login (credenciais inválidas), Cadastro (email já existente), Validação de formulários |
| `02_navegacao_home.cy.js` | Carregamento da home, categorias, marcas, navegação entre páginas |
| `03_catalogo_produtos.cy.js` | Listagem de produtos, busca, detalhes do produto, navegação por categoria |
| `04_carrinho.cy.js` | Adicionar ao carrinho, verificar quantidade, remover do carrinho |
| `05_formulario_contato.cy.js` | Envio do formulário de contato, validação de campos obrigatórios |

## Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- npm

### Instalação

```bash
npm install
```

### Rodar os testes

```bash
npm test          - Modo headless
npm run open      - Modo interativo (Cypress App)
npm run test:headed - Modo headed (com navegador visível)
npm run test:chrome - Forçar navegador Chrome
```

## CI/CD

O pipeline do GitHub Actions executa os testes automaticamente em **push** e **pull request** nas branches `main`/`master`, rodando em Chrome e Firefox. Screenshots e vídeos são salvos como artefatos em caso de falha.

## Sobre a Aplicação Alvo

Os testes rodam contra [Automation Exercise](https://automationexercise.com), uma aplicação de e-commerce de demonstração projetada para prática de automação de testes.
