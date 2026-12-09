// API SERVER: kunci OpenAI dan Supabase hanya ada di server Vercel.
import { createHmac } from 'node:crypto';
import { cleanInput, cleanOutput, schema, instructions } from '../server/swan-policy.mjs';
const json = (res,status,data)=>res.status(status).json(data);
const cap = (raw, fallback, max) => { const n = Number(raw); return Number.isInteger(n) && n > 0 ? Math.min(n,max) : fallback; };
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(req.method!=='POST'){res.setHeader('Allow','POST');return json(res,405,{error:'Gunakan POST.'});}
  const env = process.env;
  if(env.SWAN_AI_ENABLED!=='true'||!env.OPENAI_API_KEY||!env.SWAN_SUPABASE_URL||!env.SWAN_SUPABASE_SERVER_KEY) return json(res,503,{error:'AI online belum aktif.'});
  // Browser lintas situs tidak boleh memakai endpoint lewat form atau fetch sederhana.
  if(!String(req.headers['content-type']||'').toLowerCase().startsWith('application/json')) return json(res,415,{error:'JSON diperlukan.'});
  const origin=req.headers.origin;
  if(origin){try{if(new URL(origin).host!==req.headers.host)return json(res,403,{error:'Origin tidak diizinkan.'});}catch{return json(res,403,{error:'Origin tidak valid.'});}}
  let input;
  try{const raw=typeof req.body==='string'?JSON.parse(req.body):req.body;if(JSON.stringify(raw||{}).length>16000) return json(res,413,{error:'Pesan terlalu panjang.'});input=cleanInput(raw);}catch{return json(res,400,{error:'Pesan tidak valid.'});}
  try{
    // LIMIT: kuota global harian + per IP per menit, atomik di database, gagal tertutup.
    const ip=String(req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
    const day=new Date().toISOString().slice(0,10);
    const visitor=createHmac('sha256',env.SWAN_SUPABASE_SERVER_KEY).update(day+'|'+ip).digest('hex');
    const quota=await fetch(env.SWAN_SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/rpc/swan_ai_quota',{method:'POST',headers:{apikey:env.SWAN_SUPABASE_SERVER_KEY,Authorization:'Bearer '+env.SWAN_SUPABASE_SERVER_KEY,'Content-Type':'application/json'},body:JSON.stringify({p_visitor:visitor,p_daily:cap(env.SWAN_DAILY_LIMIT,100,1000),p_minute:cap(env.SWAN_MINUTE_LIMIT,5,20)}),signal:AbortSignal.timeout(6000)});
    if(!quota.ok)return json(res,503,{error:'Pembatas AI belum siap.'});
    if(await quota.json()!==true)return json(res,429,{error:'Swan istirahat dulu, kuota ngobrol habis.'});
    const upstream=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:env.SWAN_AI_MODEL||'gpt-4.1-mini',store:false,instructions,input:JSON.stringify(input),max_output_tokens:350,text:{format:{type:'json_schema',name:'swan_reply',strict:true,schema}}}),signal:AbortSignal.timeout(18000)});
    if(!upstream.ok)return json(res,502,{error:'Otak online Swan lagi tidak tersedia.'});
    const data=await upstream.json();
    const output=(data.output||[]).flatMap(x=>x.content||[]).find(x=>x.type==='output_text')?.text;
    if(data.status!=='completed'||!output)return json(res,502,{error:'Balasan online belum selesai.'});
    return json(res,200,cleanOutput(JSON.parse(output)));
  }catch{return json(res,503,{error:'Swan belum bisa terhubung.'});}
}
