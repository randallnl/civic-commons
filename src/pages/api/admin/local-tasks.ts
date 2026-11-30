export const prerender=false;
import {requireAdmin,adminDb} from '../../../lib/adminAuth';
import {createWorkspaceHandlers} from '../../../lib/volunteerWorkspaceHttp.js';
export const {GET,POST}=createWorkspaceHandlers({requireAdmin,getDb:adminDb});
