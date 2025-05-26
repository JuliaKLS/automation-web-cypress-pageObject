/// <reference types="cypress" />

import  CriarUsuarioPage from '../pages/CriarUsuarioPage';
describe('Cadastro de Usuários', () => {
  const criarUsuarioPage = new CriarUsuarioPage();

  beforeEach(() => {
    criarUsuarioPage.login();
  });

  it('Validar criar um usuário com sucesso', () => {
    criarUsuarioPage.acessarAdmin();
    criarUsuarioPage.clicarBotaoAdd();
    criarUsuarioPage.selecionarRole();
    criarUsuarioPage.preencherNomeFuncionario();
    criarUsuarioPage.selecionarStatus();
    criarUsuarioPage.preencherUsername();
    criarUsuarioPage.preencherSenha();
    criarUsuarioPage.clicarSalvar();
  });
});
