import { APIRequestContext, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
export class PaymentClient {
 constructor(private readonly request:APIRequestContext){}
 private async login(){const r=await this.request.post('/api/login',{data:{username:'demo',password:process.env.DEMO_PASSWORD||'local-demo-only'}});expect(r.status()).toBe(200);}
 async create(beneficiary:string,amount:number,key:string=randomUUID()){
 await this.login();return this.request.post('/api/payments',{data:{beneficiary,amount},headers:{'Idempotency-Key':key}});
 }
 async get(id:string){await this.login();return this.request.get('/api/payments/'+encodeURIComponent(id));}
}