// Create the Page Object for SignupPage
class SignupPage {
    visit() {
      cy.visit("https://juice-shop.herokuapp.com/#/");
      cy.contains("Dismiss").click(); // Close welcome dialog
      cy.contains("Me want it!").click(); // Accept cookies
    }
  
    openSignupForm() {
      cy.get("[id='navbarAccount']").click();
      cy.get("[id='navbarLoginButton']").click();
      cy.contains("Not yet a customer?").click();
    }
  
    enterEmail(email) {
      cy.get("[id='emailControl']").type(email);
    }
  
    enterPassword(password) {
      cy.get("[id='passwordControl']").type(password);
    }
  
    confirmPassword(password) {
      cy.get("[id='repeatPasswordControl']").type(password);
    }
  
    openSecurityQuestionDropdown() {
      cy.get("[name='securityQuestion']").click();
    }
  
    selectSecurityQuestion(question) {
      cy.contains(question).click();
    }
  
    enterSecurityAnswer(answer) {
      cy.get("[id='securityAnswerControl']").type(answer);
    }
  
    clickRegister() {
      cy.get("button[id='registerButton']").click();
    }
  
    verifySuccessfulRegistration() {
      cy.contains("Registration completed successfully.").should("be.visible");
    }
  
    verifyEmailError(errorMessage) {
      cy.get("mat-error").contains(errorMessage).should("be.visible");
    }
  }
  
  // Create the Page Object for LoginPage
  class LoginPage {
    visit() {
      cy.visit("https://juice-shop.herokuapp.com/#/");
      cy.contains("Dismiss").click(); // Close welcome dialog
      cy.contains("Me want it!").click(); // Accept cookies
    }
  
    openLoginForm() {
      cy.get("[id='navbarAccount']").click();
      cy.get("[id='navbarLoginButton']").click();
    }
  
    enterEmail(email) {
      cy.get("[id='email").type(email);
    }
  
    enterPassword(password) {
      cy.get("[id='password").type(password);
    }
  
    clickLogin() {
      cy.get("button[id='loginButton']").click();
    }
  
    verifyLoginError(errorMessage) {
      cy.contains(errorMessage).should("be.visible");
    }
  
   
  }
  
  // Cypress Test Suite
  describe("Juice Shop Authentication", () => {
    const signupPage = new SignupPage();
    const loginPage = new LoginPage();
  
    // Test Data
    const validEmail = "deepak@gmail.com";
    const invalidEmail = "testuserexample";
    const validPassword = "deepak!234";
    const securityQuestion = "Name of your favorite pet?";
    const securityAnswer = "Buddy";
  
    // Signup Tests
    describe("Signup Page", () => {
      beforeEach(() => {
        signupPage.visit();
        signupPage.openSignupForm();
      });
  
      it("should register a new user successfully", () => {
        signupPage.enterEmail(validEmail);
        signupPage.enterPassword(validPassword);
        signupPage.confirmPassword(validPassword);
        signupPage.openSecurityQuestionDropdown();
        signupPage.selectSecurityQuestion(securityQuestion);
        signupPage.enterSecurityAnswer(securityAnswer);
        signupPage.clickRegister();
  
        signupPage.verifySuccessfulRegistration();
      });
  
      it("should display an error for invalid email format", () => {
        signupPage.enterEmail(invalidEmail);
        signupPage.enterPassword(validPassword);
        signupPage.confirmPassword(validPassword);
        signupPage.openSecurityQuestionDropdown();
        signupPage.selectSecurityQuestion(securityQuestion);
        signupPage.enterSecurityAnswer(securityAnswer);
        signupPage.clickRegister();
  
        signupPage.verifyEmailError("Email address is not valid");
      });
    });
  
    // Login Tests
    describe("Login Page", () => {
      beforeEach(() => {
        loginPage.visit();
        loginPage.openLoginForm();
      });
  
      it("should login successfully with valid credentials", () => {
        loginPage.enterEmail(validEmail);
        loginPage.enterPassword(validPassword);
        loginPage.clickLogin();
  
        loginPage.verifySuccessfulLogin();
      });
  
      it("should display an error for invalid login credentials", () => {
        loginPage.enterEmail(validEmail);
        loginPage.enterPassword("InvalidPassword");
        loginPage.clickLogin();
  
        loginPage.verifyLoginError("Invalid email or password.");
      });
    });
  });
  