class deleteTweets{

tweetsCurrent(){
    cy.contains('Tweets').click();
    cy.get('#selected-all-label').click();
    cy.get('#delete-tweets-button').click();
    cy.get('.selected-filters-content').find('#tweets_term').click();
    cy.get(".selected-filters-content button[type='submit']").click();

}

selectTweets(){
    cy.contains('Tweets').click();
    cy.get('.delete_tweets_custom-checkbox').first().click();
    cy.get('#delete-tweets-button').click();
    cy.get('.selected-filters-content input#tweets_term').click();
    cy.get(".selected-filters-content button[type='submit']").should('be.visible').click();
}

withoutCheckbox(){
    cy.contains('Tweets').click();
    cy.get('.delete_tweets_custom-checkbox').eq(1).should('be.visible').click();
    cy.get('#delete-tweets-button').click();
    cy.get(".selected-filters-content button[type='submit']").should('be.visible').click();

}



applyFilter(){

    const filterApply = {
    label: 'Year',
    time: 'one year', 
    type: 'Tweet',
};

    cy.contains('Tweets').click();
    cy.get('.change-filter').click();
    cy.get('select[name="time"]').eq(1).should('be.visible').select('Tweets older than '+ filterApply.time);
    cy.get('select[name="tweet_type"]').eq(1).should('be.visible').select(filterApply.type);
    cy.get('select[name="source"]').should('be.visible').select('39695');
    cy.get('button[type="submit"]').eq(2).should('be.visible').click();
    cy.get('.search-tweets-content').then((content) => {

  if (content.text().includes('No tweets for current search')) {

    cy.log('skipping delete');

  } else {

    cy.get('#selected-all-label').click();
    cy.get('#delete-tweets-button').click();
    cy.get('.selected-filters-content #tweets_term').click();
    cy.get('.selected-filters-content .delete_tweets_confirms button').click();
  }

});

}
autoTask(){

const filter = {
  search: ' ',
  time: 'All my tweets',
  type: 'Tweet',


}
   cy.contains('Tweets').click();
   cy.get('[data-target="#automatic-task"]').click();
   cy.get('form[action="/delete-tweets/"] input[placeholder="Search tweets by text..."]').type(filter.search);
   cy.get('form[action="/delete-tweets/"] select#id_time').select(filter.time);
   cy.get('form[action="/delete-tweets/"] select#id_tweet_type').select(filter.type);
   cy.get('label > input').click();
   cy.get("#automatic-task button[type='submit']").click();






}

}
export default new deleteTweets();