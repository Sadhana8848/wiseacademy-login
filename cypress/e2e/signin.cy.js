<reference types="cypress" />

const SignInPage = require('../pages/SignInPage');

describe('Sign In Test Suite (Fixture Driven)', () => {

  let data;

  before(() => {
    cy.fixture('testData').then((testData) => {
      data = testData;
    });
  });


  it('TC-01: Valid Login with Correct Credentials', () => {
    const { email, password } = data.validCredentials;

    cy.visit(data.testUrls.loginPage);

    SignInPage.fillEmail(email);
    SignInPage.clickEmailLoginButton();

    SignInPage.fillPassword(password);
    SignInPage.clickFinalLoginButton();

    cy.url().should('eq', data.testUrls.dashboard);
  });




  it('TC-02: Invalid Email', () => {
    const tc = data.invalidCredentials[0];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-03: Invalid Password', () => {
    const tc = data.invalidCredentials[1];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.fillPassword(tc.password);
    SignInPage.clickFinalLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-04: Empty Email', () => {
    const tc = data.invalidCredentials[2];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-05: Empty Password', () => {
    const tc = data.invalidCredentials[3];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.fillPassword(tc.password);
    SignInPage.clickFinalLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-06: Both Fields Empty', () => {
    const tc = data.invalidCredentials[4];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-07: Invalid Email Format', () => {
    const tc = data.invalidCredentials[5];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-08: Email with Spaces', () => {
    const tc = data.invalidCredentials[6];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-09: SQL Injection Email Attempt', () => {
    const tc = data.invalidCredentials[7];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-10: XSS Attempt in Email Field', () => {
    const tc = data.invalidCredentials[8];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });

  it('TC-11: Special Characters in Email', () => {
    const tc = data.invalidCredentials[9];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage(tc.expectedError);
  });


  it('TC-12: Very Long Email', () => {
    const tc = data.edgeCases[0];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();
  });

  it('TC-13: Very Long Password', () => {
    const tc = data.edgeCases[1];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();

    SignInPage.fillPassword(tc.password);
    SignInPage.clickFinalLoginButton();
  });

  it('TC-14: Numeric Email', () => {
    const tc = data.edgeCases[2];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();
  });

  it('TC-15: Case Sensitive Email Check', () => {
    const tc = data.edgeCases[3];

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(tc.email);
    SignInPage.clickEmailLoginButton();
  });



  it('TC-16: Password Field Should Be Hidden (Type=password)', () => {
    const { email } = data.validCredentials;

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(email);
    SignInPage.clickEmailLoginButton();

    cy.get('input[name="password"]').should('have.attr', 'type', 'password');
  });

  it('TC-17: Login Using Enter Key', () => {
    const { email, password } = data.validCredentials;

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(email);
    SignInPage.clickEmailLoginButton();

    cy.get('input[name="password"]').type(password + '{enter}');
    cy.url().should('eq', data.testUrls.dashboard);
  });

  it('TC-18: Multiple Failed Attempts Should Show Rate-Limit Error', () => {
    const { email } = data.validCredentials;

    cy.visit(data.testUrls.loginPage);
    SignInPage.fillEmail(email);
    SignInPage.clickEmailLoginButton();

    for (let i = 0; i < 5; i++) {
      SignInPage.fillPassword('WrongPass!');
      SignInPage.clickFinalLoginButton();
    }

    SignInPage.verifyErrorMessage('Too many attempts');
  });

  it('TC-19: Verify Login Button is Disabled With Empty Email', () => {
    cy.visit(data.testUrls.loginPage);
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('TC-20: Verify User Stays on Email Screen Until Valid Email Entered', () => {
    cy.visit(data.testUrls.loginPage);

    SignInPage.fillEmail('invalidemail');
    SignInPage.clickEmailLoginButton();

    SignInPage.verifyErrorMessage('Invalid email format');
  });

});
