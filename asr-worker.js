import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';
env.allowLocalModels=false;
env.backends.onnx.wasm.numThreads=1;
self.onmessage=async({data:{pcm,model}})=>{
try{
self.postMessage({type:'status',text:'Whisper-Modell wird geladen. Beim ersten Start ist eine Internetverbindung erforderlich.'});
const asr=await pipeline('automatic-speech-recognition',model,{quantized:true});
const step=16000*25;
for(let start=0;start<pcm.length;start+=step){
const segment=pcm.slice(start,Math.min(start+step,pcm.length));
const out=await asr(segment,{language:'german',task:'transcribe',return_timestamps:false});
const sec=Math.floor(start/16000);
const stamp=[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(v=>String(v).padStart(2,'0')).join(':');
self.postMessage({type:'part',text:'['+stamp+'] '+(out.text||'').trim(),percent:Math.round(Math.min(start+step,pcm.length)/pcm.length*100)});
}
self.postMessage({type:'done'});
}catch(e){self.postMessage({type:'error',text:'Transkription fehlgeschlagen: '+e.message})}
};