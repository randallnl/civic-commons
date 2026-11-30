import {LocalGovernmentError} from './localGovernmentValidation.js';
import {canSubmitLocalChanges} from './localChangeReview.js';
import {readBody,json} from './localChangeHttp.js';
import {getDecisionTarget,getDecisionSubmission,listDecisionSubmissions,listPublishedDecisions,submitDecision,reviewDecision} from './meetingDecisions.js';
export function createMeetingDecisionHandlers({requireAdmin,getDb}){
 async function handle(request,write){
  const auth=await requireAdmin(request);if(!auth.ok)return auth.response;
  if(!canSubmitLocalChanges(auth.session))return json({error:'Your account cannot submit meeting decisions.'},403);
  try{const db=getDb(),url=new URL(request.url),p=url.searchParams;
   if(!write){
    if(p.has('id'))return json(await getDecisionSubmission(db,auth.session,Number(p.get('id'))));
    if(p.has('target'))return json(await getDecisionTarget(db,p.get('target')?Number(p.get('target')):null));
    if(p.has('meetingDate'))return json(await listPublishedDecisions(db,{bodyId:Number(p.get('bodyId')||0),date:p.get('meetingDate')}));
    return json(await listDecisionSubmissions(db,auth.session,{queue:p.get('queue')==='true',status:p.get('status')||'',before:Number(p.get('before')||0)}));
   }
   const origin=request.headers.get('origin');if(origin&&origin!==url.origin)return json({error:'Cross-origin updates are not allowed.'},403);
   if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return json({error:'Send the update as JSON.'},415);
   const body=await readBody(request);if(!body||Array.isArray(body)||typeof body!=='object')throw new LocalGovernmentError('Send an update object.');
   const {action,...input}=body;
   if(action==='submit')return json({submission:await submitDecision(db,auth.session,input)},201);
   if(action==='review')return json({submission:await reviewDecision(db,auth.session,input)});
   throw new LocalGovernmentError('Choose submit or review.');
  }catch(e){if(e instanceof LocalGovernmentError)return json({error:e.message},e.status);console.error('Meeting decision request failed',e);return json({error:'Unable to save right now. Your entries are still here; please try again.'},500);}
 }
 return {GET:({request})=>handle(request,false),POST:({request})=>handle(request,true)};
}
