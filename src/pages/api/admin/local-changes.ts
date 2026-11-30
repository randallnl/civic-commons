export const prerender = false;
import { requireAdmin, adminDb } from '../../../lib/adminAuth';
import { createLocalChangeHandlers } from '../../../lib/localChangeHttp.js';
export const { GET, POST } = createLocalChangeHandlers({ requireAdmin, getDb: adminDb });
