import {LocalGovernmentError} from './localGovernmentValidation.js';
import {canSubmitLocalChanges} from './localChangeReview.js';
import {readBody,json} from './localChangeHttp.js';
import {getTask,workspaceOverview,claimTask,saveTask,rebaseTask,releaseTask,resumeTask,prepareTaskPreview,submitTask,askTaskHelp,answerTaskHelp} from './volunteerWorkspace.js';
export function createWorkspaceHandlers({requireAdmin,getDb}){
 async function handle(request,write){const auth=await requireAdmin(request);if(!auth.ok)return auth.response;if(!canSubmitLocalChanges(auth.session))return json({error:'An approved volunteer account is required.'},403);
 try{const db=getDb(),url=new URL(request.url);if(!write){if(url.searchParams.has('preview'))return json(await prepareTaskPreview(db,auth.session,Number(url.searchParams.get('preview'))));return json(url.searchParams.has('id')?await getTask(db,auth.session,Number(url.searchParams.get('id'))):await workspaceOverview(db,auth.session));}
 const origin=request.headers.get('origin');if(origin&&origin!==url.origin)return json({error:'Cross-origin updates are not allowed.'},403);if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return json({error:'Send JSON.'},415);
 const body=await readBody(request);if(!body||Array.isArray(body)||typeof body!=='object')throw new LocalGovernmentError('Send an update object.');const {action,...input}=body;
 const actions={claim:claimTask,save:saveTask,rebase:rebaseTask,release:releaseTask,resume:resumeTask,submit:submitTask,help:askTaskHelp,answer:answerTaskHelp};if(!Object.hasOwn(actions,action))throw new LocalGovernmentError('Choose a valid workspace action.');return json(await actions[action](db,auth.session,input),action==='claim'?201:200);
 }catch(e){if(e instanceof LocalGovernmentError)return json({error:e.message},e.status);console.error('Volunteer workspace request failed',e);return json({error:'Unable to save right now. Your entries are still here; try again.'},500);}}
 return {GET:({request})=>handle(request,false),POST:({request})=>handle(request,true)};
}
