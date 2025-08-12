import signIn from '../support/page/signIn.js';
import Payment from '../support/page/Payment.js';

describe('Stripe Card Payment Tests', () => {

  beforeEach(() => {

    signIn.login();

    cy.visit('/premium/');
    
  });

  it('submits invalid card details', () => {

    Payment.cardInfo( '111111111111111', '01 / 24', '111');
    
  });

  it('submits blank card number', () => {

    Payment.cardInfo('', '', '');
  
  });

  it('submits with valid fields', () => {
    
    Payment.cardInfo( '4242424242424242', '0827', '918');
    
  });
});
