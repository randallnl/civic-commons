export const prerender=false;
import {requireAdmin,adminDb} from '../../../lib/adminAuth';
import {createEvidenceHandlers} from '../../../lib/volunteerEvidenceHttp.js';
export const {GET,POST}=createEvidenceHandlers({requireAdmin,getDb:adminDb});
