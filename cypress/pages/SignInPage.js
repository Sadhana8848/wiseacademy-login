/**
 * Sign-In Page Object Model
 */

class SignInPage {
  // Selectors
  get emailInput() {
    return cy.get('input[name="email"]');
  }

  get passwordInput() {
    return cy.get('input[name="password"]');
  }

  get emailLabel() {
    return cy.contains('label', 'Email');
  }

  get firstLoginButton() {
    return cy.contains('button', 'Log in'); // first click (email step)
  }

  get finalLoginButton() {
    return cy.contains('button', 'Log in'); // same selector, appears when password becomes visible
  }

  get loginWithPhoneButton() {
    return cy.get('button').contains('Login with phone');
  }

  get createAccountLink() {
    return cy.contains('Create Account');
  }

  get signInHeader() {
    return cy.contains('span', 'Log in');
  }

  get welcomeMessage() {
    return cy.contains("Welcome back! Let's get you logged in.");
  }

  get wiseAdmitLogo() {
    return cy.get('.MuiBox-root').find('svg').first();
  }

  get errorMessage() {
    return cy.get('.MuiAlert-message, .error-message, [role="alert"]');
  }

  // Methods

  /**
   * Visit the sign-in page directly
   */
  visit() {
    cy.visit('/applynow');  
    this.verifySignInPageLoaded();
  }

  /**
   * Fill in the email field
   */
  fillEmail(email) {
    this.emailInput.should('be.visible').clear().type(email);
  }

  /**
   * Click login button after entering email
   */
  clickEmailLoginButton() {
    this.firstLoginButton.should('be.visible').click();
  }

  /**
   * Fill in the password field
   */
  fillPassword(password) {
    this.passwordInput.should('be.visible').clear().type(password, { log: false });
  }

  /**
   * Click final login button after entering password
   */
  clickFinalLoginButton() {
    this.finalLoginButton.should('be.visible').click();
  }

  /**
   * Perform full two-step login
   */
  login(email, password) {
    this.fillEmail(email);
    this.clickEmailLoginButton();

    // Wait till password field becomes visible
    cy.get('input[name="password"]').should('be.visible');

    this.fillPassword(password);
    this.clickFinalLoginButton();
  }

  /**
   * Verify sign-in page is loaded correctly
   */
  verifySignInPageLoaded() {
    this.signInHeader.should('be.visible');
    this.welcomeMessage.should('be.visible');
    this.emailInput.should('be.visible');
    this.firstLoginButton.should('be.visible');
  }

  verifyEmailFieldEmpty() {
    this.emailInput.should('have.value', '');
  }

  verifyPasswordFieldEmpty() {
    this.passwordInput.should('have.value', '');
  }

  verifyErrorMessage(expectedMessage = null) {
    this.errorMessage.should('be.visible');
    if (expectedMessage) {
      this.errorMessage.should('contain', expectedMessage);
    }
  }

  verifySuccessfulLogin() {
    cy.url().should('not.include', '/login', { timeout: 10000 });
  }

  clickCreateAccount() {
    this.createAccountLink.should('be.visible').click();
  }

  clickLoginWithPhone() {
    this.loginWithPhoneButton.should('be.visible').click();
  }

  verifyLoginFieldsPresent() {
    this.emailLabel.should('be.visible');
    this.emailInput.should('be.visible');
    this.firstLoginButton.should('be.visible');
  }

  clearAllFields() {
    this.emailInput.clear();
    if (this.passwordInput) {
      this.passwordInput.clear();
    }
  }

  typeInEmail(text) {
    this.emailInput.type(text);
  }

  getEmailValue() {
    return this.emailInput.invoke('val');
  }
}

module.exports = new SignInPage();
