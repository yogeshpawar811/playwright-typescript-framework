import { Page, expect } from '@playwright/test';
export class PaymentPage {
 constructor(private readonly page:Page){}
 async open(){
 const r=await this.page.request.post('/api/login',{data:{username:'demo',password:process.env.DEMO_PASSWORD||'local-demo-only'}});
 expect(r.status()).toBe(200);await this.page.goto('/');
 }
 async submit(beneficiary:string,amount:string){
 await this.page.getByLabel('Beneficiary').fill(beneficiary);
 await this.page.getByLabel('Amount').fill(amount);
 await this.page.getByRole('button',{name:'Send payment'}).click();
 }
 get status(){return this.page.getByRole('status');}
}