import {test,expect} from '../../src/fixtures/test';
import Ajv from 'ajv';
const validate=new Ajv().compile({type:'object',required:['id','beneficiary','amount','status'],additionalProperties:false,properties:{id:{type:'string',pattern:'^[a-f0-9-]{36}$'},beneficiary:{type:'string',minLength:1},amount:{type:'number',exclusiveMinimum:0,maximum:10000},status:{const:'ACCEPTED'}}});
test('payment response matches JSON schema',async({payments})=>{const r=await payments.create('Schema demo',42);expect(r.status()).toBe(201);expect(validate(await r.json()),JSON.stringify(validate.errors)).toBe(true);});
test('unauthenticated payment rejected',async({request})=>{expect((await request.post('/api/payments',{data:{beneficiary:'Demo',amount:1}})).status()).toBe(401);});
test('invalid credentials rejected',async({request})=>{expect((await request.post('/api/login',{data:{username:'demo',password:'incorrect-test-password'}})).status()).toBe(401);});