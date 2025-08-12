import signIn from '../support/page/signIn.js';

describe('Logout the profile',() => {

    it('logging out the profile',()=>{

    signIn.login();
    cy.visit('/premium/');
    cy.contains('Log out').click();
    cy.url().should('include', '/');


    })


})