export const prerender=false;
import {env} from 'cloudflare:workers';
import {currentAdminSession,adminDb} from '../../../lib/adminAuth';
import {evidenceFileResponse} from '../../../lib/volunteerEvidenceFiles.js';
export async function GET({request,params,url}){return evidenceFileResponse(adminDb(),env.volunteer_evidence,await currentAdminSession(request),params.id,{inline:url.searchParams.get('inline')==='1'});}
