class signIn {
  login() {
    Cypress.on('uncaught:exception', () => false);
    
    cy.visit('/');
    cy.get('.sign-in-button > .nav-link').invoke('removeAttr', 'target').click();
      cy.get('#allow').click();
    
      cy.get('input[name="text"]').should('be.visible').type('AhmedKhali67601');
      cy.contains('Next').click();
      
      cy.get('input[name="password"]').should('be.visible').type('letmeplay');
      cy.contains('Log in').click();

    
  }
}

export default new signIn;


