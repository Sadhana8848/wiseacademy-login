
import './commands';



// Configure global settings
Cypress.on('uncaught:exception', (err, runnable) => {
  
  console.error('Uncaught exception:', err);
  return false;
});

// Before each test
beforeEach(() => {
 
  cy.clearCookies();
  cy.clearLocalStorage();
  
  // Set viewport
  cy.viewport(1920, 1080);
  
 
});

// After each test
afterEach(function() {
  // Take screenshot on failure
  if (this.currentTest.state === 'failed') {
    const testName = this.currentTest.title.replace(/\s+/g, '-');
    cy.screenshot(`failed-${testName}`, { capture: 'fullPage' });
  }
});


Cypress.config('defaultCommandTimeout', 10000);
Cypress.config('pageLoadTimeout', 30000);

// Add custom error messages
Cypress.on('fail', (error, runnable) => {
  console.error('Test failed:', error.message);
  throw error;
});


Cypress.on('test:before:run', (test) => {
  console.log(`Starting test: ${test.title}`);
});

Cypress.on('test:after:run', (test) => {
  console.log(`Finished test: ${test.title} - Status: ${test.state}`);
});