import {z} from 'zod';
import {LocalGovernmentError} from './localGovernmentValidation.js';
import {canSubmitLocalChanges,canReviewLocalChanges} from './localChangeReview.js';
import {getPersonGovernmentRoles} from './localGovernment.js';
import {getLocalDirectory,localToday} from './localDirectory.js';
import {getSourceEvidenceItem,sourceEvidenceSeed} from './sourceEvidence.js';

export const evidenceKinds={recording:'Meeting timestamp or note',comment:'Public comment or screenshot',article:'Article',document:'Minutes or document'};
export const correctionFields={source:'Source link or supporting file',location:'Timestamp, page, or source location',role:'Person, office, term, or election',dates:'Event or capture dates',account:'Factual account or quotation',stage:'Proposed versus adopted action',context:'Impact, topics, or context',freeStateThemes:'Free State policy tags',photos:'Submitted photos',mentions:'Tagged people'};
export const evidenceStateLabel=row=>row.duplicate_of?'Linked duplicate':evidenceStates[row.status];
export const evidenceStates={draft:'Draft',pending:'Submitted for review',needs_changes:'Changes requested',published:'Published',rejected:'Not accepted'};
export const evidenceIssues={schools:'Schools',roads:'Roads and public works',water:'Water and sewer',safety:'Public safety',libraries:'Libraries',housing:'Housing and land use',support:'Social support',other:'Other'};
export const evidencePolicies={services:'Service closure or reduction',privatization:'Privatization or outsourcing',funding:'Funding reduction',administration:'Administrative requirements',safety_rules:'Safety rule changes',zoning:'Zoning changes',safety_net:'Safety-net changes',enforcement:'Enforcement funding changes',conduct:'Public conduct / reported threats',other:'Other'};
// Update-level policy themes from /free-staters, not evidence of membership or a profile label.
export const budgetPolicyTags={
 shutdown_public_services:'Shutting down public services',
 privatize_public_services:'Privatizing public services',
 defund_public_entities:'Defunding public entities',
 add_bureaucratic_demands:'Adding bureaucratic demands',
 threaten_public_officials:'Threatening public officials',
 remove_safety_regulations:'Removing safety regulations',
 remove_zoning_regulations:'Removing zoning regulations',
 remove_social_safety_nets:'Removing social safety nets',
 defund_regulatory_enforcement:'Defunding enforcement of regulations',
};
export const evidenceFreeStateThemes={...budgetPolicyTags,
 education:'Public education funding cuts or school voucher expansion',
 taxes:'State or business tax cuts',
 protections:'Rollback of environmental or public health protections',
 services:'Cuts to healthcare or other public services',
 local_control:'State override of local housing or zoning decisions',
 lgbtq_rights:'Restrictions on LGBTQ+ rights',
 government:'Cuts to state agencies or programs',
};
const freeStateThemeKeys=Object.keys(evidenceFreeStateThemes);
const freeStateThemesSchema=z.array(z.enum(freeStateThemeKeys)).max(freeStateThemeKeys.length)
 .transform(themes=>freeStateThemeKeys.filter(key=>themes.includes(key))).default([]);
