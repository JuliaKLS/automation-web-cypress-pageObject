# 🧪 Projeto de Testes Automatizados - Cypress + Page Objects

Este repositório contém testes automatizados end-to-end desenvolvidos com [Cypress](https://www.cypress.io/), utilizando a arquitetura **Page Object Model (POM)** para garantir organização, reutilização e manutenção do código de testes.

---

## 📁 Estrutura do Projeto

```
cypress/
├── e2e/                   
│   ├── cadastroFuncionario.cy.js
│   ├── criarUsuario.cy.js
│   ├── editarFuncionario.cy.js
│   ├── login.cy.js
│   └── updateFotoAdmin.cy.js
│
├── fixtures/              
│   ├── example.json
│   ├── fotoPerfil.jpg
│   ├── TesteORANGEdoc.docx
│   └── TesteORANGEpdf.pdf
│
├── pages/                 
│   ├── CadastroFuncionarioPage.js
│   ├── CriarUsuarioPage.js
│   ├── EditarFuncionarioPage.js
│   ├── LoginPage.js
│   └── UpdateFotoPerfilAdminPage.js
│
├── support/               
│   ├── commands.js
│   └── e2e.js
│
├── screenshots/           
├── videos/                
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

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- Gerenciador de pacotes `npm`
- Cypress (instalado via `npm install`)

---

## 🚀 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/automation-web-cypress.git

# Acesse a pasta do projeto
cd automation-web-cypress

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

[LinkedIn](https://www.linkedin.com/) | [GitHub](https://github.com/)
