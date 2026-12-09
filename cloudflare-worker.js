// Cloudflare Worker: private OpenAI transcription gateway.
// Set OPENAI_API_KEY and ACCESS_TOKEN as Worker secrets. Never commit their values.
const origin='https://jthalhammer-cloud.github.io';
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type','Vary':'Origin','Cache-Control':'no-store'};
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8'}});
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(request.headers.get('Origin')!==origin)return reply({error:'Origin not allowed'},403);
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(url.pathname!=='/transcribe'||request.method!=='POST')return reply({error:'Not found'},404);
 if(!env.OPENAI_API_KEY||!env.ACCESS_TOKEN||env.ACCESS_TOKEN.length<24)return reply({error:'Dienst nicht konfiguriert'},503);
 if(request.headers.get('Authorization')!=='Bearer '+env.ACCESS_TOKEN)return reply({error:'Zugangscode ungültig'},401);
 const length=Number(request.headers.get('Content-Length')||0);
 if(length>10000000)return reply({error:'Audioabschnitt zu groß'},413);
 try{
 const input=await request.formData();
 const file=input.get('file');
 if(!(file instanceof File)||!file.size||file.size>8000000)return reply({error:'Ungültiger Audioabschnitt'},400);
 const subject=String(input.get('subject')||'').slice(0,200);
 const previous=String(input.get('previous')||'').slice(-650);
 const data=new FormData();
 data.append('file',file,'abschnitt.wav');
 data.append('model','gpt-transcribe');
 data.append('prompt','Deutschsprachige Lehrveranstaltung, österreichisches Deutsch. Thema: '+subject+'. Wortgetreue Transkription mit korrekter Fachterminologie, Zahlen, Einheiten und Satzzeichen; nichts ergänzen oder sachlich korrigieren. Vorheriger Text nur als Kontext: '+previous);
 const upstream=await fetch('https://api.openai.com/v1/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+env.OPENAI_API_KEY},body:data});
 if(!upstream.ok)return reply({error:'OpenAI meldet HTTP '+upstream.status},upstream.status===429?429:502);
 const result=await upstream.json();
 if(typeof result.text!=='string')return reply({error:'Ungültige Modellantwort'},502);
 return reply({text:result.text});
 }catch{return reply({error:'Audioverarbeitung fehlgeschlagen'},500)}
}};