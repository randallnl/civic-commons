import { LocalGovernmentError } from './localGovernmentValidation.js';
import { canSubmitLocalChanges, getLocalChangeTarget, getLocalChange, listLocalChanges, submitLocalChange, reviewLocalChange } from './localChangeReview.js';
export function createLocalChangeHandlers({requireAdmin,getDb}) {
 async function handle(request,write){
  const auth=await requireAdmin(request);if(!auth.ok)return auth.response;
  if(!canSubmitLocalChanges(auth.session))return json({error:'Your account cannot use local updates.'},403);
  try{
   const db=getDb(),url=new URL(request.url);
   if(!write){const p=url.searchParams;
    if(p.has('id'))return json(await getLocalChange(db,auth.session,Number(p.get('id'))));
    if(p.has('kind'))return json(await getLocalChangeTarget(db,{kind:p.get('kind'),personId:Number(p.get('personId')),recordId:p.get('recordId')?Number(p.get('recordId')):null}));
    return json(await listLocalChanges(db,auth.session,{queue:p.get('queue')==='true',status:p.get('status')||'',before:Number(p.get('before')||0)}));
   }
   const origin=request.headers.get('origin');if(origin&&origin!==url.origin)return json({error:'Cross-origin updates are not allowed.'},403);
   if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return json({error:'Send the update as JSON.'},415);
   const body=await readBody(request);if(!body||Array.isArray(body)||typeof body!=='object')throw new LocalGovernmentError('Send an update object.');
   const {action,...input}=body;
   if(action==='submit')return json({submission:await submitLocalChange(db,auth.session,input)},201);
   if(action==='review'){const {decision,...fields}=input;return json({submission:await reviewLocalChange(db,auth.session,{...fields,action:decision})});}
   throw new LocalGovernmentError('Choose submit or review.');
  }catch(e){if(e instanceof LocalGovernmentError)return json({error:e.message},e.status);console.error('Local change request failed',e);return json({error:'Unable to save right now. Your entries are still here; please try again.'},500);}
 }
 return {GET:({request})=>handle(request,false),POST:({request})=>handle(request,true)};
}
export async function readBody(request){
 const limit=32768;if(Number(request.headers.get('content-length'))>limit)throw new LocalGovernmentError('The update is too large.',413);
 if(!request.body)throw new LocalGovernmentError('An update is required.');
 const reader=request.body.getReader(),decoder=new TextDecoder();let size=0,text='';
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();throw new LocalGovernmentError('The update is too large.',413);}text+=decoder.decode(value,{stream:true});}text+=decoder.decode();}finally{reader.releaseLock();}
 try{return JSON.parse(text);}catch{throw new LocalGovernmentError('The update could not be read.');}
}
export function json(value,status=200){return Response.json(value,{status,headers:{'Cache-Control':'no-store'}});}
