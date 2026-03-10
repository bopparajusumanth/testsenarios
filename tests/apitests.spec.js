const{test, expect} = require('@playwright/test');
const { request } = require('node:http');
const { exitCode } = require('node:process');


test.describe('POST/posts API validation', ()=> {

    const endpoint = 'https://jsonplaceholder.typicode.com/posts';

test('Excessively long string titles', async ({request}) => {
    const longTitle = 'A'.repeat(15000);
    const response = await request.post(endpoint, {
        data: {
            title: longTitle,
            body: "Test Body",
            userId: 2
        }
    });
    // Expecting a client error (400 or 413) for excessively long input
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
    
});

test('Unsupported special characters in title', async({request}) => {
    const specialTitle = "@#$%&*";
    const response = await request.post(endpoint, {
        data: {
            title: specialTitle,
            body: "Invalid Characters",
            userId: 1
        }
    });
    // Expecting a client error (400) for unsupported characters
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
 
});

test('Missing required fields userId', async({request}) =>  {
    const response = await request.post(endpoint, {
        data:{
            title: "Missing UserId",
            body: "Test Body"
            // userId is intentionally omitted
        }
    });
    // Expecting a client error (400) for missing required field
    expect(response.status()).toBe(400);

});

}); 



