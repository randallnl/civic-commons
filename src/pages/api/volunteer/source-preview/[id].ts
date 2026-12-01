export const prerender=false;
import {currentAdminSession,adminDb} from '../../../../lib/adminAuth';
import {getArticlePreview,getCachedArticlePreviews} from '../../../../lib/articlePreviews.js';
import {sourcePreviewHandler} from '../../../../lib/sourceFeedPreviews.js';
export const GET=sourcePreviewHandler({getSession:currentAdminSession,getDb:adminDb,getCachedPreviews:getCachedArticlePreviews,getPreview:getArticlePreview});
