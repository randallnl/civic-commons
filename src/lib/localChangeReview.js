import { z } from 'zod';
import { LocalGovernmentError, parseLocalGovernmentRecord } from './localGovernmentValidation.js';
import { localToday } from './localDirectory.js';
import { parseLocalPersonProfile } from './localPeople.js';

export const canSubmitLocalChanges = session => ['volunteer','profile_reviewer','super_admin'].includes(session?.role);
export const canReviewLocalChanges = session => session?.role === 'super_admin';
export const changeLabels = { profile:'Profile information', 'office-role':'Officeholder role', 'candidate-role':'Candidacy' };
export const changeStatusLabels = {pending:'Awaiting review',approved:'Published',needs_changes:'Changes requested',rejected:'Not accepted',withdrawn:'Withdrawn'};
export const changeFields = {
 profile: {displayName:'display_name',firstName:'firstname',lastName:'lastname',bio:'profile_bio',bioSourceUrl:'profile_bio_source_url',email:'email',phone:'phone',websiteUrl:'website_url',photoUrl:'photo_url',sourceUrl:'profile_source_url',verifiedOn:'profile_verified_on'},
 'office-role': {personId:'person_id',officeId:'office_id',seatLabel:'seat_label',status:'status',entryMethod:'entry_method',termKind:'term_kind',termStart:'term_start',termEnd:'term_end',termEndMonth:'term_end_month',serviceStart:'service_start',serviceEnd:'service_end',sourceUrl:'source_url',sourceNote:'source_note',verifiedOn:'verified_on'},
 'candidate-role': {personId:'person_id',contestId:'contest_id',status:'status',votesReceived:'votes_received',sourceUrl:'source_url',sourceNote:'source_note',verifiedOn:'verified_on'},
};
const tables = {profile:'d1_people','office-role':'d1_person_local_office_roles','candidate-role':'d1_person_local_candidate_roles'};
const id=z.number().int().positive();
const submitSchema=z.object({kind:z.enum(['profile','office-role','candidate-role']),personId:id,recordId:id.nullable().default(null),baselineToken:z.string().max(64).default(''),proposed:z.record(z.string(),z.unknown()),note:z.string().trim().min(5,'Explain the change in a few words.').max(2000),parentId:id.nullable().default(null),requestKey:z.uuid(),taskId:id.optional(),taskVersion:id.optional()}).strict();
const reviewSchema=z.object({id,action:z.enum(['approved','needs_changes','rejected','withdrawn']),note:z.string().trim().max(2000).default('')}).strict();
function parse(schema,input) {const p=schema.safeParse(input);if(!p.success)throw new LocalGovernmentError(p.error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join('; '));return p.data;}
function actor(session) {if(!canSubmitLocalChanges(session)||!session.email)throw new LocalGovernmentError('Your account cannot submit local updates.',403);return session.email.trim().toLowerCase();}
function assertKind(kind) {if(!Object.hasOwn(tables,kind))throw new LocalGovernmentError('Choose a profile, office, or candidacy.');}
export async function baselineToken(snapshot) {const bytes=new TextEncoder().encode(JSON.stringify(snapshot));return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');}
export async function getLocalChangeTarget(db,{kind,personId,recordId=null}) {
 assertKind(kind);parse(id,personId);
 const person=await db.prepare('SELECT id,display_name,slug FROM d1_people WHERE id=?').bind(personId).first();
 if(!person)throw new LocalGovernmentError('This person no longer exists. Search again.',404);
 if(kind==='profile')recordId=personId;
 let snapshot={};
 if(recordId){parse(id,recordId);const row=await db.prepare(`SELECT * FROM ${tables[kind]} WHERE id=?${kind==='profile'?'':' AND person_id=?'}`).bind(...(kind==='profile'?[recordId]:[recordId,personId])).first();
  if(!row)throw new LocalGovernmentError('That role no longer belongs to this person. Reload their roles.',404);
  snapshot=Object.fromEntries(Object.entries(changeFields[kind]).map(([key,col])=>[key,row[col]??null]));
 }
 return {person,kind,recordId,snapshot,baselineToken:await baselineToken(snapshot)};
}
export function validateProposal(kind,personId,proposed) {
 if(kind==='profile'){
  const p=parseLocalPersonProfile(proposed);
  return Object.fromEntries(Object.keys(changeFields.profile).map(k=>[k,p[k]]));
 }
 if(proposed.personId!==personId)throw new LocalGovernmentError('The role must belong to the selected person.');
 if(Object.hasOwn(proposed,'id'))throw new LocalGovernmentError('Choose the role separately from its proposed fields.');
 const p=parseLocalGovernmentRecord(kind,proposed);
 if(!p.verifiedOn||p.verifiedOn>localToday())throw new LocalGovernmentError('Enter the date you checked the source, no later than today.');
 return Object.fromEntries(Object.keys(changeFields[kind]).map(k=>[k,p[k]]));
}
export async function submitLocalChange(db,session,input) {
 const email=actor(session),p=parse(submitSchema,input);
 const prior=await db.prepare('SELECT id FROM local_change_submissions WHERE submitted_by=? AND request_key=?').bind(email,p.requestKey).first();
 if(prior)return getLocalChange(db,session,prior.id);
 if(p.kind==='profile')p.recordId=p.personId;
 const target=await getLocalChangeTarget(db,p);
 if(p.baselineToken!==target.baselineToken)throw new LocalGovernmentError('The published information changed while you were editing. Reload it and check your proposal before submitting.',409);
 const proposed=validateProposal(p.kind,p.personId,p.proposed);
 if(!p.taskId&&Object.entries(proposed).every(([k,v])=>(v??'')===(target.snapshot[k]??'')))throw new LocalGovernmentError('No changes yet. Update a field or its verification date before submitting.');
 // Check role references before accepting a proposal, without creating any public records.
 if(p.kind!=='profile'){
  const table=p.kind==='office-role'?'local_offices':'local_election_contests';const ref=p.kind==='office-role'?proposed.officeId:proposed.contestId;
  if(!await db.prepare(`SELECT id FROM ${table} WHERE id=?`).bind(ref).first())throw new LocalGovernmentError('Choose an existing office or election contest.');
 }
 if(p.parentId){const parent=await getLocalChange(db,session,p.parentId);if(parent.submitted_by!==email||parent.status!=='needs_changes'||parent.person_id!==p.personId||parent.kind!==p.kind||parent.record_id!==p.recordId)throw new LocalGovernmentError('Only your returned submission can be revised.',409);}
 try{
  const row=await db.prepare(`INSERT INTO local_change_submissions(person_id,kind,record_id,base_json,proposed_json,submitted_by,submitter_note,parent_id,request_key${p.taskId?',task_id,task_version':''})
    VALUES(?,?,?,?,?,?,?,?,?${p.taskId?',?,?':''}) RETURNING id`).bind(p.personId,p.kind,p.recordId,JSON.stringify(target.snapshot),JSON.stringify(proposed),email,p.note,p.parentId,p.requestKey,...(p.taskId?[p.taskId,p.taskVersion??0]:[])).first();
  return getLocalChange(db,session,row.id);
 }catch(e){if(/UNIQUE constraint|task claim|task is already/.test(e.message))throw new LocalGovernmentError('This task or draft changed, is already claimed, or was submitted. Open My work to continue.',409);throw e;}
}
export async function getLocalChange(db,session,submissionId) {
 const email=actor(session);parse(id,submissionId);
 const row=await db.prepare(`SELECT s.*,p.display_name,p.slug,r.reviewed_by,r.review_note,r.reviewed_at,
  (SELECT id FROM local_change_submissions child WHERE child.parent_id=s.id) AS revision_id
  FROM local_change_submissions s JOIN d1_people p ON p.id=s.person_id LEFT JOIN local_change_reviews r ON r.submission_id=s.id
  WHERE s.id=? AND (?=1 OR s.submitted_by=?)`).bind(submissionId,canReviewLocalChanges(session)?1:0,email).first();
 if(!row)throw new LocalGovernmentError('Submission not found.',404);
 return {...row,base:JSON.parse(row.base_json),proposed:JSON.parse(row.proposed_json)};
}
export async function listLocalChanges(db,session,{queue=false,status='',before=0}={}) {
 const email=actor(session);if(queue&&!canReviewLocalChanges(session))throw new LocalGovernmentError('Only administrators can review the queue.',403);
 const where=[queue?'1=1':'s.submitted_by=?'];const values=queue?[]:[email];
 if(status){if(!Object.hasOwn(changeStatusLabels,status))throw new LocalGovernmentError('Choose a valid submission status.');where.push('s.status=?');values.push(status);}
 if(before){parse(id,before);where.push('s.id<?');values.push(before);}
 const result=await db.prepare(`SELECT s.id,s.person_id,s.kind,s.status,s.created_at,s.submitted_by,p.display_name,p.slug,r.review_note,substr(s.submitter_note,1,501) AS excerpt,
  (SELECT id FROM local_change_submissions child WHERE child.parent_id=s.id) AS revision_id
  FROM local_change_submissions s JOIN d1_people p ON p.id=s.person_id LEFT JOIN local_change_reviews r ON r.submission_id=s.id
  WHERE ${where.join(' AND ')} ORDER BY s.id DESC LIMIT 51`).bind(...values).all();
 return {rows:result.results.slice(0,50),nextCursor:result.results.length>50?result.results[49].id:0};
}
export async function reviewLocalChange(db,session,input) {
 const email=actor(session),p=parse(reviewSchema,input),s=await getLocalChange(db,session,p.id);
 if(p.action==='withdrawn'){if(s.submitted_by!==email)throw new LocalGovernmentError('You can only withdraw your own submission.',403);}
 else {if(!canReviewLocalChanges(session))throw new LocalGovernmentError('Only administrators can publish or review updates.',403);if(s.submitted_by===email)throw new LocalGovernmentError('Another administrator must review your own submission.',403);}
 if(s.status!=='pending')throw new LocalGovernmentError('This submission has already been reviewed.',409);
 if(['needs_changes','rejected'].includes(p.action)&&p.note.length<5)throw new LocalGovernmentError('Add a short explanation so the volunteer knows what to do next.');
 const publish=p.action==='approved';
 let proposed=s.proposed,baselineSql='1=1',baselineValues=[];
 if(publish){
  if(s.kind!=='profile'&&s.proposed.personId!==s.person_id)throw new LocalGovernmentError('This person was merged into another profile. Request a revised submission.',409);
  if(s.record_id){
   let target;
   try {target=await getLocalChangeTarget(db,{kind:s.kind,personId:s.person_id,recordId:s.record_id});}
   catch {throw new LocalGovernmentError('The published record moved or no longer exists. Request a revised submission.',409);}
   if(target.baselineToken!==await baselineToken(s.base))throw new LocalGovernmentError('The published record changed. Request a revised submission before approving.',409);
  }
  proposed=validateProposal(s.kind,s.person_id,s.proposed);
  if(s.record_id){baselineSql=`EXISTS(SELECT 1 FROM ${tables[s.kind]} WHERE id=? AND ${Object.values(changeFields[s.kind]).map(c=>`${c} IS ?`).join(' AND ')})`;
   baselineValues=[s.record_id,...Object.keys(changeFields[s.kind]).map(k=>s.base[k])];}
 }
 const statements=[db.prepare(`INSERT INTO local_change_reviews(submission_id,action,reviewed_by,review_note,guard)
  SELECT ?,?,?,?,CASE WHEN EXISTS(SELECT 1 FROM local_change_submissions WHERE id=? AND status='pending') AND ${baselineSql} THEN 1 ELSE 0 END`)
  .bind(s.id,p.action,email,p.note,s.id,...baselineValues)];
 if(publish){const cols=Object.values(changeFields[s.kind]),values=Object.keys(changeFields[s.kind]).map(k=>proposed[k]);
  statements.push(s.record_id?db.prepare(`UPDATE ${tables[s.kind]} SET ${cols.map(c=>`${c}=?`).join(',')},updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(...values,s.record_id):db.prepare(`INSERT INTO ${tables[s.kind]}(${cols.join(',')}) VALUES(${cols.map(()=>'?').join(',')})`).bind(...values));
 }
 statements.push(db.prepare(`UPDATE local_change_submissions SET status=?,published_record_id=${publish?(s.record_id?'?':'last_insert_rowid()'):'NULL'} WHERE id=? RETURNING id`).bind(...(publish&&s.record_id?[p.action,s.record_id,s.id]:[p.action,s.id])));
 try {await db.batch(statements);}catch(e){
  if(/CHECK constraint|UNIQUE constraint|FOREIGN KEY constraint/.test(e.message))throw new LocalGovernmentError('This update could not be published: the record changed, the role already exists, or another reviewer handled it. Reload the review and request a revised submission if needed.',409);
  throw e;
 }
 return getLocalChange(db,session,s.id);
}
