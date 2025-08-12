class uploadTweets{
    attachFile(){
            cy.visit('/premium/');
            cy.contains('Upload').click();
            cy.get('#dropper').selectFile('cypress/fixtures/files/tweets.js', { action: 'drag-drop' });
            cy.get('caption').should('be.visible');
    }




}
export default new uploadTweets