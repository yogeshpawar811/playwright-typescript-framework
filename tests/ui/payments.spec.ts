import {test,expect} from '../../src/fixtures/test';
test('@smoke submits valid payment',async({paymentPage})=>{
 await paymentPage.open();await paymentPage.submit('Demo recipient','25.50');
 await expect(paymentPage.status).toHaveText(/^Payment accepted: [a-f0-9-]+$/);
});
test('displays validation error',async({paymentPage})=>{
 await paymentPage.open();await paymentPage.submit('Demo recipient','-1');
 await expect(paymentPage.status).toHaveText('Invalid payment');
});