export const actionStages={statement:'Statement or comment',proposed:'Proposed',adopted:'Adopted',implemented:'Implemented',unknown:'Not established'};
const id=z.number().int().positive(),short=z.string().trim().max(300),email=z.email().toLowerCase();
export const evidencePhotoLimit=8;
const draftSchema=z.object({format:z.enum(['evidence','community']).default('evidence'),displayName:z.string().trim().max(160).default(''),email:z.string().trim().max(254).pipe(z.union([z.literal(''),email])).default(''),taggedPersonIds:z.array(id).max(12).transform(ids=>[...new Set(ids)]).default([]),photos:z.array(z.uuid()).max(evidencePhotoLimit).transform(ids=>[...new Set(ids)]).default([]),kind:z.enum(Object.keys(evidenceKinds)).default('recording'),roleKey:z.string().max(100).default('unknown'),title:short.default(''),eventDate:z.string().max(10).default(''),sourceUrl:z.string().trim().max(2048).default(''),sourceLocation:z.string().trim().max(500).default(''),capturedOn:z.string().max(10).default(''),summary:z.string().trim().max(5000).default(''),quote:z.string().trim().max(3000).default(''),issue:z.enum(['',...Object.keys(evidenceIssues)]).default(''),policy:z.enum(['',...Object.keys(evidencePolicies)]).default(''),stage:z.enum(Object.keys(actionStages)).default('unknown'),context:z.string().trim().max(3000).default(''),freeStateThemes:freeStateThemesSchema,reviewerNote:z.string().trim().max(2000).default(''),decisionId:id.nullable().default(null),attachments:z.array(z.uuid()).max(5).default([])}).strict();
function parse(schema,value){const r=schema.safeParse(value);if(!r.success)throw new LocalGovernmentError(r.error.issues.map(x=>`${x.path.join('.')}: ${x.message}`).join('; '));return r.data;}
export function volunteerActor(session){if(!canSubmitLocalChanges(session)||!session.email)throw new LocalGovernmentError('Use your existing approved volunteer account.',403);return session.email.trim().toLowerCase();}
function reviewer(session){volunteerActor(session);if(!canReviewLocalChanges(session))throw new LocalGovernmentError('Reviewer access required.',403);}
export async function canWorkInTown(db,session,communityId){const who=volunteerActor(session);parse(id,communityId);if(canReviewLocalChanges(session))return true;return Boolean(await db.prepare(`SELECT m.email FROM volunteer_community_memberships m JOIN volunteer_reviewers v ON v.email=m.email WHERE m.community_id=? AND m.email=? AND m.active=1 AND v.status='approved'`).bind(communityId,who).first());}
async function requireTown(db,session,communityId){if(!await canWorkInTown(db,session,communityId))throw new LocalGovernmentError('You are not assigned to this town. Your existing state workspace is still available.',403);}
export async function volunteerTowns(db,session){const who=volunteerActor(session);return (await db.prepare(`SELECT c.* FROM local_communities c WHERE ?=1 OR EXISTS(SELECT 1 FROM volunteer_community_memberships m JOIN volunteer_reviewers v ON v.email=m.email WHERE m.community_id=c.id AND m.email=? AND m.active=1 AND v.status='approved') ORDER BY c.name`).bind(canReviewLocalChanges(session)?1:0,who).all()).results;}
export async function assignVolunteer(db,session,input){reviewer(session);const p=parse(z.object({communityId:id,email,personId:id.nullable().default(null),responsibility:z.enum(['primary','backup']).default('primary'),active:z.boolean().default(true),useTownDefault:z.boolean().default(false)}).strict(),input),who=volunteerActor(session);
 if(p.useTownDefault&&(!p.personId||!p.active))throw new LocalGovernmentError('Choose a person to restore town coverage.');
 if(!await db.prepare("SELECT email FROM volunteer_reviewers WHERE email=? AND (?=0 OR (status='approved' AND role IN ('volunteer','profile_reviewer','super_admin')))").bind(p.email,Number(p.active)).first())throw new LocalGovernmentError('Choose an approved account from the existing volunteer registry.');
 if(!await db.prepare('SELECT id FROM local_communities WHERE id=?').bind(p.communityId).first())throw new LocalGovernmentError('Town not found.',404);
 if(p.personId&&!await db.prepare('SELECT id FROM d1_people WHERE id=?').bind(p.personId).first())throw new LocalGovernmentError('Choose an existing person.',404);
 if(p.personId&&!await db.prepare('SELECT email FROM volunteer_community_memberships WHERE community_id=? AND email=? AND (?=0 OR active=1)').bind(p.communityId,p.email,Number(p.active)).first())throw new LocalGovernmentError('Assign this volunteer to the town first.');
 try{if(p.personId)await db.prepare(`INSERT INTO volunteer_person_assignments(community_id,email,person_id,responsibility,active,assigned_by,excluded) VALUES(?,?,?,?,?,?,?) ON CONFLICT(community_id,email,person_id) DO UPDATE SET responsibility=excluded.responsibility,active=excluded.active,assigned_by=excluded.assigned_by,excluded=excluded.excluded,updated_at=CURRENT_TIMESTAMP`).bind(p.communityId,p.email,p.personId,p.responsibility,Number(p.active&&!p.useTownDefault),who,Number(!p.active)).run();
 else await db.batch([db.prepare(`INSERT INTO volunteer_community_memberships(community_id,email,active,assigned_by) VALUES(?,?,?,?) ON CONFLICT(community_id,email) DO UPDATE SET active=excluded.active,assigned_by=excluded.assigned_by,updated_at=CURRENT_TIMESTAMP`).bind(p.communityId,p.email,Number(p.active),who),...(p.active?[]:[db.prepare('UPDATE volunteer_person_assignments SET active=0,assigned_by=?,updated_at=CURRENT_TIMESTAMP WHERE community_id=? AND email=?').bind(who,p.communityId,p.email)])]);
 }catch(e){if(/UNIQUE/.test(e.message))throw new LocalGovernmentError('This person already has a primary volunteer. Remove that assignment or choose backup.',409);throw e;}return {ok:true};
}
export async function townCoverage(db,session,communityId){await requireTown(db,session,communityId);const community=await db.prepare('SELECT * FROM local_communities WHERE id=?').bind(communityId).first();if(!community)throw new LocalGovernmentError('Town not found.',404);const directory=await getLocalDirectory(db,community.slug);
 const members=(await db.prepare(`SELECT m.*,v.name FROM volunteer_community_memberships m JOIN volunteer_reviewers v ON v.email=m.email WHERE m.community_id=? AND m.active=1 AND v.status='approved' AND v.role IN ('volunteer','profile_reviewer','super_admin') ORDER BY v.name,m.email`).bind(communityId).all()).results;
 const overrides=(await db.prepare(`SELECT a.* FROM volunteer_person_assignments a WHERE a.community_id=?`).bind(communityId).all()).results;
 const people=new Map([...directory.officeRoles,...directory.candidateRoles].map(r=>[r.personId,{id:r.personId,name:r.name,slug:r.slug,photoUrl:r.photoUrl,hasLocalRole:true,role:r.officeTitle+' · '+r.governingBodyName}]));
 // A person explicitly associated with this town stays on its roster when a
 // volunteer leaves or is excluded. Assignment exceptions affect that volunteer,
 // not the town's association with the shared person profile.
 const extra=(await db.prepare(`SELECT DISTINCT p.id,p.display_name AS name,p.slug,p.photo_url AS photoUrl FROM d1_people p JOIN volunteer_person_assignments a ON a.person_id=p.id WHERE a.community_id=?`).bind(communityId).all()).results;
 for(const p of extra)if(!people.has(p.id))people.set(p.id,{...p,role:'Shared person profile · See office and term on profile'});
 const byPerson=new Map();for(const a of overrides){if(!byPerson.has(a.person_id))byPerson.set(a.person_id,new Map());byPerson.get(a.person_id).set(a.email,a);}
 const who=volunteerActor(session);
 return {community,directory,members,people:[...people.values()].map(p=>{
  const assignments=[],exclusions=[];
  for(const member of members){
   const override=byPerson.get(p.id)?.get(member.email);
   if(override?.excluded){exclusions.push({...override,name:member.name});continue;}
   assignments.push(override?.active?{...override,name:member.name,inherited:false}:{community_id:communityId,person_id:p.id,email:member.email,name:member.name,responsibility:'town',inherited:true});
  }
  return {...p,assignments,exclusions,mine:assignments.some(a=>a.email===who),excludedForMe:exclusions.some(a=>a.email===who)};
 })};
}

