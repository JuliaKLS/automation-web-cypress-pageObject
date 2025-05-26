import { faker } from "@faker-js/faker";

class CriarUsuarioPage {
  
  seletorUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  seletorUsernameLogin = 'input[name="username"]';
  seletorPasswordLogin = 'input[name="password"]';
  seletorBtnLogin = '.oxd-button';
  seletorBtnAdmin = ':nth-child(1) > .oxd-main-menu-item > .oxd-text';
  seletorBtnAdd = '.oxd-button.oxd-button--medium.oxd-button--secondary';
  seletorSelectRole = ':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text';
  seletorRole = '.oxd-select-dropdown > :nth-child(3)';
  seletorEmployeeName = '.oxd-autocomplete-text-input input';
  seletorSelectStatus = ':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text';
  seletorStatusFuncionario = '.oxd-select-wrapper';
  seletorUsername = ':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input';
  seletorPassword = '[type="password"]';
  seletorConfirmPassword = '[type="password"]';
  seletorBtnSave = '[type="submit"]';
  seletorListBox = '.oxd-autocomplete-dropdown';
  seletorBtnLixeira = ':nth-child(1) > .oxd-table-row > :nth-child(6) > .oxd-table-cell-actions > :nth-child(1) > .oxd-icon';
  seletorToastError = '.oxd-toast';

  constructor() {
    this.dadosUsuario = {
      nomeUsuario: faker.person.fullName(),
      passwordUsuario: this.gerarSenhaComNumero(),
    };
  }

  gerarSenhaComNumero() {
    const baseSenha = faker.internet.password(11, false, /[A-Za-z!@#$%^&*()_+]/);
    const numero = faker.number.int({ min: 0, max: 9 }).toString();
    return baseSenha + numero;
  }

  login() {
    cy.visit(this.seletorUrl);
    cy.get(this.seletorUsernameLogin).type('Admin');
    cy.get(this.seletorPasswordLogin).type('admin123');
    cy.get(this.seletorBtnLogin).click();
  }

  acessarAdmin() {
    cy.get(this.seletorBtnAdmin).click();
  }

  clicarBotaoAdd() {
    cy.get(this.seletorBtnAdd).contains('Add').click();
  }

  selecionarRole(roleName = 'ESS') {
    cy.get(this.seletorSelectRole).click();
    cy.get(this.seletorRole).contains(roleName).click();
  }

  preencherNomeFuncionario(nome = 'Test') {
    cy.get(this.seletorEmployeeName).type(nome, { timeout: 1000 }).should('have.value', nome);
    cy.get(this.seletorListBox).contains(nome).click();
  }

  selecionarStatus(status = 'Enabled') {
    cy.get(this.seletorSelectStatus).click();
    cy.get(this.seletorStatusFuncionario).contains(status).click();
  }

  preencherUsername() {
    cy.get(this.seletorUsername).type(this.dadosUsuario.nomeUsuario);
  }

  preencherSenha() {
    cy.get(this.seletorPassword).eq(0).type(this.dadosUsuario.passwordUsuario);
    cy.get(this.seletorConfirmPassword).eq(1).type(this.dadosUsuario.passwordUsuario);
  }

  clicarSalvar() {
    cy.get(this.seletorBtnSave).click();
  }

  deletarUsuarioAdmin() {
    cy.get(this.seletorBtnLixeira).click();
    cy.get(this.seletorToastError).contains("Error");
  }
}

export default CriarUsuarioPage;


/* OBS: O ideal é que os seletores dos elementos sejam personalizados com o prefixo data-*,
exemplo: data-cy, data-testid, data-test, data-qa, etc. Porém, nos sites open source, como o Orange, 
não é comum termos esse personalização, por isso utilizei os selores acima, pois são os disponíveis*/