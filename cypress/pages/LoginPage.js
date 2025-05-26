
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
