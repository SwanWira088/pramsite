// JEMBATAN AI: tidak ada secret di browser. Chat hanya dikirim setelah pengguna memilih online.
export const CHAT_KEY='swan-companion-chat-v1';
export function readChat(storage){try{const x=JSON.parse(storage.getItem(CHAT_KEY)||'null');return Array.isArray(x)?x.filter(t=>t&&typeof t.question==='string'&&typeof t.answer==='string').slice(-12).map(t=>({question:t.question.slice(0,600),answer:t.answer.slice(0,700)})):[];}catch{return [];}}
export function writeChat(storage,history,remember){try{if(remember)storage.setItem(CHAT_KEY,JSON.stringify(history.slice(-12)));else storage.removeItem(CHAT_KEY);}catch{/* mode private tetap jalan */}}
export async function askSwan(message,history,context,signal){const r=await fetch('/api/swan-chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,history:history.slice(-8),context}),signal,cache:'no-store'});if(!r.ok){let msg;try{msg=(await r.json()).error;}catch{}throw Error(msg||'AI online belum tersedia.');}const out=await r.json();if(typeof out.reply!=='string')throw Error('Balasan tidak valid.');return out;}
export const publicPlaces=['/','/about','/journal','/library','/room','/fm'];
