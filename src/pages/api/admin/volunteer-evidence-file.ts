export const prerender=false;
import {env} from 'cloudflare:workers';
import {requireAdmin,adminDb} from '../../../lib/adminAuth';
import {LocalGovernmentError} from '../../../lib/localGovernmentValidation.js';
import {boundedFileBytes,uploadEvidenceFile} from '../../../lib/volunteerEvidenceFiles.js';
import {json} from '../../../lib/localChangeHttp.js';
export async function POST({request}){
 const auth=await requireAdmin(request);if(!auth.ok)return auth.response;
 try{const url=new URL(request.url),origin=request.headers.get('origin');if(origin!==url.origin)throw new LocalGovernmentError('Same-origin upload required.',403);
 // Authorize before reading any upload bytes.
 const {getEvidence,volunteerActor,canWorkInTown}=await import('../../../lib/volunteerEvidence.js');
 const id=Number(url.searchParams.get('id')),row=await getEvidence(adminDb(),auth.session,id);if(row.owner!==volunteerActor(auth.session)||!await canWorkInTown(adminDb(),auth.session,row.community_id))throw new LocalGovernmentError('Author access required.',403);
 return json(await uploadEvidenceFile(adminDb(),env.volunteer_evidence,auth.session,{id,version:Number(url.searchParams.get('version')),filename:url.searchParams.get('filename')||'source',photo:url.searchParams.get('photo')==='1',bytes:await boundedFileBytes(request)}),201);
 }catch(e){if(e instanceof LocalGovernmentError)return json({error:e.message},e.status);console.error('Evidence file upload failed',e);return json({error:'Unable to upload this file. Your draft is still saved.'},500);}
}