export async function evidenceRoleOptions(db,personId){const p=await getPersonGovernmentRoles(db,personId);if(!p)throw new LocalGovernmentError('Person not found.',404);
 return [{key:'unknown',label:'Office or term not established'},...p.localOfficeRoles.map(r=>({key:'local-office:'+r.id,label:`${r.officeTitle} · ${r.communityName} · ${r.termStart||r.serviceStart||'Start not established'} to ${r.termEnd||r.termEndMonth||'end not established'}`})),...p.localCandidateRoles.map(r=>({key:'local-candidate:'+r.id,label:`Candidate: ${r.officeTitle} · ${r.communityName} · ${r.electionDate}`})),...p.stateElectedRoles.map(r=>({key:'state-office:'+r.id,label:`State ${r.legislativebody==='S'?'Senate':'House'} · District ${r.district||'not recorded'} · ${r.sessionYear} session`})),...p.stateCandidateRoles.map(r=>({key:'state-candidate:'+r.id,label:`Candidate: ${r.office||r.officeType||'State office'} · ${r.electionYear} election`}))];
}
export async function getEvidence(db,session,evidenceId){const who=volunteerActor(session);parse(id,evidenceId);const row=await db.prepare(`SELECT e.*,p.display_name,p.slug,p.photo_url,c.name AS community_name FROM volunteer_evidence e JOIN d1_people p ON p.id=e.person_id JOIN local_communities c ON c.id=e.community_id WHERE e.id=? AND (e.owner=? OR ?=1)`).bind(evidenceId,who,canReviewLocalChanges(session)?1:0).first();if(!row)throw new LocalGovernmentError('Update not found.',404);return {...row,reviewFields:JSON.parse(row.review_fields_json),sourceOrigin:row.source_snapshot_json?JSON.parse(row.source_snapshot_json):null,draft:JSON.parse(row.draft_json),published:row.published_json?JSON.parse(row.published_json):null};}
export async function listEvidence(db,session,{queue=false,communityId=null,before=0,excludeOwn=false}={}){const who=volunteerActor(session);if(queue)reviewer(session);const clauses=[queue?"(e.status='pending' OR (e.help_question<>'' AND e.help_answer=''))":'e.owner=?'],values=queue?[]:[who];if(queue&&excludeOwn){clauses.push("e.owner<>? AND e.status='pending' AND e.duplicate_of IS NULL");values.push(who);}if(communityId){parse(id,communityId);clauses.push('e.community_id=?');values.push(communityId);}if(before){parse(id,before);clauses.push('e.id<?');values.push(before);}return (await db.prepare(`SELECT e.id,e.person_id,e.owner,e.status,e.version,e.duplicate_of,e.review_note,json_extract(e.draft_json,'$.eventDate') AS event_date,json_extract(e.draft_json,'$.roleLabel') AS role_label,json_extract(e.draft_json,'$.sourceUrl') AS source_url,e.help_question,e.help_answer,e.updated_at,e.published_at,e.created_at,substr(json_extract(e.draft_json,'$.summary'),1,501) AS excerpt,json_extract(e.draft_json,'$.displayName') AS contributor,json_extract(e.draft_json,'$.photos[0]') AS photo_id,json_extract(e.draft_json,'$.freeStateThemes') AS themes_json,json_array_length(e.draft_json,'$.photos') AS photo_count,COALESCE(NULLIF(json_extract(e.draft_json,'$.title'),''),substr(json_extract(e.draft_json,'$.summary'),1,90)) AS title,p.display_name,p.slug,c.name AS community_name FROM volunteer_evidence e JOIN d1_people p ON p.id=e.person_id JOIN local_communities c ON c.id=e.community_id WHERE ${clauses.join(' AND ')} ORDER BY e.id DESC LIMIT 51`).bind(...values).all()).results;}
export async function createEvidence(db,session,input){
 const who=volunteerActor(session),p=parse(z.object({communityId:id,personId:id,requestKey:z.uuid(),sourceItemId:id.optional()}).strict(),input);
 await requireTown(db,session,p.communityId);
 const coverage=await townCoverage(db,session,p.communityId);
 if(!coverage.people.some(x=>x.id===p.personId))throw new LocalGovernmentError('Choose someone on this town’s roster or assigned coverage list.');
 const request=await db.prepare('SELECT id,community_id,person_id,source_item_id FROM volunteer_evidence WHERE owner=? AND request_key=?').bind(who,p.requestKey).first();
 if(request){
  if(request.community_id!==p.communityId||request.person_id!==p.personId||(request.source_item_id??null)!==(p.sourceItemId??null))throw new LocalGovernmentError('This request already belongs to another update. Reload the dashboard.',409);
  return getEvidence(db,session,request.id);
 }
 if(p.sourceItemId){
  const existing=await db.prepare('SELECT id FROM volunteer_evidence WHERE owner=? AND community_id=? AND person_id=? AND source_item_id=?').bind(who,p.communityId,p.personId,p.sourceItemId).first();
  if(existing)return getEvidence(db,session,existing.id);
  const source=await getSourceEvidenceItem(db,p.sourceItemId);
  const draft=draftSchema.parse(sourceEvidenceSeed(source,localToday()));
  await db.prepare(`INSERT INTO volunteer_evidence(community_id,person_id,owner,request_key,draft_json,changed_by,source_item_id,source_snapshot_json)
   VALUES(?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING`).bind(p.communityId,p.personId,who,p.requestKey,JSON.stringify(draft),who,p.sourceItemId,JSON.stringify(source)).run();
  // Both the retry key and the source/person uniqueness constraint are checked
  // inside the insert, including two tabs starting a draft simultaneously.
  const saved=await db.prepare('SELECT id,community_id,person_id,source_item_id FROM volunteer_evidence WHERE owner=? AND request_key=?').bind(who,p.requestKey).first();
  if(saved){
   if(saved.community_id!==p.communityId||saved.person_id!==p.personId||saved.source_item_id!==p.sourceItemId)throw new LocalGovernmentError('This request already belongs to another update. Reload the source page.',409);
   return getEvidence(db,session,saved.id);
  }
  const same=await db.prepare('SELECT id FROM volunteer_evidence WHERE owner=? AND community_id=? AND person_id=? AND source_item_id=?').bind(who,p.communityId,p.personId,p.sourceItemId).first();
  if(!same)throw new LocalGovernmentError('Unable to start this draft. Reload the source page.',409);
  return getEvidence(db,session,same.id);
 }
 const draft=draftSchema.parse({capturedOn:localToday()});
 await db.prepare(`INSERT INTO volunteer_evidence(community_id,person_id,owner,request_key,draft_json,changed_by) VALUES(?,?,?,?,?,?) ON CONFLICT(owner,request_key) DO NOTHING`).bind(p.communityId,p.personId,who,p.requestKey,JSON.stringify(draft),who).run();
 const row=await db.prepare('SELECT id,community_id,person_id,source_item_id FROM volunteer_evidence WHERE owner=? AND request_key=?').bind(who,p.requestKey).first();
 if(row.community_id!==p.communityId||row.person_id!==p.personId||row.source_item_id!==null)throw new LocalGovernmentError('This request already belongs to another update. Reload the dashboard.',409);
 return getEvidence(db,session,row.id);
}

