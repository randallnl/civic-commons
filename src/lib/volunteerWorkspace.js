import {z} from 'zod';
import {LocalGovernmentError} from './localGovernmentValidation.js';
import {getLocalDirectory,localToday} from './localDirectory.js';
import {getLocalChangeTarget,getLocalChange,submitLocalChange,baselineToken,changeFields,canSubmitLocalChanges,canReviewLocalChanges,validateProposal} from './localChangeReview.js';
export const taskLabels={profile:'Update profile information','office-role':'Verify an office or term','candidate-role':'Update a candidacy'};
export const taskStates={in_progress:'In progress',submitted:'Submitted for review',published:'Published',closed:'Not accepted',released:'Returned to available tasks'};
const id=z.number().int().positive();
const identity=z.object({personId:id,kind:z.enum(['profile','office-role','candidate-role']),recordId:id.nullable().default(null)}).strict();
function parse(schema,value){const r=schema.safeParse(value);if(!r.success)throw new LocalGovernmentError(r.error.issues.map(x=>x.path.join('.')+': '+x.message).join('; '));return r.data;}
function actor(session){if(!canSubmitLocalChanges(session)||!session.email)throw new LocalGovernmentError('An approved volunteer account is required.',403);return session.email.toLowerCase().trim();}
export async function taskCatalog(db){
 const d=await getLocalDirectory(db);if(!d)return [];
 const people=new Map([...d.officeRoles,...d.candidateRoles].map(r=>[r.personId,r]));
 return [...people.values()].map(r=>({personId:r.personId,kind:'profile',recordId:r.personId,name:r.name,slug:r.slug,detail:'Biography and public contact details',verifiedOn:r.profileVerifiedOn})).concat(d.officeRoles.map(r=>({personId:r.personId,kind:'office-role',recordId:r.id,name:r.name,slug:r.slug,detail:r.governingBodyName+' · '+r.officeTitle,verifiedOn:r.verifiedOn})),d.candidateRoles.map(r=>({personId:r.personId,kind:'candidate-role',recordId:r.id,name:r.name,slug:r.slug,detail:r.contestName+' · '+r.electionDate,verifiedOn:r.verifiedOn})));
}
const same=(a,b)=>a.personId===b.person_id&&a.kind===b.kind&&a.recordId===b.record_id;
export async function listMyWorkspaceTasks(db,session){
 const email=actor(session);
 const mine=(await db.prepare(`SELECT t.*,p.display_name,p.slug,s.status AS review_status,r.review_note,
 (SELECT count(*) FROM local_task_help h WHERE h.task_id=t.id AND h.answered_at IS NULL) AS help_open
 FROM local_volunteer_tasks t JOIN d1_people p ON p.id=t.person_id LEFT JOIN local_change_submissions s ON s.id=t.submission_id
 LEFT JOIN local_change_reviews r ON r.submission_id=s.id WHERE t.owner=? ORDER BY t.id DESC LIMIT 200`).bind(email).all()).results;
 return mine.map(({draft_json,base_json,...t})=>t);
}
export async function workspaceOverview(db,session){
 actor(session);
 const [catalog,active,mine]=await Promise.all([taskCatalog(db),db.prepare("SELECT person_id,kind,record_id FROM local_volunteer_tasks WHERE status IN ('in_progress','submitted') OR (status='published' AND updated_at>=datetime('now','-30 days')) UNION SELECT person_id,kind,record_id FROM local_change_submissions WHERE status='pending'").all(),listMyWorkspaceTasks(db,session)]);
 // Never expose other volunteers' drafts in the task list.
 return {available:catalog.filter(a=>!active.results.some(b=>same(a,b))),mine};
}
export async function getTask(db,session,taskId){const email=actor(session);parse(id,taskId);const t=await db.prepare(`SELECT t.*,p.display_name,p.slug,s.status AS review_status,r.review_note
 FROM local_volunteer_tasks t JOIN d1_people p ON p.id=t.person_id LEFT JOIN local_change_submissions s ON s.id=t.submission_id LEFT JOIN local_change_reviews r ON r.submission_id=s.id
 WHERE t.id=? AND (t.owner=? OR ?=1)`).bind(taskId,email,canReviewLocalChanges(session)?1:0).first();if(!t)throw new LocalGovernmentError('Task not found.',404);
 const help=(await db.prepare('SELECT * FROM local_task_help WHERE task_id=? ORDER BY id').bind(taskId).all()).results;
 return {...t,base:JSON.parse(t.base_json),draft:JSON.parse(t.draft_json),help};}
