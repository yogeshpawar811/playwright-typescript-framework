import {test,expect} from '../../src/fixtures/test';
import {randomUUID} from 'node:crypto';
test('@smoke creates and retrieves payment',async({payments})=>{
 const r=await payments.create('Synthetic recipient',25.50);expect(r.status()).toBe(201);
 const p=await r.json();expect(p).toMatchObject({amount:25.50,status:'ACCEPTED'});
 const g=await payments.get(p.id);expect(g.status()).toBe(200);expect(await g.json()).toEqual(p);
});
for(const amount of [0,-1,10001,1.001])test('rejects amount '+amount,async({payments})=>{
 expect((await payments.create('Synthetic recipient',amount)).status()).toBe(400);
});
test('idempotent replay and conflict',async({payments})=>{
 const key=randomUUID();const a=await payments.create('Demo',10,key);expect(a.status()).toBe(201);
 const b=await payments.create('Demo',10,key);expect(b.status()).toBe(200);expect(await b.json()).toEqual(await a.json());
 expect((await payments.create('Demo',11,key)).status()).toBe(409);
});
test('unknown payment',async({payments})=>{expect((await payments.get(randomUUID())).status()).toBe(404);});