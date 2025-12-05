/**
 * Custom Cypress Commands
 * Reusable commands for common actions
 */

// Import page objects
const HomePage = require('../pages/HomePage');
const SignInPage = require('../pages/SignInPage');

Cypress.Commands.add('loginViaUI', (email, password) => {
  const userEmail = email || Cypress.env('validEmail');
  const userPassword = password || Cypress.env('validPassword');
  
  SignInPage.visit();
  SignInPage.login(userEmail, userPassword);
});

/**
 * Custom command to navigate to login page from homepage
 * Usage: cy.navigateToLogin()
 */
Cypress.Commands.add('navigateToLogin', () => {
  HomePage.visit();
  HomePage.navigateToSignIn();
});

/**
 * Custom command to clear cookies and local storage
 * Usage: cy.clearAppData()
 */
Cypress.Commands.add('clearAppData', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});

/**
 * Custom command to verify user is logged in
 * Usage: cy.verifyLoggedIn()
 */
Cypress.Commands.add('verifyLoggedIn', () => {
  cy.url().should('not.include', '/login');
 
});

/**
 * Custom command to verify user is not logged in
 * Usage: cy.verifyNotLoggedIn()
 */
Cypress.Commands.add('verifyNotLoggedIn', () => {
  cy.url().should('include', '/login');
});

/**
 * Custom command to take screenshot with timestamp
 * Usage: cy.takeTimestampedScreenshot('test-name')
 */
Cypress.Commands.add('takeTimestampedScreenshot', (name) => {
  const timestamp = new Date().toISOString().replace(/:/g, '-');
  cy.screenshot(`${name}-${timestamp}`);
});

/**
 * Custom command to wait for page load
 * Usage: cy.waitForPageLoad()
 */
Cypress.Commands.add('waitForPageLoad', () => {
  cy.window().should('have.property', 'document');
  cy.document().should('have.property', 'readyState', 'complete');
});

/**
 * Custom command to handle potential alerts
 * Usage: cy.handleAlert()
 */
Cypress.Commands.add('handleAlert', () => {
  cy.on('window:alert', (text) => {
    cy.log(`Alert detected: ${text}`);
    return true;
  });
});

/**
 * Custom command to type slowly (for visual debugging)
 * Usage: cy.get('input').typeSlow('text')
 */
Cypress.Commands.add('typeSlow', { prevSubject: 'element' }, (subject, text, delay = 100) => {
  cy.wrap(subject).clear();
  text.split('').forEach((char) => {
    cy.wrap(subject).type(char);
    cy.wait(delay);
  });
});

/**
 * Custom command to verify element text
 * Usage: cy.get('selector').shouldHaveText('expected text')
 */
Cypress.Commands.add('shouldHaveText', { prevSubject: 'element' }, (subject, expectedText) => {
  cy.wrap(subject).should('be.visible');
  cy.wrap(subject).should('contain.text', expectedText);
});

/**
 * Custom command to verify network request
 * Usage: cy.verifyNetworkCall('/api/login', 'POST')
 */
Cypress.Commands.add('verifyNetworkCall', (url, method = 'GET') => {
  cy.intercept(method, url).as('apiCall');
  cy.wait('@apiCall').its('response.statusCode').should('be.oneOf', [200, 201]);
});

// Suppress console errors during test (optional)
Cypress.on('uncaught:exception', (err, runnable) => {
 
  console.log('Uncaught exception:', err.message);
  return false;
});