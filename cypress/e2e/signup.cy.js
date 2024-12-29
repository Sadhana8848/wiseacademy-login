describe('Juice Shop Signup Automation', () => {
    const baseUrl = 'https://juice-shop.herokuapp.com/#/';
    const email = 'deepak1@gmail.com'; // Unique email for signup
    const password = 'Testpass@1'  
    it('Should sign up a new user successfully', () => {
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
      cy.get('[name="securityQuestion"]').click(); // Open the dropdown
      cy.contains('mat-option', 'Name of your favorite pet?').click(); // Select the question
  
      // Fill in the answer
      cy.get('#securityAnswerControl').type('Dog');
      cy.get('#registerButton').click();
  
      // Verify Signup Success
      cy.url().should('include', 'login'); // Confirm redirection to login page
    });
  });
  