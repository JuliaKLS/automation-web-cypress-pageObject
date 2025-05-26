/// <reference types="cypress" />

import CadastroFuncionarioPage from "../pages/cadastroFuncionarioPage";

const cadastroPage = new CadastroFuncionarioPage();

describe("Cadastro Funcionário - Web", () => {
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
    cadastroPage.login();  
    cy.viewport('iphone-x');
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
    cadastroPage.login();  
    cy.viewport('ipad-mini');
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

