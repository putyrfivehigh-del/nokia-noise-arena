import { getStore } from '@netlify/blobs';
import { randomUUID } from 'node:crypto';
const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
export default async (req)=>{
 try {
 const room=new URL(req.url).searchParams.get('room')||'nokia-arena';
 if(!/^[a-zA-Z0-9_-]{1,80}$/.test(room))return reply({error:'Invalid room'},400);
 const store=getStore({name:'noise-arena',consistency:'strong'});
 if(req.method==='POST'){
 const b=await req.json();
 if(!Array.isArray(b.answers)||b.answers.length!==3||!b.answers.every(x=>Number.isInteger(x)&&x>=0&&x<=4)||typeof b.alias!=='string'||!b.alias.trim()||b.alias.length>35)return reply({error:'Invalid entry'},400);
 const id=/^[0-9a-f-]{36}$/i.test(b.id||'')?b.id:randomUUID();
 const row={id,alias:b.alias.trim(),answers:b.answers,score:Math.round(b.answers.reduce((a,x)=>a+x,0)*100/12),created_at:new Date().toISOString()};
 await store.setJSON(room+'/'+id,row);return reply({ok:true},201);
 }
 if(req.method==='GET'){
 const rows=[];for await(const page of store.list({prefix:room+'/',paginate:true})){const batch=await Promise.all(page.blobs.map(x=>store.get(x.key,{type:'json'})));rows.push(...batch.filter(Boolean));}
 return reply(rows.sort((a,b)=>b.score-a.score||a.created_at.localeCompare(b.created_at)));
 }
 return reply({error:'Method not allowed'},405);
 }catch(e){console.error(e);return reply({error:'Arena temporarily unavailable'},500);}
};
