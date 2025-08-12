import signIn from '../support/page/signIn.js';
import deleteTweets from '../support/page/deleteTweets.js';

describe('Deleting Tweets ', () => {

  beforeEach(() => {
  
          signIn.login();
          
      cy.visit('/premium/');
      
    });

  it('deleting tweets by selecting all on current page', () => {
    
    deleteTweets.tweetsCurrent();
  });

  it('deleting tweets by selecting them', () => {
    
    deleteTweets.selectTweets();   
  });

  it.only('deleting tweets without checking checkbox', () => {
    
    deleteTweets.withoutCheckbox()
  });

  it(`Applying filter and deleting them`, () => {
    
    deleteTweets.applyFilter()

});

  it(`Applying filter and auto task`, () => {
    
    deleteTweets.autoTask();

});

});





