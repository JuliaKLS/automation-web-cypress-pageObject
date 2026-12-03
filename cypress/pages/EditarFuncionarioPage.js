/// <reference types="cypress" />

import { faker } from "@faker-js/faker";

class EditarFuncionarioPage {
  seletorUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  seletorUsernameLogin = 'input[name="username"]';
  seletorPasswordLogin = 'input[name="password"]';
  seletorBtnLogin = '.oxd-button';
  seletorBtnPim = ':nth-child(2) > .oxd-main-menu-item';
  seletorBtnEditar = ':nth-child(1) > .oxd-table-row > :nth-child(9) > .oxd-table-cell-actions > :nth-child(1)';
  seletorOtherId = ':nth-child(3) > :nth-child(1) > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input';
  seletorDriversLicenseNumber = ':nth-child(2) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input';
  seletorLicenseExpiryDate = ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input';
  seletorBtnClearCalendar = '.oxd-date-input-calendar';
  seletorNationality = ':nth-child(5) > :nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input';
  seletorMaritalStatus = ':nth-child(5) > :nth-child(1) > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input';
  seletorDataOfBirth = ':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input';
  seletorGenderMaleOrFemale = ':nth-child(2) > :nth-child(2) > .oxd-radio-wrapper > label > .oxd-radio-input';
  seletorBloodType = '.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon';
  seletorTesteField = ':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input';
  seletorBtnAddAtachment = '.orangehrm-action-header > .oxd-button';
  seletorBtnBrouse = '.oxd-file-div > .oxd-icon';
  seletorComment = '.oxd-textarea';
  seletorBtnSave = '.orangehrm-horizontal-padding > .oxd-form > .oxd-form-actions > .oxd-button';
  seletorDropDown = '.oxd-select-dropdown';

  constructor() {
    const dataExpira = faker.date.future({ years: 5 });
    const dataAniversario = faker.date.birthdate({ min: 18, max: 65, mode: 'age' });

    this.dataExpira = this.formatarData(dataExpira);
    this.dataAniversario = this.formatarData(dataAniversario);
  }

  formatarData(data) {
    const year = data.getFullYear();
    const month = String(data.getMonth() + 1).padStart(2, '0');
    const day = String(data.getDate()).padStart(2, '0');
    return `${year}-${day}-${month}`;
  }

  login() {
    cy.visit(this.seletorUrl);
    cy.get(this.seletorUsernameLogin).type('Admin');
    cy.get(this.seletorPasswordLogin).type('admin123');
    cy.get(this.seletorBtnLogin).click();
    return cy;
  }

  acessarPaginaEditarFuncionario() {
    cy.get(this.seletorBtnPim).click();
    cy.get(this.seletorBtnEditar).click();
  }

  preencherIdentificadores() {
    const randomId = faker.number.int({ min: 7, max: 15 });
    cy.get(this.seletorOtherId).clear().type(randomId);
    cy.get(this.seletorDriversLicenseNumber).clear().type(randomId);
  }

  preencherDataLicencaExpira() {
    cy.get(this.seletorLicenseExpiryDate).click().clear().type(this.dataExpira);
    cy.get(this.seletorBtnClearCalendar).contains('Close').click();
  }

  selecionarNacionalidade() {
    cy.get(this.seletorNationality).click();
    cy.get(this.seletorDropDown).first().click();
  }

  selecionarEstadoCivil() {
    cy.get(this.seletorMaritalStatus).click();
    cy.get(this.seletorDropDown).first().click();
  }

  preencherDataNascimento() {
    cy.get(this.seletorDataOfBirth).clear().type(this.dataAniversario);
    cy.get(this.seletorBtnClearCalendar).contains('Close').click();
  }

  selecionarGenero() {
    cy.get(this.seletorGenderMaleOrFemale).click();
    cy.get(this.seletorBtnSave).click();
  }
  preencherSangueETeste() {
    cy.get(this.seletorBloodType).click();
    cy.get(this.seletorDropDown).first().click();
    //cy.get(this.seletorTesteField).clear().type("OK");
    cy.get(this.seletorBtnSave).click();
  }

  anexarDocumento() {
    cy.get(this.seletorBtnAddAtachment).click();
    cy.get(this.seletorBtnBrouse).selectFile(`cypress/fixtures/testeORANGEpdf.pdf`, { action: 'drag-drop', force: true });
    cy.get(this.seletorComment).type("Teste");
    cy.get(this.seletorBtnSave).click();
  }
}

export default EditarFuncionarioPage;


/* OBS: O ideal é que os seletores dos elementos sejam personalizados com o prefixo data-*,
exemplo: data-cy, data-testid, data-test, data-qa, etc. Porém, nos sites open source, como o Orange, 
não é comum termos esse personalização, por isso utilizei os selores acima, pois são os disponíveis*/