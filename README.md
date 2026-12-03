# 🧪 Projeto de Testes Automatizados - Cypress + Page Objects

Este repositório contém testes automatizados end-to-end desenvolvidos com [Cypress](https://www.cypress.io/), utilizando a arquitetura **Page Object Model (POM)** para garantir organização, reutilização e manutenção do código de testes.

---

## 📁 Estrutura do Projeto

```
automation-web-cypress-pageObject/
├── .github/
│   └── workflows/
│       └── cypress.yml               # Pipeline CI/CD (agendada e manual)
├── cypress/
│   ├── e2e/                          # Cenários de teste automatizados
│   │   ├── cadastroFuncionario.cy.js
│   │   ├── criarUsuario.cy.js
│   │   ├── editarFuncionario.cy.js
│   │   ├── login.cy.js
│   │   └── updateFotoAdmin.cy.js
│   ├── fixtures/                     # Arquivos e massas de apoio
│   └── pages/                        # Classes Page Object (seletores e ações)
│       ├── CadastroFuncionarioPage.js
│       ├── CriarUsuarioPage.js
│       ├── EditarFuncionarioPage.js
│       ├── LoginPage.js
│       └── UpdateFotoPerfilAdminPage.js
├── cypress.config.js                 # Configurações globais do Cypress
├── package.json                      # Dependências e scripts
└── README.md               
```

Outros arquivos importantes na raiz do projeto:

- `cypress.config.js` – Configurações do Cypress
- `package.json` – Dependências e scripts do projeto
- `.gitignore` – Arquivos/pastas ignoradas no versionamento

---

## ✅ Funcionalidades Testadas

- Login
- Cadastro de Usuário
- Cadastro de Funcionário
- Edição de Funcionário
- Upload de Foto de Perfil (Admin)
- Testes responsivos com diferentes viewports

---

---
## ⚙️ Pipeline CI/CD (GitHub Actions)

- O workflow configurado em .github/workflows/cypress.yml realiza:

- Checkout do código e configuração do ambiente Node.js.
- Instalação de dependências (npm ci ou npm install).
- Execução da suíte Cypress de forma automatizada 

- Agendamento e Disparo
- Execução agendada (cron): Configurada para rodar automaticamente todos os dias às 08:00 (horário de Brasília — 0 11 * * * em UTC).

- Execução manual (workflow_dispatch): Pode ser disparada a qualquer momento diretamente pela aba Actions no GitHub.
---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- Gerenciador de pacotes `npm`
- Cypress (instalado via `npm install`)
- Git

---

## 🚀 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/automation-web-cypress.git

# Acesse a pasta do projeto
cd automation-web-cypress-pageObject

# Instale as dependências
npm install

# Execute o Cypress em modo interativo
npx cypress open

# Ou rode os testes em modo headless (terminal)
npx cypress run
```

---

## 📱 Testes Responsivos

Este projeto inclui cenários que validam o comportamento da aplicação em dispositivos móveis, utilizando:

cy.viewport('iphone-x')

---

## 🛠️ Tecnologias Utilizadas

- **Cypress** – Framework de testes end-to-end
- **Faker.js** – Geração de dados fake
- **JavaScript (ES6+)**

---

## 📌 Observações

- Os diretórios `screenshots/` e `videos/` são ignorados via `.gitignore`, mas são úteis para análise de falhas.
- O diretório `node_modules/` **não deve ser versionado**.
- Estrutura baseada em boas práticas com Page Objects para testes mais limpos e reutilizáveis.

---

## 👩‍💻 Autora

Feito com 💚 por **Júlia Karolina Lira da Silva**
Analista de QA (CTFL-ISTQB)

[LinkedIn](https://www.linkedin.com/in/j%C3%BAlia-karolina-lira-da-silva-1560101a7/) | [GitHub](https://github.com/JuliaKLS)
