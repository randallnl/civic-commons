export const prerender=false;
import {requireAdmin,adminDb} from '../../../lib/adminAuth';
import {createMeetingDecisionHandlers} from '../../../lib/meetingDecisionHttp.js';
export const {GET,POST}=createMeetingDecisionHandlers({requireAdmin,getDb:adminDb});
