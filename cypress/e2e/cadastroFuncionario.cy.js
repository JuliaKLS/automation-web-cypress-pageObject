/// <reference types="cypress" />

import CadastroFuncionarioPage from "../pages/cadastroFuncionarioPage";

const cadastroPage = new CadastroFuncionarioPage();

describe("Cadastrar Funcionario - Web", () => {
  beforeEach(() => {
    cadastroPage.login();  
  });

  it("Cadastrar funcionário com sucesso", () => {
    cadastroPage.acessarMenuPIM();
    cadastroPage.clicarBotaoAdicionar();
    cadastroPage.uploadFotoPerfil();
    cadastroPage.preencherFormularioCadastro();
    cadastroPage.salvarCadastro();
  });
});

describe("Cadastrar Funcionario - Responsivo no iphone", () => {
  beforeEach(() => {  
    cy.viewport('iphone-x');
    cadastroPage.login();
  });

  it("Cadastrar Funcionario Com Sucesso no iphone-x", () => {
    cadastroPage.menuSanduiche();
    cadastroPage.acessarMenuPIM();
    cadastroPage.clicarBotaoAdicionar();
    cadastroPage.uploadFotoPerfil();
    cadastroPage.preencherFormularioCadastro();
    cadastroPage.salvarCadastro();
  });
});

describe("Cadastrar Funcionario - Responsivo no iPad Mini", () => {
  beforeEach(() => {
    cy.viewport('ipad-mini');
    cadastroPage.login();  

  });

  it("Cadastrar Funcionario Com Sucesso no iPad Mini", () => {
    cadastroPage.menuSanduiche();
    cadastroPage.acessarMenuPIM();
    cadastroPage.clicarBotaoAdicionar();
    cadastroPage.uploadFotoPerfil();
    cadastroPage.preencherFormularioCadastro();
    cadastroPage.salvarCadastro();
  });
});

