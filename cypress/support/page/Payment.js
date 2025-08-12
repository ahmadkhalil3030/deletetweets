class Payment {
  
  getIframeBody(selector) {
    return cy.get(selector)
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap);
  }


  cardInfo(cardNumber, expDate, cvc) {

    cy.contains('Premium').click();
    cy.get('.lifetime-plan > form > .subscribe-btn').click();

    if (cardNumber !== '') {
      this.getIframeBody('.__PrivateStripeElement > iframe').eq(0)
        .find('input[name="number"]')
        .should('be.visible')
        .type(cardNumber);
    }


    if (expDate !== '') {
      this.getIframeBody('iframe[name^="__privateStripeFrame"]')
        .find('input[name="expiry"]')
        .should('be.visible')
        .type(expDate);
    }

    
    if (cvc !== '') {
      this.getIframeBody('iframe[name^="__privateStripeFrame"]')
        .find('input[name="cvc"]')
        .should('be.visible')
        .type(cvc);
    }

        cy.get('#submit').should('be.visible').click();
  }
  invalidError(){

      cy.contains('Your card number is invalid.').should('be.visible');

    // ✅ Check for expiration year error
    cy.contains("Your card’s expiration year is in the past.").should('be.visible');
 
   
  }

  blankError(){
    
  }
}

export default new Payment();
