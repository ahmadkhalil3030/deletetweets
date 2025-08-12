class exclude{
tweetId = {
    Id: '586323769142054912'
  };
 invalidTweetId = {
    Id: '127645378925342567'
}

    invalidId(){
       

        cy.contains('Exclude').click();
        cy.get('#id_tweet_id').type(this.invalidTweetId.Id);
        cy.get('#submit-id-submit').click();
        cy.get('strong').should('contain',"Failed to fetch tweet '" + this.invalidTweetId.Id + "' from Twitter. Please check the ID number you're submitting.");

    }

    blankId(){

        cy.contains('Exclude').click();
        cy.get('#submit-id-submit').click();

    }
    

    validId(){


        cy.contains('Exclude').click();
        cy.get('#id_tweet_id').type(this.tweetId.Id);
        cy.get('#submit-id-submit').click();

    }

    alreadyExcluded(){

        cy.contains('Exclude').click();
        cy.get('#id_tweet_id').type(this.tweetId.Id);
        cy.get('#submit-id-submit').click();
        cy.get('strong').should('contain.text', "Tweet '" + this.tweetId.Id + "' is already excluded");

    }
    deleteExcluded(){

        cy.contains('Exclude').click();
        cy.get('span.fas.fa-times.red').click();
        cy.get('.btn-danger').click();


    }
    


}
export default new exclude()