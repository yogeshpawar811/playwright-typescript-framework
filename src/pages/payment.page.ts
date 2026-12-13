import { Page } from '@playwright/test';
export class PaymentPage {
 constructor(private readonly page:Page){}
 async open(){await this.page.goto('/');}
 async submit(beneficiary:string,amount:string){
 await this.page.getByLabel('Beneficiary').fill(beneficiary);
 await this.page.getByLabel('Amount').fill(amount);
 await this.page.getByRole('button',{name:'Send payment'}).click();
 }
 get status(){return this.page.getByRole('status');}
}