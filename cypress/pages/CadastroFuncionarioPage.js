import { faker } from '@faker-js/faker';

class CadastroFuncionarioPage {

  seletorUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  seletorUsernameLogin = 'input[name="username"]';
  seletorPasswordLogin = 'input[name="password"]';
  seletorBtnLogin = '.oxd-button';
  seletorBtnPim = ':nth-child(2) > .oxd-main-menu-item';
  seletorBtnAdd = '.orangehrm-header-container > .oxd-button';
  seletorBtnUploadFoto= '.employee-image';
  seletorBtnMenuSanduiche = '.oxd-topbar-header-title > .oxd-icon';
  seletorFirstName = '[name="firstName"]';
  seletorMiddleName = '[name="middleName"]';
  seletorLastName = '[name="lastName"]';
  seletorEmployeeId = ':nth-child(1) > .oxd-grid-2 > .oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input';
  seletorCreateLoginDetails = '.oxd-switch-input';
  seletorUsernameFuncionario = ':nth-child(4) > .oxd-grid-2 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input';
  seletorStatusEnabled = ':nth-child(1) > :nth-child(2) > .oxd-radio-wrapper > label > .oxd-radio-input';
  seletorPasswordFuncionario = '[type="password"]';
  seletorConfirmPassword = '[type="password"]';
  seletorBtnSave = '[type="submit"]';

  constructor() {
  this.dadosFuncionario = this.gerarDadosFuncionario();
  }

  gerarDadosFuncionario() {
  const criarFirstName = faker.person.firstName();
  const criarMiddleName = faker.person.middleName();
  const criarLastName = faker.person.lastName();
  const criarEmployeeId = faker.number.int({ min: 10000, max: 99999 });
  const criarUsernameLoginDetails = `${criarFirstName}.${criarLastName}`;

  const gerarSenhaComNumero = () => {
    const baseSenha = faker.internet.password(11, false, /[A-Za-z!@#$%^&*()_+]/);
    const numero = faker.number.int({ min: 0, max: 9 }).toString();
    return baseSenha + numero; 
  };

  const criarPasswordFuncionario = gerarSenhaComNumero();

  return {
    criarFirstName,
    criarMiddleName,
    criarLastName,
    criarEmployeeId,
    criarUsernameLoginDetails,
    criarPasswordFuncionario
  };
}

  login() {
    cy.visit(this.seletorUrl); 
    cy.get(this.seletorUsernameLogin).type('Admin');
    cy.get(this.seletorPasswordLogin).type('admin123');
    cy.get(this.seletorBtnLogin).click();

    return cy;
  }

  acessarMenuPIM() {
    return cy.get(this.seletorBtnPim).click();
  }

  clicarBotaoAdicionar() {
   return cy.get(this.seletorBtnAdd).click();
  }

  uploadFotoPerfil() {
    cy.get(this.seletorBtnUploadFoto).click();
    cy.get('input[type="file"]').selectFile(`cypress/fixtures/fotoPerfil.jpg`, { action: 'drag-drop', force: true });
  }


  preencherFormularioCadastro() {
    cy.get(this.seletorFirstName).type(this.dadosFuncionario.criarFirstName);
    cy.get(this.seletorMiddleName).type(this.dadosFuncionario.criarMiddleName);
    cy.get(this.seletorLastName).type(this.dadosFuncionario.criarLastName);
    cy.get(this.seletorEmployeeId).clear().type(this.dadosFuncionario.criarEmployeeId);
    cy.get(this.seletorCreateLoginDetails).click();
    cy.get(this.seletorUsernameFuncionario).type(this.dadosFuncionario.criarUsernameLoginDetails);
    cy.get(this.seletorStatusEnabled).click();
    cy.get(this.seletorPasswordFuncionario).eq(0).type(this.dadosFuncionario.criarPasswordFuncionario);
    cy.get(this.seletorConfirmPassword).eq(1).type(this.dadosFuncionario.criarPasswordFuncionario);

    return cy;
  }

  salvarCadastro() {
     return cy.get(this.seletorBtnSave).click();
  }

   menuSanduiche() {
     return cy.get(this.seletorBtnMenuSanduiche).click();
  }
}
export default CadastroFuncionarioPage


/* OBS: O ideal é que os seletores dos elementos sejam personalizados com o prefixo data-*,
exemplo: data-cy, data-testid, data-test, data-qa, etc. Porém, nos sites open source, como o Orange, 
não é comum termos esse personalização, por isso utilizei os selores acima, pois são os disponíveis*/