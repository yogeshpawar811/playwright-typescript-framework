const http=require('node:http');
const {randomUUID}=require('node:crypto');
const payments=new Map(), sessions=new Map();
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>Demo Bank</title><h1>Make a payment</h1><form><label>Beneficiary <input name="beneficiary" required></label><label>Amount <input name="amount" type="number" step="0.01" required></label><button>Send payment</button></form><p role="status"></p><script>document.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const r=await fetch('/api/payments',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':crypto.randomUUID()},body:JSON.stringify({beneficiary:f.get('beneficiary'),amount:Number(f.get('amount'))})});const d=await r.json();document.querySelector('[role=status]').textContent=r.ok?'Payment accepted: '+d.id:d.error;};</script></html>`;
http.createServer(async(req,res)=>{
 const send=(status,data,headers={})=>{res.writeHead(status,{'Content-Type':'application/json',...headers});res.end(JSON.stringify(data));};
 const path=new URL(req.url,'http://localhost').pathname;
 if(req.method==='GET'&&path==='/health')return send(200,{status:'ok'});
 if(req.method==='GET'&&path==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(html);}
 if(req.method==='POST'&&path==='/api/login'){
 let raw='';for await(const c of req){raw+=c;if(raw.length>16384)return send(413,{error:'Payload too large'});}
 let p;try{p=JSON.parse(raw);}catch{return send(400,{error:'Invalid JSON'});}
 if(p?.username!=='demo'||p?.password!==(process.env.DEMO_PASSWORD||'local-demo-only'))return send(401,{error:'Invalid credentials'});
 const token=randomUUID();sessions.set(token,Date.now()+3600000);
 return send(200,{authenticated:true},{'Set-Cookie':'session='+token+'; HttpOnly; SameSite=Strict; Path=/'});
 }
 if(path.startsWith('/api/payments')){
 const token=(req.headers.cookie||'').match(/(?:^|;\s*)session=([^;]+)/)?.[1];
 if(!token||!(sessions.get(token)>Date.now()))return send(401,{error:'Unauthorized'});
 }
 if(req.method==='POST'&&path==='/api/payments'){
  let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>16384)return send(413,{error:'Payload too large'});}
  let p;try{p=JSON.parse(raw);}catch{return send(400,{error:'Invalid JSON'});}
  if(!p||typeof p.beneficiary!=='string'||!p.beneficiary.trim()||typeof p.amount!=='number'||!Number.isFinite(p.amount)||p.amount<=0||p.amount>10000||Math.abs(p.amount*100-Math.round(p.amount*100))>1e-7)return send(400,{error:'Invalid payment'});
  const key=req.headers['idempotency-key'];if(!key)return send(400,{error:'Missing idempotency key'});
  const old=payments.get(key);if(old){if(old.amount!==p.amount||old.beneficiary!==p.beneficiary)return send(409,{error:'Idempotency conflict'});return send(200,old);}
  const record={id:randomUUID(),beneficiary:p.beneficiary,amount:p.amount,status:'ACCEPTED'};payments.set(key,record);return send(201,record);
 }
 if(req.method==='GET'&&path.startsWith('/api/payments/')){const p=[...payments.values()].find(x=>x.id===path.split('/').pop());return p?send(200,p):send(404,{error:'Not found'});}
 send(404,{error:'Not found'});
}).listen(4173,'127.0.0.1');