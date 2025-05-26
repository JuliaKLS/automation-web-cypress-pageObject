/// <reference types="cypress" />

import  FotoPerfilAdminPage  from '../pages/UpdateFotoPerfilAdminPage';

describe('Update da foto no perfil Admin', () => {
  const fotoPerfilAdminPage = new FotoPerfilAdminPage();

  beforeEach(() => {
    fotoPerfilAdminPage.login();
  });

  it('Update foto perfil admin com sucesso', () => {
    fotoPerfilAdminPage.acessarPerfilAdmin();
    fotoPerfilAdminPage.clicarFotoAtual();
    fotoPerfilAdminPage.uploadNovaFoto(); 
    fotoPerfilAdminPage.salvarFoto();
  });
});
