import {LocalGovernmentError} from './localGovernmentValidation.js';
import {sourceLink,watchSources} from './watchSources.js';

// These are research leads. Never copy excerpts or keyword flags into a person's
// factual account, policy tags, affiliation, or published records.
export async function getSourceEvidenceItem(db,id){
 if(!Number.isSafeInteger(id)||id<=0)throw new LocalGovernmentError('Choose a source item.');
 const item=await db.prepare('SELECT id,source,url,title,excerpt,published,detected,fingerprint FROM source_watch_items WHERE id=?').bind(id).first();
 if(!item)throw new LocalGovernmentError('Source item not found.',404);
 const source=watchSources.find(s=>s.id===item.source);
 const url=source&&sourceLink(source,item.url);
 if(!url)throw new LocalGovernmentError('This source link is unavailable. Start a sourced update from your dashboard instead.');
 return {...item,url,sourceName:source.name,sourceKind:source.kind};
}

export function sourceEvidenceSeed(item,today){
 let kind='article';
 if(['youtube','odysee','rumble'].includes(item.source))kind='recording';
 else if(item.source==='reddit'||['posts','telegram'].includes(item.sourceKind))kind='comment';
 else if(['endorsements','page'].includes(item.sourceKind))kind='document';
 // Feed dates can represent future events or be missing. Require the volunteer
 // to establish a past publication/event date in those cases.
 const date=String(item.published||'').slice(0,10);
 const validDate=/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date&&date<=today;
 return {kind,title:item.title.slice(0,300),sourceUrl:item.url,eventDate:validDate?date:'',capturedOn:today};
}

export async function ownSourceEvidence(db,email,sourceItemId){
 return (await db.prepare(`SELECT e.id,e.person_id,e.community_id,e.status,e.duplicate_of,p.display_name,c.name AS community_name
  FROM volunteer_evidence e JOIN d1_people p ON p.id=e.person_id
  JOIN local_communities c ON c.id=e.community_id
  WHERE e.owner=? AND e.source_item_id=? ORDER BY e.id DESC LIMIT 50`).bind(email,sourceItemId).all()).results;
}
