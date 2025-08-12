class archive{

    withoutCheckbox(){

    cy.contains('Archive Tweets').click();
    cy.get('#delete-tweets-button').click();
    cy.contains('Confirm').click();

    }

    archiveTweets(){

    cy.contains('Archive Tweets').click();
    cy.get('.delete_tweets_custom-checkbox label').eq(1).click();
    cy.get('#delete-tweets-button').click();
    cy.get(".selected-filters-content input#tweets_term").click();
    cy.contains('Start Deletion Task').click();


    }

    archiveCurrentpage(){

    cy.contains('Archive Tweets').click();
    cy.get('#selected-all-label').click();
    cy.get('#delete-tweets-button').click();
    cy.get(".selected-filters-content input#tweets_term").click();
    cy.contains('Start Deletion Task').click();

    }

    archiveWithfilter(){

        
    const filterApply = {
    label: 'Year',
    time: 'one year', 
    type: 'Tweet',
    search: ' ',
};

 cy.contains('Archive Tweets').click();
    cy.get('.change-filter').click();
    cy.get('.search-tweets-modal-form > :nth-child(1) > input').should('be.visible').type(filterApply.search);
    cy.get('#id_time').should('be.visible').select('Tweets older than '+ filterApply.time);
    cy.get('#id_tweet_type').should('be.visible').select(filterApply.type);
    cy.get('select[name="source"]').should('be.visible').select('39695');
    cy.get('.search-tweets-modal-form > button').should('be.visible').click();
    cy.get('#selected-all-label').click();
    cy.get('#delete-tweets-button').click();
    cy.get('.selected-filters-content > .delete_tweets_term > #tweets_term').click();
    cy.contains('Start Deletion Task').click();

    }




}
export default new archive();