import signIn from '../support/page/signIn.js';
import archive from '../support/page/archive.js';

describe('Archiving Tweets', () => {

      beforeEach(() => {
    
      signIn.login();
    
      cy.visit('/premium/');
        
      });


      beforeEach(function () {

      cy.get('body').then(($body) => {

      if ($body.find('.search-tweets-delete-items').text().includes('No tweets for current search.')) {

      cy.log('Skipping all tests in this suite');

      this.skip();

    }

  });

});

    
  it('Archiving tweets without checking the checkbox', () => {

    archive.withoutCheckbox();

  });

  it('Archiving tweets by selecting them',() => {
    
    archive.archiveTweets();


  })


  it('Archiving all tweets on current page by selecting them', () => {

    archive.archiveCurrentpage();

  });

  

it('Archiving tweets by applying filters', () => {

    archive.archiveWithfilter();

  });


});
