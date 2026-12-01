import {watchSources} from './watchSources.js';
const text=(value,max)=>typeof value==='string'?value.replace(/\s+/g,' ').trim().slice(0,max):'';
export function previewImageUrl(value){
 try{const url=new URL(value);const host=url.hostname.toLowerCase();
  if(url.protocol!=='https:'||url.username||url.password||url.port||!host.includes('.')||host.startsWith('[')||/^[\d.]+$/.test(host)||/\.(?:localhost|local|internal|test|invalid)$/.test(host))return '';
  return url.href;
 }catch{return '';}
}
export function sourcePreview(value){
 if(!value||typeof value!=='object')return null;
 const title=text(value.title,300),description=text(value.description,700),imageUrl=previewImageUrl(value.imageUrl);
 if(/^(?:log\s?in|sign\s?in|access denied|just a moment|attention required|verify you are human)(?:\b|$)/i.test(title))return null;
 return title||description||imageUrl?{title,description,imageUrl}:null;
}
export function feedMetadata(item){
 const source=watchSources.find(s=>s.id===item.source);
 const kind=['youtube','odysee','rumble'].includes(item.source)?'Video':item.source==='events'?'Event':source?.kind==='endorsements'?'Endorsement list':['posts','telegram'].includes(source?.kind)||item.source==='reddit'?'Public post':'Article or page';
 let host='';try{host=new URL(item.url).hostname.replace(/^www\./,'');}catch{}
 return {sourceName:source?.name||'Source',kind,host};
}
export function feedDate(value){
 if(!value)return null;
 const normalized=/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(value)?value.replace(' ','T')+'Z':value;
 const date=new Date(normalized);if(!Number.isFinite(date.getTime()))return null;
 return {iso:date.toISOString(),label:new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short',timeZone:'America/New_York'}).format(date)};
}

