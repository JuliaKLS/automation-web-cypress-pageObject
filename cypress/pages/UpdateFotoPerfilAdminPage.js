/// <reference types="cypress" />

import { faker } from "@faker-js/faker";

class FotoPerfilAdminPage {

  seletorUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  seletorUsernameLogin = 'input[name="username"]';
  seletorPasswordLogin = 'input[name="password"]';
  seletorBtnLogin = '.oxd-button';
  seletorBtnMyInfo = ':nth-child(6) > .oxd-main-menu-item';
  seletorClicaFotoAtual = '[class="employee-image"]';
  seletorClicaLugarDaFotoNova =  '.oxd-file-input';
  seletorBtnSave = '.oxd-button';

  login() {
    cy.visit(this.seletorUrl); 
    cy.get(this.seletorUsernameLogin).type('Admin');
    cy.get(this.seletorPasswordLogin).type('admin123');
    cy.get(this.seletorBtnLogin).click();

    return cy;
  }

  acessarPerfilAdmin() {
    cy.get(this.seletorBtnMyInfo).click();
  }

  clicarFotoAtual() {
    cy.get(this.seletorClicaFotoAtual).click();
  }

  uploadNovaFoto(caminhoArquivo = 'fotoPerfil.jpg') {
    cy.get(this.seletorClicaLugarDaFotoNova).selectFile(`cypress/fixtures/${caminhoArquivo}`, { action: 'drag-drop', force: true });
  }

  salvarFoto() {
    cy.get(this.seletorBtnSave).click();
  }
}
export default FotoPerfilAdminPage;


/* OBS: O ideal é que os seletores dos elementos sejam personalizados com o prefixo data-*,
exemplo: data-cy, data-testid, data-test, data-qa, etc. Porém, nos sites open source, como o Orange, 
não é comum termos esse personalização, por isso utilizei os selores acima, pois são os disponíveis*/