async function validDraft(db,row,value,complete=false,{previouslyApprovedWithoutLink=false}={}){const draft=parse(draftSchema,value);const roles=await evidenceRoleOptions(db,row.person_id);const role=roles.find(r=>r.key===draft.roleKey);if(!role)throw new LocalGovernmentError('This role no longer belongs to this person. Select their current record.');
 if(draft.sourceUrl)parse(z.url({protocol:/^https?$/}),draft.sourceUrl);
 for(const field of ['eventDate','capturedOn'])if(draft[field]){parse(z.iso.date(),draft[field]);if(draft[field]>localToday())throw new LocalGovernmentError('Evidence dates cannot be in the future.');}
 if(complete && draft.format==='community' && !draft.summary && !draft.sourceUrl && !draft.photos.length && !draft.attachments.length)throw new LocalGovernmentError('Add a thought, link, or photo before submitting.');
 if(complete && draft.format==='evidence'){for(const k of ['title','eventDate','capturedOn','sourceLocation','summary'])if(!draft[k])throw new LocalGovernmentError('Complete the title, dates, source location, and factual description.');if(!draft.sourceUrl&&!draft.attachments.length)throw new LocalGovernmentError('Add a source link or screenshot/document.');if(!draft.sourceUrl&&!draft.reviewerNote&&!previouslyApprovedWithoutLink)throw new LocalGovernmentError('Explain why the original source link is unavailable.');}
 const fileIds=[...new Set([...draft.attachments,...draft.photos])];
 if(fileIds.length){
  const {results}=await db.prepare(`SELECT id,content_type FROM volunteer_evidence_files WHERE evidence_id=? AND id IN (${fileIds.map(()=>'?').join(',')})`).bind(row.id,...fileIds).all();
  const byId=new Map(results.map(file=>[file.id,file.content_type]));
  if(fileIds.some(fileId=>!byId.has(fileId)))throw new LocalGovernmentError('An attachment does not belong to this update.');
  if(draft.photos.some(fileId=>!['image/png','image/jpeg','image/webp'].includes(byId.get(fileId))))throw new LocalGovernmentError('Photos must be PNG, JPEG, or WebP images.');
 }
 let mentions=[];
 if(draft.taggedPersonIds.length){
  const {results}=await db.prepare(`SELECT id,display_name AS name,slug FROM d1_people WHERE id IN (${draft.taggedPersonIds.map(()=>'?').join(',')})`).bind(...draft.taggedPersonIds).all();
  const byId=new Map(results.map(person=>[person.id,person]));
  if(draft.taggedPersonIds.some(personId=>!byId.has(personId)))throw new LocalGovernmentError('One of the tagged people could not be found.');
  mentions=draft.taggedPersonIds.map(personId=>byId.get(personId));
 }
 if(draft.decisionId&&!await db.prepare(`SELECT d.id FROM local_meeting_decisions d JOIN local_governing_bodies b ON b.id=d.governing_body_id WHERE d.id=? AND b.community_id=?`).bind(draft.decisionId,row.community_id).first())throw new LocalGovernmentError('Choose a published meeting decision in this town.');
 return {...draft,mentions,roleLabel:role.label};
}
function cleanDraft(draft){if(!draft||typeof draft!=='object'||Array.isArray(draft))throw new LocalGovernmentError('Send an update object.');const {roleLabel,mentions,...fields}=draft;return fields;}
async function mutate(db,session,row,version,assignments,values){const who=volunteerActor(session);const updated=await db.prepare(`UPDATE volunteer_evidence SET ${assignments},version=version+1,changed_by=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND version=? RETURNING id`).bind(...values,who,row.id,version).first();if(!updated)throw new LocalGovernmentError('This update changed in another tab. Reload before continuing; your entries are still here.',409);return getEvidence(db,session,row.id);}
// The short form does not show the older evidence metadata. Carry it forward
// server-side so saving a thought or changing tags cannot erase existing detail.
const retainedEvidenceFields=['kind','roleKey','title','eventDate','sourceLocation','capturedOn','quote','issue','policy','stage','context','reviewerNote','decisionId','attachments'];
function draftForSave(previous, next){
 const fields=cleanDraft(next);
 if(fields.format!=='community')return fields;
 const retained=Object.fromEntries(retainedEvidenceFields.filter(key=>Object.hasOwn(previous,key)).map(key=>[key,previous[key]]));
 return {...retained,...fields};
}
export function canEditPendingEvidence(session,row){
 return canReviewLocalChanges(session)&&Boolean(session.email)&&row.owner!==session.email.trim().toLowerCase()&&row.status==='pending'&&!row.duplicate_of;
}
export function canEditPublishedEvidence(session,row){
 return canReviewLocalChanges(session)&&Boolean(session.email)&&row.owner!==session.email.trim().toLowerCase()&&Boolean(row.published)&&!row.duplicate_of;
}
const reviewEditFields=['summary','title','displayName','sourceUrl','photos','freeStateThemes'];
const reviewEditSchema=z.object(Object.fromEntries(reviewEditFields.map(key=>[key,draftSchema.shape[key].unwrap().optional()]))).strict();
const reviewEditInputSchema=z.object({id,version:id,changes:reviewEditSchema}).strict();
export async function editPendingEvidence(db,session,input){
 reviewer(session);
 const p=parse(reviewEditInputSchema,input);
 const row=await getEvidence(db,session,p.id);
 if(row.owner===volunteerActor(session))throw new LocalGovernmentError('Another reviewer must edit your pending update.',403);
 if(!canEditPendingEvidence(session,row))throw new LocalGovernmentError('Only pending updates that are not linked duplicates can be edited here.',409);
 const updated=await validDraft(db,row,{...cleanDraft(row.draft),...p.changes},true);
 return mutate(db,session,row,p.version,'draft_json=?',[JSON.stringify(updated)]);
}
export async function editPublishedEvidence(db,session,input){
 reviewer(session);
 const p=parse(reviewEditInputSchema,input),row=await getEvidence(db,session,p.id);
 if(row.owner===volunteerActor(session))throw new LocalGovernmentError('Another reviewer must edit your published update.',403);
 if(!canEditPublishedEvidence(session,row))throw new LocalGovernmentError('There is no published version to edit.',409);
 if(row.status!=='published'&&p.changes.photos?.some(photo=>!row.published.photos?.includes(photo)))throw new LocalGovernmentError('Photos from an unpublished revision must be reviewed separately.',409);
 const updated=await validDraft(db,row,{...cleanDraft(row.published),...p.changes},true,{previouslyApprovedWithoutLink:!row.published.sourceUrl});
 const {reviewerNote,email,...publicData}=updated;
 const live=JSON.stringify(publicData);
 if(row.status!=='published')return mutate(db,session,row,p.version,'published_json=?',[live]);
 const draft={...publicData,reviewerNote:row.draft.reviewerNote||'',email:row.draft.email||''};
 return mutate(db,session,row,p.version,'published_json=?,draft_json=?',[live,JSON.stringify(draft)]);
}

