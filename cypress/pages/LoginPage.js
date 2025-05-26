
export default class LoginPage {

  url = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  usernameInput = '[name="username"]';
  passwordInput = '[name="password"]';
  submitButton = '[type="submit"]';
  invalidMessage = '.oxd-alert-content-text';

  visit() {
    cy.visit(this.url);
  }

  fillUsername(username) {
    cy.get(this.usernameInput).type(username);
  }

  fillPassword(password) {
    cy.get(this.passwordInput).type(password);
  }

  submit() {
    cy.get(this.submitButton).click();
  }

  getInvalidMessage() {
    return cy.get(this.invalidMessage);
  }
}


/* OBS: O ideal é que os seletores dos elementos sejam personalizados com o prefixo data-*,
exemplo: data-cy, data-testid, data-test, data-qa, etc. Porém, nos sites open source, como o Orange, 
não é comum termos esse personalização, por isso utilizei os selores acima, pois são os disponíveis*/