export async function claimTask(db,session,input){const email=actor(session),p=parse(identity,input);if(p.kind==='profile')p.recordId=p.personId;
 const catalog=await taskCatalog(db);if(!catalog.some(c=>c.personId===p.personId&&c.kind===p.kind&&c.recordId===p.recordId))throw new LocalGovernmentError('Choose an existing Londonderry profile or role.',404);
 const own=await db.prepare("SELECT id,owner FROM local_volunteer_tasks WHERE person_id=? AND kind=? AND record_id IS ? AND status IN ('in_progress','submitted')").bind(p.personId,p.kind,p.recordId).first();if(own){if(own.owner===email)return getTask(db,session,own.id);throw new LocalGovernmentError('Another volunteer has claimed this task. Choose another available task.',409);}
 if(await db.prepare("SELECT id FROM local_change_submissions WHERE person_id=? AND kind=? AND record_id IS ? AND status='pending'").bind(p.personId,p.kind,p.recordId).first())throw new LocalGovernmentError('An update for this task is already awaiting review.',409);
 const target=await getLocalChangeTarget(db,p),draft=p.kind==='profile'?Object.fromEntries(Object.entries(target.snapshot).map(([k,v])=>[k,v??''])):{...target.snapshot};
 try{const row=await db.prepare('INSERT INTO local_volunteer_tasks(person_id,kind,record_id,owner,base_json,draft_json) VALUES(?,?,?,?,?,?) RETURNING id').bind(p.personId,p.kind,p.recordId,email,JSON.stringify(target.snapshot),JSON.stringify(draft)).first();return getTask(db,session,row.id);}catch(e){if(/UNIQUE|task already/.test(e.message))throw new LocalGovernmentError('This task was just claimed or submitted. Refresh available tasks.',409);throw e;}}
function editable(t,session,version){if(t.owner!==actor(session))throw new LocalGovernmentError('Only the task owner can edit this draft.',403);if(t.status!=='in_progress'||t.version!==version)throw new LocalGovernmentError('This task changed in another tab. Reload before continuing. Your entries are still on this page.',409);}
export async function saveTask(db,session,input){const p=parse(z.object({id,version:id,draft:z.record(z.string(),z.union([z.string().max(6000),z.number().finite(),z.null()])),note:z.string().max(2000).default('')}).strict(),input),t=await getTask(db,session,p.id);editable(t,session,p.version);
 for(const key of Object.keys(p.draft))if(!Object.hasOwn(changeFields[t.kind],key))throw new LocalGovernmentError('Unknown draft field: '+key);
 if(t.kind!=='profile')p.draft.personId=t.person_id;
 const row=await db.prepare("UPDATE local_volunteer_tasks SET draft_json=?,draft_note=?,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND owner=? AND version=? AND status='in_progress' RETURNING id").bind(JSON.stringify(p.draft),p.note,t.id,actor(session),p.version).first();if(!row)throw new LocalGovernmentError('This draft changed in another tab. Reload before saving.',409);return getTask(db,session,t.id);}
export async function rebaseTask(db,session,input){const p=parse(z.object({id,version:id}).strict(),input),t=await getTask(db,session,p.id);editable(t,session,p.version);const target=await getLocalChangeTarget(db,{kind:t.kind,personId:t.person_id,recordId:t.record_id});
 const row=await db.prepare("UPDATE local_volunteer_tasks SET base_json=?,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND owner=? AND version=? AND status='in_progress' RETURNING id").bind(JSON.stringify(target.snapshot),t.id,actor(session),p.version).first();if(!row)throw new LocalGovernmentError('The task changed. Reload before continuing.',409);return getTask(db,session,t.id);}
