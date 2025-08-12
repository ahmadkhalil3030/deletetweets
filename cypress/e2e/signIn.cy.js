import signIn from '../support/page/signIn.js';

describe('signIn into X on tweetdelete ', () => {

  it('signIn with details', () => {

    signIn.login();
    
    cy.visit('/premium/');
    


  })
})