/// <reference types="cypress" />
import LoginPage from '../pages/loginPage';

const loginPage = new LoginPage();

describe('Login', () => {
  it('Login com sucesso', () => {
    loginPage.visit();
    loginPage.fillUsername('Admin');
    loginPage.fillPassword('admin123');
    loginPage.submit();
  });

  it('Login com username inválido', () => {
    loginPage.visit();
    loginPage.fillUsername('invalido');
    loginPage.fillPassword('admin123');
    loginPage.submit();
    loginPage.getInvalidMessage().should('contain.text', 'Invalid credentials');
  });

  it('Login com password inválido', () => {
    loginPage.visit();
    loginPage.fillUsername('Admin');
    loginPage.fillPassword('invalido');
    loginPage.submit();
    loginPage.getInvalidMessage().should('contain.text', 'Invalid credentials');
  });
});
