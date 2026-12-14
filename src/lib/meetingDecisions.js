import {z} from 'zod';
import {LocalGovernmentError} from './localGovernmentValidation.js';
import {localToday,camelRow} from './localDirectory.js';
import {baselineToken,canSubmitLocalChanges,canReviewLocalChanges,changeStatusLabels} from './localChangeReview.js';

export const decisionOutcomes={passed:'Passed',failed:'Failed',tabled:'Tabled / postponed',withdrawn:'Motion withdrawn',no_action:'No action taken',unknown:'Outcome not recorded'};
export const voteMethods={roll_call:'Roll-call vote',voice:'Voice vote',consensus:'Consensus',not_recorded:'Method not recorded'};
export const namedVotes={yes:'Yes',no:'No',abstain:'Abstained',absent:'Absent',recused:'Recused',not_recorded:'Not recorded'};
export const decisionSourceKinds={approved_minutes:'Approved minutes',draft_minutes:'Draft minutes',recording:'Meeting recording',official_record:'Other official record'};
export const decisionFields={governingBodyId:'governing_body_id',meetingDate:'meeting_date',meetingLabel:'meeting_label',agendaItem:'agenda_item',title:'title',decisionText:'decision_text',outcome:'outcome',voteMethod:'vote_method',yesVotes:'yes_votes',noVotes:'no_votes',abstainVotes:'abstain_votes',sourceKind:'source_kind',sourceUrl:'source_url',sourceLocation:'source_location',verifiedOn:'verified_on'};
const id=z.number().int().positive();
const tally=z.number().int().min(0).max(1000).nullable().default(null);
const proposalSchema=z.object({governingBodyId:id,meetingDate:z.iso.date(),meetingLabel:z.string().trim().min(1).max(160),agendaItem:z.string().trim().min(1).max(160),title:z.string().trim().min(3).max(200),decisionText:z.string().trim().min(10).max(5000),outcome:z.enum(Object.keys(decisionOutcomes)),voteMethod:z.enum(Object.keys(voteMethods)),yesVotes:tally,noVotes:tally,abstainVotes:tally,sourceKind:z.enum(Object.keys(decisionSourceKinds)),sourceUrl:z.url({protocol:/^https?$/}).max(2048),sourceLocation:z.string().trim().min(2).max(500),verifiedOn:z.iso.date(),votes:z.array(z.object({personId:id,vote:z.enum(Object.keys(namedVotes)),sourceNote:z.string().trim().max(500).default('')}).strict()).max(30).default([])}).strict();
const submitSchema=z.object({decisionId:id.nullable().default(null),baselineToken:z.string().max(64),proposed:proposalSchema,note:z.string().trim().min(5).max(2000),parentId:id.nullable().default(null),requestKey:z.uuid()}).strict();
const reviewSchema=z.object({id,decision:z.enum(['approved','needs_changes','rejected','withdrawn']),note:z.string().trim().max(2000).default('')}).strict();
function parse(schema,input){const result=schema.safeParse(input);if(!result.success)throw new LocalGovernmentError(result.error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join('; '));return result.data;}
function actor(session){if(!canSubmitLocalChanges(session)||!session.email)throw new LocalGovernmentError('Your account cannot submit meeting decisions.',403);return session.email.trim().toLowerCase();}
export function meetingKey(value){return value.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();}

