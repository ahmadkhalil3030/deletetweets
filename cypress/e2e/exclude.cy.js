import signIn from '../support/page/signIn.js';
import exclude from '../support/page/exclude.js';

describe('excluding tweets',() => {

    beforeEach(() => {
      
              signIn.login();
              
          cy.visit('/premium/');
          
        });

    it('Excluding tweet with invalid tweet ID', () =>  {

        exclude.invalidId();

    });

    it('Excluding tweets with blank tweet ID',() =>{
        
        exclude.blankId()

    });

    it('Excluding tweets with valid tweet ID', () =>{
        
        exclude.validId();

    });

    it('adding tweets which are already excluded', () =>{
        
        exclude.alreadyExcluded();

    });
    
    it.only('deleting the Excluded tweet with valid tweet ID', () =>{
        
        exclude.deleteExcluded()

    });














});