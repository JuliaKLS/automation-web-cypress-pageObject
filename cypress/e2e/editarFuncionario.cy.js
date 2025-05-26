/// <reference types="cypress" />

import EditarFuncionarioPage from '../pages/EditarFuncionarioPage';

describe('Editar Funcionários', () => {
  const editarFuncionarioPage = new EditarFuncionarioPage();

  beforeEach(() => {
    editarFuncionarioPage.login();
  });

  it('Editar o primeiro funcionário da listagem', () => {
    editarFuncionarioPage.acessarPaginaEditarFuncionario();
    editarFuncionarioPage.preencherIdentificadores();
    editarFuncionarioPage.preencherDataLicencaExpira();
    editarFuncionarioPage.selecionarNacionalidade();
    editarFuncionarioPage.selecionarEstadoCivil();
    editarFuncionarioPage.preencherDataNascimento();
    editarFuncionarioPage.selecionarGenero();
    editarFuncionarioPage.preencherSangueETeste();
    editarFuncionarioPage.anexarDocumento();
  });
});

