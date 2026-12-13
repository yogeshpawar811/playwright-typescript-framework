import { APIRequestContext } from '@playwright/test';
import { randomUUID } from 'node:crypto';
export class PaymentClient {
 constructor(private readonly request:APIRequestContext){}
 create(beneficiary:string,amount:number,key:string=randomUUID()){
 return this.request.post('/api/payments',{data:{beneficiary,amount},headers:{'Idempotency-Key':key}});
 }
 get(id:string){return this.request.get('/api/payments/'+encodeURIComponent(id));}
}