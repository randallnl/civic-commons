export const prerender = false;

import { adminDb, canUseSourceDataTools, requireAdmin } from "../../../lib/adminAuth";
import { createLocalGovernmentHandlers } from "../../../lib/localGovernmentHttp.js";

export const { GET, POST } = createLocalGovernmentHandlers({
  requireAdmin,
  canManage: canUseSourceDataTools,
  getDb: adminDb,
});
