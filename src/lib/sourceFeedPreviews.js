import {getSourceEvidenceItem} from './sourceEvidence.js';
import {sourcePreview,feedDate} from './sourceFeedPreviewDisplay.js';

// Reuse link_previews and the site's existing preview service. No new scraper,
// source evidence, or public article is created by requesting a presentation preview.
export async function loadSourcePreview(db,itemId,{getCachedPreviews,getPreview,now=Date.now}={}){
 const item=await getSourceEvidenceItem(db,itemId);
 const cached=sourcePreview((await getCachedPreviews([item.url])).get(item.url));
 if(cached)return cached;
 const previous=await db.prepare('SELECT preview_fetched_at FROM link_previews WHERE url=?').bind(item.url).first();
 const checked=feedDate(previous?.preview_fetched_at);
 if(checked&&now()-Date.parse(checked.iso)<15*60*1000)return null;
 let preview=null;
 try{preview=sourcePreview(await getPreview(item.url));}catch{ /* Retain the collected title and excerpt if preview service is unavailable. */ }
 if(!preview){
  // Empty cache rows suppress repeated unsuccessful requests for fifteen minutes.
  // Keep any metadata another request stored while this request was in flight.
  await db.prepare(`INSERT INTO link_previews(url,preview_fetched_at) VALUES(?,CURRENT_TIMESTAMP)
   ON CONFLICT(url) DO UPDATE SET preview_fetched_at=excluded.preview_fetched_at
   WHERE COALESCE(link_previews.preview_title,'')='' AND COALESCE(link_previews.preview_description,'')=''
    AND COALESCE(link_previews.preview_image_url,'')=''`).bind(item.url).run();
 }
 return preview;
}
export function sourcePreviewHandler({getSession,getDb,getCachedPreviews,getPreview}){
 return async({request,params})=>{
  const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
  if(!await getSession(request))return Response.json({error:'Sign in to load source previews.'},{status:401,headers});
  try{return Response.json({preview:await loadSourcePreview(getDb(),Number(params.id),{getCachedPreviews,getPreview})},{headers});}
  catch(e){return Response.json({error:e.status?e.message:'Preview unavailable. Open the original source.'},{status:e.status||503,headers});}
 };
}
