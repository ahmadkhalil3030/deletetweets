class advance {
  tweetId = {
    shortNumber: '876',
    longNumber: '87635235617654328761',
    validNumber: '587347077824258049',
  };

  shortIds() {
    cy.contains('Advanced').click();
    cy.get('#id_tweet_ids').type(this.tweetId.shortNumber + '{enter}');
    cy.get('#id_agree_terms').click();
    cy.get('#submit-id-submit').click();
    cy.get('strong').should('contain',this.tweetId.shortNumber + "' is not a valid tweet ID. Must be 4-19 digits");
  }

  longIds() {
    cy.contains('Advanced').click();
    cy.get('#id_tweet_ids').type(this.tweetId.longNumber + '{enter}');
    cy.get('#id_agree_terms').click();
    cy.get('#submit-id-submit').click();
    cy.get('strong').should('contain',this.tweetId.longNumber + "' is not a valid tweet ID. Must be 4-19 digits");
  }
  withoutCheckbox(){
    cy.contains('Advanced').click();
    cy.get('#id_tweet_ids').type('1670621239776514049{enter}');
    cy.get('#id_tweet_ids').type('587347077824258049{enter}');
    cy.get('#submit-id-submit').click();
    cy.get('strong').should('contain','Please agree to our terms to contin');

  }
  validIds(){
    cy.contains('Advanced').click();
    cy.get('#id_tweet_ids').type(this.tweetId.validNumber + '{enter}');
    cy.get('#id_agree_terms').click();
    cy.get('#submit-id-submit').click();
  }
}

export default new advance();
