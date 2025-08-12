import signIn from '../support/page/signIn.js';
import uploadTweets from '../support/page/uploadTweets.js';
describe('Uploading a file',()=>{

    it('uploading a file',()=>{
        signIn.login();
        uploadTweets.attachFile()


    });



});