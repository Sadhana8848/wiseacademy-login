describe('Juice Shop Signup and Login Automation', () => {
  const baseUrl = 'https://juice-shop.herokuapp.com/#/';
  const email = 'testusea2r@example.com';
  const password = 'Test@1234';

  it('Should sign up a new user and then log in successfully if needed', () => {
    cy.visit(baseUrl);

    // Dismiss the cookie message
    cy.get('.cc-btn.cc-dismiss').should('be.visible').click();

    // Dismiss the Welcome Banner
    cy.get('button[aria-label="Close Welcome Banner"]').should('be.visible').click();

    // Navigate to the Signup page
    cy.contains('span', 'Account').parent().should('be.visible').click();
    cy.get('#navbarLoginButton').should('be.visible').click();
    cy.get('#newCustomerLink').should('be.visible').click();

    // Fill out the Signup form
    cy.get('#emailControl').type(email);
    cy.get('#passwordControl').type(password);
    cy.get('#repeatPasswordControl').type(password);

    // Select Security Question
    cy.get('[name="securityQuestion"]').then((dropdown) => {
      if (dropdown.is('select')) {
        // Standard dropdown
        cy.wrap(dropdown).select("Name of your favorite pet?");
      } else {
        // Custom dropdown
        cy.wrap(dropdown).click();
        cy.contains('Name of your favorite pet?').click();
      }
    });

    // Fill in the answer
    cy.get('#securityAnswerControl').type('Dog');
    cy.get('#registerButton').click();

    // Handle possible redirects after registration
    cy.url().then((currentUrl) => {
      if (currentUrl.includes('dashboard')) {
        // If redirected to the dashboard, log out
        cy.contains('span', 'Account').parent().should('be.visible').click();
        cy.get('#navbarLogoutButton').should('be.visible').click();

        // Navigate to login via Account
        cy.contains('span', 'Account').parent().should('be.visible').click();
        cy.get('#navbarLoginButton').should('be.visible').click();
      } else if (currentUrl.includes('login')) {
        // If redirected to the login page, proceed to log in
        cy.log('Redirected to login page after registration');
      }
    });

    // Log in with the newly registered account
    cy.get('input[id="email"]').type(email); // Enter email using `id="email"`
    cy.get('input[aria-label="Text field for the login email"]').should('have.attr', 'id', 'email'); // Verification
    cy.get('input[type="password"]').type(password); // Enter password
    cy.get('button[type="submit"]').contains('Log in').click(); // Click login button

    // Verify Login success
    cy.contains('Your Basket').should('be.visible');
  });
});
