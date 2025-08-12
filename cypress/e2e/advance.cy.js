import advance from '../support/page/advance.js';
import signIn from '../support/page/signIn.js';

describe('Deleting tweets in bulk through advance', () => {

    beforeEach(() => {

        signIn.login();

    cy.visit('/premium/');
    
  });


it('Entering invalid tweet Ids less than 4 digit' ,() => {

    advance.shortIds();

});

it('Entering invalid tweet Ids more than 19 digit' ,() => {

    advance.longIds();

});

it('Entering tweet Ids and deleting them without checking the checkbox' ,() => {

    advance.withoutCheckbox();

});

it('Entering a valid tweet Ids and deleting them' ,() => {

    advance.validIds();

});

});