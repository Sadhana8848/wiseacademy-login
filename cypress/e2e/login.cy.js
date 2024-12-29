describe('Login Automation Tests', () => {
  beforeEach(() => {
    // Visit the login page before each test
    cy.visit("https://juice-shop.herokuapp.com/#/login");
    
    // Close dialogs and accept cookies if prompted
    cy.get('.close-dialog').click({ force: true }); // Close welcome dialog
    cy.get('.cc-btn').click({ force: true }); // Accept cookies
  });

  it('Login with valid credentials', () => {
    cy.fixture('testdata').then((data) => {
      const { email, password } = data.validUser; // Adjusted key for fixture

      // Perform login with valid credentials
      cy.get('#email').type(email);
      cy.get('#password').type(password);
      cy.get('#loginButton > .mat-button-wrapper').click();

      // Verify redirection to search page
      cy.url().should('eq', 'https://juice-shop.herokuapp.com/#/search');
    });
  });

  it('Login with empty fields', () => {
    cy.fixture('testdata').then((data) => {
      const { email, password } = data.emptyFields;

      // Leave fields empty and try submitting
      cy.get('#email').type(email);
      cy.get('#password').type(password);
      cy.get('#loginButton > .mat-button-wrapper').click();

      // Check validation error messages
      cy.contains('Please provide an email address.', { timeout: 2000 }).should('be.visible');
      cy.contains('Please provide a password.', { timeout: 2000 }).should('be.visible');
    });
  });

  it('Login with correct email and wrong password', () => {
    cy.fixture('testdata').then((data) => {
      const { email, password } = data.wrongPassword;

      // Perform login with valid email but wrong password
      cy.get('#email').type(email);
      cy.get('#password').type(password);
      cy.get('#loginButton > .mat-button-wrapper').click();

      // Verify error message
      cy.get('.error').should('be.visible').and('contain.text', 'Invalid email or password.');
    });
  });

  it('Login with invalid email format', () => {
    cy.fixture('testdata').then((data) => {
      const { email, password } = data.invalidEmail;

      // Perform login with invalid email format
      cy.get('#email').type(email);
      cy.get('#password').type(password);
      cy.get('#loginButton > .mat-button-wrapper').click();

      // Verify error message
      cy.get('.error').should('be.visible').and('contain.text', 'Invalid email or password.');
    });
  });
});