export async function listPublishedEvidenceForReview(db,session,{before=0,query=''}={}){
 reviewer(session);
 const where=['e.published_json IS NOT NULL','e.duplicate_of IS NULL'],args=[];
 if(before){parse(id,before);where.push('e.id<?');args.push(before);}
 const search=String(query).trim().slice(0,120).toLowerCase();
 if(search){
  where.push(`(instr(lower(p.display_name),?)>0 OR instr(lower(c.name),?)>0
   OR instr(lower(COALESCE(json_extract(e.published_json,'$.summary'),'')),?)>0
   OR instr(lower(COALESCE(json_extract(e.published_json,'$.title'),'')),?)>0)`);
  args.push(search,search,search,search);
 }
 const {results}=await db.prepare(`SELECT e.id,e.owner,e.status,e.version,e.published_at,e.updated_at,p.display_name,c.name AS community_name,
  json_extract(e.published_json,'$.title') AS title,json_extract(e.published_json,'$.roleLabel') AS role_label,
  json_extract(e.published_json,'$.eventDate') AS event_date,json_extract(e.published_json,'$.displayName') AS contributor,
  json_extract(e.published_json,'$.sourceUrl') AS source_url,json_extract(e.published_json,'$.photos[0]') AS photo_id,
  json_array_length(e.published_json,'$.photos') AS photo_count,json_extract(e.published_json,'$.freeStateThemes') AS themes_json,
  substr(json_extract(e.published_json,'$.summary'),1,501) AS excerpt
  FROM volunteer_evidence e JOIN d1_people p ON p.id=e.person_id JOIN local_communities c ON c.id=e.community_id
  WHERE ${where.join(' AND ')} ORDER BY e.id DESC LIMIT 25`).bind(...args).all();
 return {rows:results.slice(0,24),nextCursor:results.length>24?results[23].id:0};
}
export async function saveEvidence(db,session,input){const p=parse(z.object({id,version:id,draft:z.unknown()}).strict(),input),row=await getEvidence(db,session,p.id);await requireTown(db,session,row.community_id);if(row.duplicate_of)throw new LocalGovernmentError('A reviewer must remove the duplicate link before this update can be edited.',409);if(row.owner!==volunteerActor(session)||!['draft','needs_changes','rejected','published'].includes(row.status))throw new LocalGovernmentError('Only the author can edit an update that is not awaiting review.',403);const d=await validDraft(db,row,draftForSave(row.draft,p.draft));return mutate(db,session,row,p.version,"draft_json=?,status='draft'",[JSON.stringify(d)]);}
export async function submitEvidence(db,session,input){const p=parse(z.object({id,version:id}).strict(),input),row=await getEvidence(db,session,p.id);await requireTown(db,session,row.community_id);if(row.duplicate_of)throw new LocalGovernmentError('A reviewer must remove the duplicate link before resubmission.',409);if(row.owner!==volunteerActor(session))throw new LocalGovernmentError('Only the author can submit.',403);if(row.status==='pending'&&row.version===p.version+1)return row;if(!['draft','needs_changes'].includes(row.status))throw new LocalGovernmentError('Save a draft before submitting.',409);const d=await validDraft(db,row,cleanDraft(row.draft),true);return mutate(db,session,row,p.version,"draft_json=?,status='pending',review_note='',review_fields_json='[]'",[JSON.stringify(d)]);}
export async function reviewEvidence(db,session,input){reviewer(session);const keys=Object.keys(correctionFields),p=parse(z.object({id,version:id,decision:z.enum(['published','needs_changes','rejected']),note:z.string().trim().max(2000).default(''),fields:z.array(z.enum(keys)).max(keys.length).default([])}).strict(),input),row=await getEvidence(db,session,p.id);if(row.owner===volunteerActor(session))throw new LocalGovernmentError('Another reviewer must review your update.',403);if(row.status!=='pending'||row.duplicate_of)throw new LocalGovernmentError('This update is not awaiting review.',409);if(p.decision!=='published'&&p.note.length<5)throw new LocalGovernmentError('Explain exactly what needs correction.');if(p.decision==='published'){const d=await validDraft(db,row,cleanDraft(row.draft),true);const {reviewerNote,email,...publicData}=d;return mutate(db,session,row,p.version,"status='published',published_json=?,published_at=CURRENT_TIMESTAMP,review_note=?,review_fields_json='[]'",[JSON.stringify(publicData),p.note]);}return mutate(db,session,row,p.version,'status=?,review_note=?,review_fields_json=?',[p.decision,p.note,JSON.stringify(p.decision==='needs_changes'?[...new Set(p.fields)]:[])]);}
export async function evidenceHelp(db,session,input){const p=parse(z.object({id,version:id,text:z.string().trim().min(5).max(2000),answer:z.boolean().default(false)}).strict(),input),row=await getEvidence(db,session,p.id);if(p.answer){reviewer(session);return mutate(db,session,row,p.version,'help_answer=?',[p.text]);}if(row.owner!==volunteerActor(session))throw new LocalGovernmentError('Only the author can request help.',403);return mutate(db,session,row,p.version,"help_question=?,help_answer=''",[p.text]);}
export async function evidenceHistory(db,session,evidenceId){await getEvidence(db,session,evidenceId);return (await db.prepare('SELECT version,status,draft_json,published_json,review_note,duplicate_of,review_fields_json,help_question,help_answer,person_id,community_id,changed_by,occurred_at FROM volunteer_evidence_history WHERE evidence_id=? ORDER BY version DESC LIMIT 50').bind(evidenceId).all()).results;}
export async function publishedEvidence(db,{
 personId=null,communityId=null,before=0,issue='',newestPublishedFirst=false,editorSession=null,
}={}){
 if(!personId&&!communityId)throw new LocalGovernmentError('Choose a person or town.');
 const where=['e.published_json IS NOT NULL'],args=[];
 for(const [key,value] of [['person_id',personId],['community_id',communityId]])if(value){
  parse(id,value);where.push('e.'+key+'=?');args.push(value);
 }
 if(before){parse(id,before);where.push('e.id<?');args.push(before);}
 if(issue){parse(z.enum(Object.keys(evidenceIssues)),issue);where.push("json_extract(e.published_json,'$.issue')=?");args.push(issue);}
 const includeEditor=canReviewLocalChanges(editorSession)&&Boolean(editorSession.email);
 const {results}=await db.prepare(`SELECT e.id,e.person_id,e.published_json,e.published_at,p.display_name,p.slug,c.name AS community_name
  ${includeEditor?',e.owner,e.status,e.version,e.duplicate_of':''}
  FROM volunteer_evidence e JOIN d1_people p ON p.id=e.person_id JOIN local_communities c ON c.id=e.community_id
  WHERE ${where.join(' AND ')} ORDER BY ${newestPublishedFirst?'e.published_at DESC,e.id DESC':'e.id DESC'} LIMIT 21`).bind(...args).all();
 return results.map(({published_json,owner,status,version,duplicate_of,...row})=>{
  const evidence=JSON.parse(published_json);
  const editor=includeEditor&&canEditPublishedEvidence(editorSession,{owner,duplicate_of,published:evidence})
   ? {version,hasUnpublishedRevision:status!=='published'} : null;
  return {...row,evidence,...(editor?{editor}:{})};
 });
}