export async function getDecisionBodies(db,community='londonderry-nh'){const r=await db.prepare(`SELECT b.id,b.name,b.slug FROM local_governing_bodies b JOIN local_communities c ON c.id=b.community_id WHERE c.slug=? ORDER BY b.id`).bind(community).all();return r.results;}
export async function getDecisionPeople(db,bodyId){parse(id,bodyId);const r=await db.prepare(`SELECT DISTINCT p.id,p.display_name,p.slug FROM d1_people p JOIN d1_person_local_office_roles r ON r.person_id=p.id JOIN local_offices o ON o.id=r.office_id WHERE o.governing_body_id=? ORDER BY p.display_name COLLATE NOCASE`).bind(bodyId).all();return r.results;}
export async function validateDecision(db,input){
 const p=parse(proposalSchema,input),today=localToday();
 if(p.meetingDate>today)throw new LocalGovernmentError('Record a meeting that has already taken place.');
 if(p.verifiedOn>today||p.verifiedOn<p.meetingDate)throw new LocalGovernmentError('The source-check date must be on or after the meeting and no later than today.');
 if(!(await getDecisionBodies(db)).some(b=>b.id===p.governingBodyId))throw new LocalGovernmentError('Choose a Londonderry governing body.');
 const seen=new Set();for(const v of p.votes){if(seen.has(v.personId))throw new LocalGovernmentError('Record each person only once.');seen.add(v.personId);
  const member=await db.prepare(`SELECT r.id FROM d1_person_local_office_roles r JOIN local_offices o ON o.id=r.office_id
   WHERE r.person_id=? AND o.governing_body_id=? AND (r.service_start IS NULL OR r.service_start<=?) AND (r.service_end IS NULL OR r.service_end>=?) LIMIT 1`).bind(v.personId,p.governingBodyId,p.meetingDate,p.meetingDate).first();
  if(!member)throw new LocalGovernmentError('A named voter needs an office role for this governing body that does not contradict the meeting date. Correct their role first, or leave their vote unrecorded.');
 }
 for(const [vote,key] of [['yes','yesVotes'],['no','noVotes'],['abstain','abstainVotes']])if(p[key]!==null&&p.votes.filter(v=>v.vote===vote).length>p[key])throw new LocalGovernmentError('Named votes cannot exceed the recorded vote totals.');
 return {...p,votes:[...p.votes].sort((a,b)=>a.personId-b.personId)};
}
export async function getPublishedDecision(db,decisionId,community='londonderry-nh'){
 parse(id,decisionId);
 const row=await db.prepare(`SELECT d.*,b.name AS body_name,c.slug AS community_slug FROM local_meeting_decisions d JOIN local_governing_bodies b ON b.id=d.governing_body_id JOIN local_communities c ON c.id=b.community_id WHERE d.id=? AND c.slug=?`).bind(decisionId,community).first();
 if(!row)return null;
 const r=await db.prepare(`SELECT v.person_id,v.vote,v.source_note,p.display_name,p.slug FROM local_decision_votes v JOIN d1_people p ON p.id=v.person_id WHERE v.decision_id=? ORDER BY v.person_id`).bind(decisionId).all();
 return {...camelRow(row),votes:r.results.map(camelRow)};
}
export async function getDecisionTarget(db,decisionId=null){
 let snapshot={};if(decisionId){const d=await getPublishedDecision(db,decisionId);if(!d)throw new LocalGovernmentError('Published decision not found.',404);
  snapshot={...Object.fromEntries(Object.keys(decisionFields).map(k=>[k,d[k]])),votes:d.votes.map(v=>({personId:v.personId,vote:v.vote,sourceNote:v.sourceNote})),version:d.version};}
 return {snapshot,baselineToken:await baselineToken(snapshot)};
}
export async function listPublishedDecisions(db,{community='londonderry-nh',bodyId=0,date='',q='',before=0,personId=0,limit=30}={}){
 const where=['c.slug=?'],args=[community];if(bodyId){parse(id,bodyId);where.push('d.governing_body_id=?');args.push(bodyId);}if(date){parse(z.iso.date(),date);where.push('d.meeting_date=?');args.push(date);}if(q){where.push('(d.title LIKE ? OR d.decision_text LIKE ? OR d.agenda_item LIKE ?)');const term='%'+q.slice(0,120)+'%';args.push(term,term,term);}if(before){parse(id,before);where.push('d.id<?');args.push(before);}if(personId){parse(id,personId);where.push('v.person_id=?');args.push(personId);}if(!Number.isInteger(limit)||limit<1||limit>100)throw new LocalGovernmentError('Use a limit from 1 to 100.');
 const r=await db.prepare(`SELECT d.*,b.name AS body_name${personId?',v.vote AS person_vote':''} FROM local_meeting_decisions d JOIN local_governing_bodies b ON b.id=d.governing_body_id JOIN local_communities c ON c.id=b.community_id ${personId?'JOIN local_decision_votes v ON v.decision_id=d.id':''} WHERE ${where.join(' AND ')} ORDER BY d.id DESC LIMIT ?`).bind(...args,limit+1).all();
 return {rows:r.results.slice(0,limit).map(camelRow),nextCursor:r.results.length>limit?r.results[limit-1].id:0};
}
export async function getDecisionSubmission(db,session,submissionId){const email=actor(session);parse(id,submissionId);const s=await db.prepare(`SELECT s.*,r.reviewed_by,r.review_note,r.reviewed_at,(SELECT id FROM local_decision_submissions child WHERE child.parent_id=s.id) AS revision_id FROM local_decision_submissions s LEFT JOIN local_decision_reviews r ON r.submission_id=s.id WHERE s.id=? AND (?=1 OR s.submitted_by=?)`).bind(submissionId,canReviewLocalChanges(session)?1:0,email).first();if(!s)throw new LocalGovernmentError('Submission not found.',404);return {...s,base:JSON.parse(s.base_json),proposed:JSON.parse(s.proposed_json)};}
export async function listDecisionSubmissions(db,session,{queue=false,status='',before=0}={}){const email=actor(session);if(queue&&!canReviewLocalChanges(session))throw new LocalGovernmentError('Only administrators can review the queue.',403);const where=[queue?'1=1':'s.submitted_by=?'],args=queue?[]:[email];if(status){if(!Object.hasOwn(changeStatusLabels,status))throw new LocalGovernmentError('Choose a valid status.');where.push('s.status=?');args.push(status);}if(before){parse(id,before);where.push('s.id<?');args.push(before);}const r=await db.prepare(`SELECT s.id,s.status,s.created_at,s.submitted_by,s.published_decision_id,json_extract(s.proposed_json,'$.title') AS title,json_extract(s.proposed_json,'$.meetingDate') AS meeting_date,substr(json_extract(s.proposed_json,'$.decisionText'),1,501) AS excerpt,json_extract(s.proposed_json,'$.sourceUrl') AS source_url,b.name AS body_name FROM local_decision_submissions s LEFT JOIN local_governing_bodies b ON b.id=json_extract(s.proposed_json,'$.governingBodyId') WHERE ${where.join(' AND ')} ORDER BY s.id DESC LIMIT 51`).bind(...args).all();return {rows:r.results.slice(0,50),nextCursor:r.results.length>50?r.results[49].id:0};}
export async function submitDecision(db,session,input){const email=actor(session),p=parse(submitSchema,input);const existing=await db.prepare('SELECT id FROM local_decision_submissions WHERE submitted_by=? AND request_key=?').bind(email,p.requestKey).first();if(existing)return getDecisionSubmission(db,session,existing.id);
 const target=await getDecisionTarget(db,p.decisionId);if(target.baselineToken!==p.baselineToken)throw new LocalGovernmentError('The published decision changed. Reload it before submitting your correction.',409);
 const proposed=await validateDecision(db,p.proposed);
 if(p.decisionId&&JSON.stringify(proposed)===JSON.stringify(Object.fromEntries(Object.entries(target.snapshot).filter(([k])=>k!=='version'))))throw new LocalGovernmentError('Change a field before submitting a correction.');
 if(p.parentId){const parent=await getDecisionSubmission(db,session,p.parentId);if(parent.submitted_by!==email||parent.status!=='needs_changes'||parent.decision_id!==p.decisionId)throw new LocalGovernmentError('Only your returned submission can be revised.',409);}
 try{const s=await db.prepare(`INSERT INTO local_decision_submissions(decision_id,base_json,proposed_json,submitted_by,submitter_note,parent_id,request_key) VALUES(?,?,?,?,?,?,?) RETURNING id`).bind(p.decisionId,JSON.stringify(target.snapshot),JSON.stringify(proposed),email,p.note,p.parentId,p.requestKey).first();return getDecisionSubmission(db,session,s.id);}catch(e){if(/UNIQUE constraint/.test(e.message))throw new LocalGovernmentError('This submission or revision already exists. Check My submissions.',409);throw e;}
}
export async function reviewDecision(db,session,input){const email=actor(session),p=parse(reviewSchema,input),s=await getDecisionSubmission(db,session,p.id);
 if(p.decision==='withdrawn'){if(s.submitted_by!==email)throw new LocalGovernmentError('Only the author can withdraw this submission.',403);}else{if(!canReviewLocalChanges(session))throw new LocalGovernmentError('Only administrators can review decisions.',403);if(s.submitted_by===email)throw new LocalGovernmentError('Another administrator must review your submission.',403);}
 if(s.status!=='pending')throw new LocalGovernmentError('This submission has already been reviewed.',409);
 if(['rejected','needs_changes'].includes(p.decision)&&p.note.length<5)throw new LocalGovernmentError('Add a short explanation for the volunteer.');
 const publish=p.decision==='approved';let proposed=s.proposed;
 if(publish){proposed=await validateDecision(db,s.proposed);if(s.decision_id){const target=await getDecisionTarget(db,s.decision_id);if(target.baselineToken!==await baselineToken(s.base))throw new LocalGovernmentError('The published decision changed. Request a revised submission.',409);}}
 const guard=publish&&s.decision_id?'AND EXISTS(SELECT 1 FROM local_meeting_decisions WHERE id=? AND version=?)':'';
 const statements=[db.prepare(`INSERT INTO local_decision_reviews(submission_id,action,reviewed_by,review_note,guard) SELECT ?,?,?,?,CASE WHEN EXISTS(SELECT 1 FROM local_decision_submissions WHERE id=? AND status='pending') ${guard} THEN 1 ELSE 0 END`).bind(s.id,p.decision,email,p.note,s.id,...(publish&&s.decision_id?[s.decision_id,s.base.version]:[]))];
 if(publish){const cols=[...Object.values(decisionFields),'meeting_key','item_key'],vals=[...Object.keys(decisionFields).map(k=>proposed[k]),meetingKey(proposed.meetingLabel),meetingKey(proposed.agendaItem)];
  statements.push(s.decision_id?db.prepare(`UPDATE local_meeting_decisions SET ${cols.map(c=>c+'=?').join(',')},version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(...vals,s.decision_id):db.prepare(`INSERT INTO local_meeting_decisions(${cols.join(',')}) VALUES(${cols.map(()=>'?').join(',')})`).bind(...vals));
  // Capture new ID before inserting vote rows changes last_insert_rowid().
  statements.push(db.prepare(`UPDATE local_decision_submissions SET published_decision_id=${s.decision_id?'?':'last_insert_rowid()'} WHERE id=?`).bind(...(s.decision_id?[s.decision_id,s.id]:[s.id])));
  statements.push(db.prepare('DELETE FROM local_decision_votes WHERE decision_id=(SELECT published_decision_id FROM local_decision_submissions WHERE id=?)').bind(s.id));
  for(const v of proposed.votes)statements.push(db.prepare('INSERT INTO local_decision_votes(decision_id,person_id,vote,source_note) SELECT published_decision_id,?,?,? FROM local_decision_submissions WHERE id=?').bind(v.personId,v.vote,v.sourceNote,s.id));
 }
 statements.push(db.prepare('UPDATE local_decision_submissions SET status=? WHERE id=?').bind(p.decision,s.id));
 try{await db.batch(statements);}catch(e){if(/CHECK constraint|UNIQUE constraint|FOREIGN KEY constraint/.test(e.message))throw new LocalGovernmentError('Publication stopped: this decision already exists, the record changed, or another reviewer handled it. Reload and request a revision if needed.',409);throw e;}
 return getDecisionSubmission(db,session,s.id);
}
