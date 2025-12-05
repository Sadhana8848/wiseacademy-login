/**
 * Home Page Object Model
 * Contains all selectors and methods for the WiseAdmit homepage
 */

class HomePage {
  // Selectors
  get logo() {
    return cy.get('a[aria-label="Wise Admit"]');
  }

  get loginButton() {
    return cy.get('button#fade-button').contains('Login');
  }

  get loginDropdown() {
    return cy.get('.MuiMenu-root');
  }

  get studentsLink() {
    return cy.get('a[href="/students"]');
  }

  get partnersLink() {
    return cy.get('a[href="/recruiting-partners"]');
  }

  get scholarshipsLink() {
    return cy.get('a[href="/scholarships"]');
  }

  get wiseScoreLink() {
    return cy.get('a[href="/wisescore"]');
  }

  // Methods
  
  /**
   * Visit the WiseAdmit homepage
   */
  visit() {
    cy.visit('/');
    cy.url().should('include', 'wiseadmit.io');
    this.logo.should('be.visible');
  }

  /**
   * Click on the Login button in navigation bar
   */
  clickLoginButton() {
    this.loginButton.should('be.visible');
    this.loginButton.should('be.enabled');
    this.loginButton.click();
  }

  
  navigateToSignIn() {
    this.clickLoginButton();
   
    cy.wait(1000);
  }

 
  verifyHomepageLoaded() {
    this.logo.should('be.visible');
    this.loginButton.should('be.visible');
    cy.url().should('include', 'wiseadmit.io');
  }

  verifyNavigationLinks() {
    this.studentsLink.should('be.visible');
    this.partnersLink.should('be.visible');
    this.scholarshipsLink.should('be.visible');
    this.wiseScoreLink.should('be.visible');
  }
}

module.exports = new HomePage();