// Reviewer-only suggestions are leads for human comparison, never automatic merges.
export async function evidenceReviewContext(db,session,evidenceId){
 reviewer(session);
 const row=await getEvidence(db,session,evidenceId);
 const related=(await db.prepare(`SELECT e.id,e.status,e.version,e.owner,e.duplicate_of,e.draft_json,e.published_json
  FROM volunteer_evidence e WHERE e.person_id=? AND e.community_id=? AND e.id<>?
  AND e.duplicate_of IS NULL AND (e.status IN ('pending','needs_changes','published') OR e.published_json IS NOT NULL)
  ORDER BY (COALESCE(json_extract(e.draft_json,'$.sourceUrl'),'')<>'' AND json_extract(e.draft_json,'$.sourceUrl')=?) DESC,
   (json_extract(e.draft_json,'$.eventDate')=?) DESC,e.id DESC LIMIT 30`)
  .bind(row.person_id,row.community_id,row.id,row.draft.sourceUrl,row.draft.eventDate).all()).results.map(e=>({
   ...e,draft:JSON.parse(e.draft_json),published:e.published_json?JSON.parse(e.published_json):null,
  }));
 const linked=(await db.prepare(`SELECT id,status,duplicate_of,review_note,json_extract(draft_json,'$.title') AS title
  FROM volunteer_evidence WHERE duplicate_of=? OR id=? ORDER BY id DESC`)
  .bind(row.id,row.duplicate_of||0).all()).results;
 return {related,linked};
}