export async function releaseTask(db,session,input){const p=parse(z.object({id,version:id}).strict(),input),t=await getTask(db,session,p.id);editable(t,session,p.version);const row=await db.prepare("UPDATE local_volunteer_tasks SET status='released',version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND owner=? AND version=? AND status='in_progress' RETURNING id").bind(t.id,actor(session),p.version).first();if(!row)throw new LocalGovernmentError('The task changed. Reload before continuing.',409);return getTask(db,session,t.id);}
export async function resumeTask(db,session,input){const p=parse(z.object({id,version:id}).strict(),input),t=await getTask(db,session,p.id);if(t.owner!==actor(session)||t.status!=='released')throw new LocalGovernmentError('Only your released task can be resumed.',403);
 try{const row=await db.prepare("UPDATE local_volunteer_tasks SET status='in_progress',version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND owner=? AND version=? AND status='released' RETURNING id").bind(t.id,actor(session),p.version).first();if(!row)throw new LocalGovernmentError('The task changed. Reload it.',409);return getTask(db,session,t.id);}catch(e){if(/UNIQUE/.test(e.message))throw new LocalGovernmentError('Another volunteer is working on this task. Your saved draft is still available here.',409);throw e;}}
export async function prepareTaskPreview(db,session,taskId){const t=await getTask(db,session,taskId);const proposed=validateProposal(t.kind,t.person_id,t.draft);return {task:t,proposed,version:t.version};}
export async function submitTask(db,session,input){const p=parse(z.object({id,version:id,requestKey:z.uuid()}).strict(),input),t=await getTask(db,session,p.id);
 const prior=await db.prepare('SELECT id FROM local_change_submissions WHERE task_id=? AND submitted_by=? AND request_key=?').bind(t.id,actor(session),p.requestKey).first();if(prior)return getLocalChange(db,session,prior.id);
 editable(t,session,p.version);return submitLocalChange(db,session,{kind:t.kind,personId:t.person_id,recordId:t.record_id,baselineToken:await baselineToken(t.base),proposed:t.draft,note:t.draft_note,parentId:t.review_status==='needs_changes'?t.submission_id:null,requestKey:p.requestKey,taskId:t.id,taskVersion:t.version});}
export async function askTaskHelp(db,session,input){const p=parse(z.object({id,question:z.string().trim().min(5).max(2000)}).strict(),input),t=await getTask(db,session,p.id);if(t.owner!==actor(session))throw new LocalGovernmentError('Only the task owner can request help.',403);try{await db.prepare('INSERT INTO local_task_help(task_id,question,requested_by) VALUES(?,?,?)').bind(t.id,p.question,actor(session)).run();}catch(e){if(/UNIQUE/.test(e.message))throw new LocalGovernmentError('A help request is already open. Your reviewer can see it.',409);throw e;}return getTask(db,session,t.id);}
export async function answerTaskHelp(db,session,input){const p=parse(z.object({id,answer:z.string().trim().min(5).max(2000)}).strict(),input);actor(session);if(!canReviewLocalChanges(session))throw new LocalGovernmentError('Only reviewers can answer help requests.',403);const row=await db.prepare('UPDATE local_task_help SET answer=?,answered_by=?,answered_at=CURRENT_TIMESTAMP WHERE id=? AND answered_at IS NULL RETURNING task_id').bind(p.answer,actor(session),p.id).first();if(!row)throw new LocalGovernmentError('This request has already been answered or no longer exists.',409);return getTask(db,session,row.task_id);}
export async function listTaskHelp(db,session){actor(session);if(!canReviewLocalChanges(session))throw new LocalGovernmentError('Reviewer access required.',403);return (await db.prepare(`SELECT h.*,p.display_name,t.kind FROM local_task_help h JOIN local_volunteer_tasks t ON t.id=h.task_id JOIN d1_people p ON p.id=t.person_id WHERE h.answered_at IS NULL ORDER BY h.id LIMIT 100`).all()).results;}