export async function linkEvidenceDuplicate(db,session,input){
 reviewer(session);
 const p=parse(z.object({id,version:id,targetId:id,targetVersion:id,note:z.string().trim().min(5).max(2000)}).strict(),input);
 const row=await getEvidence(db,session,p.id),who=volunteerActor(session);
 if(row.owner===who)throw new LocalGovernmentError('Another reviewer must review your update.',403);
 if(row.id===p.targetId)throw new LocalGovernmentError('Choose a different submission.');
 if(row.published||row.status!=='pending'||row.duplicate_of)throw new LocalGovernmentError('Only an unpublished submission awaiting review can be marked as a duplicate.',409);
 // Check both versions and the relationship in the write so concurrent decisions
 // cannot create chains/cycles or silently link to an edited comparison target.
 const changed=await db.prepare(`UPDATE volunteer_evidence SET duplicate_of=?,status='rejected',review_note=?,review_fields_json='[]',
  version=version+1,changed_by=?,updated_at=CURRENT_TIMESTAMP
  WHERE id=? AND version=? AND status='pending' AND published_json IS NULL AND duplicate_of IS NULL
  AND NOT EXISTS(SELECT 1 FROM volunteer_evidence child WHERE child.duplicate_of=volunteer_evidence.id)
  AND EXISTS(SELECT 1 FROM volunteer_evidence target WHERE target.id=? AND target.version=?
   AND target.person_id=volunteer_evidence.person_id AND target.community_id=volunteer_evidence.community_id
   AND target.duplicate_of IS NULL AND (target.status IN ('pending','needs_changes','published') OR target.published_json IS NOT NULL))
  RETURNING id`).bind(p.targetId,p.note,who,row.id,p.version,p.targetId,p.targetVersion).first();
 if(!changed)throw new LocalGovernmentError('The submissions changed or cannot be linked. Choose a reviewed/submitted update for the same person and town, without another duplicate link, and reload before continuing.',409);
 return getEvidence(db,session,row.id);
}

export async function unlinkEvidenceDuplicate(db,session,input){
 reviewer(session);
 const p=parse(z.object({id,version:id,note:z.string().trim().min(5).max(2000)}).strict(),input),row=await getEvidence(db,session,p.id);
 if(row.owner===volunteerActor(session))throw new LocalGovernmentError('Another reviewer must review your update.',403);
 if(!row.duplicate_of)throw new LocalGovernmentError('This submission has no duplicate link.',409);
 return mutate(db,session,row,p.version,"duplicate_of=NULL,status='needs_changes',review_note=?,review_fields_json='[]'",[p.note]);
}
