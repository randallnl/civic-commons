import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {linkEvidenceDuplicate,unlinkEvidenceDuplicate,evidenceReviewContext,evidenceStateLabel,assignVolunteer,volunteerTowns,townCoverage,createEvidence,saveEvidence,submitEvidence,reviewEvidence,getEvidence,publishedEvidence,evidenceRoleOptions,evidenceHistory,evidenceHelp,listEvidence} from '../src/lib/volunteerEvidence.js';
import {evidenceFileResponse,uploadEvidenceFile,boundedFileBytes,evidenceFileType,evidenceFileLimit} from '../src/lib/volunteerEvidenceFiles.js';
import {createEvidenceHandlers} from '../src/lib/volunteerEvidenceHttp.js';
import {localRoleMergeStatements} from '../src/lib/localGovernment.js';
import {listVolunteerActivity} from '../src/lib/adminVolunteerActivity.js';
import {budgetPolicyTags} from '../src/lib/volunteerEvidence.js';
import {editPendingEvidence,editPublishedEvidence,listPublishedEvidenceForReview} from '../src/lib/volunteerEvidence.js';
const author={email:'volunteer@example.test',role:'volunteer'},other={email:'other@example.test',role:'volunteer'},admin={email:'reviewer@example.test',role:'super_admin'};
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
function fixture(t,{applyTownDefaults=true,applyReviewWorkspace=true}={}){const sql=new DatabaseSync(':memory:');t.after(()=>sql.close());sql.exec('PRAGMA foreign_keys=ON');sql.exec(read('migrations/0003_unified_people.sql').split('-- Current legislators become people first')[0]);sql.exec('ALTER TABLE d1_people ADD COLUMN name_aliases TEXT');for(const f of ['0045_add_person_profile_bio','0048_local_government_roles','0049_local_directory_metadata','0051_local_change_review','0052_local_meeting_decisions','0053_volunteer_workspace'])sql.exec(read(`migrations/${f}.sql`));sql.exec("CREATE TABLE volunteer_reviewers(email TEXT PRIMARY KEY,name TEXT,status TEXT,role TEXT)");sql.exec(read('migrations/0054_volunteer_town_evidence.sql'));sql.exec(read('migrations/0055_source_watch.sql'));sql.exec(read('migrations/0056_source_evidence_handoff.sql'));if(applyTownDefaults)sql.exec(read('migrations/0057_town_assignment_defaults.sql'));if(applyReviewWorkspace)sql.exec(read('migrations/0058_evidence_review_workspace.sql'));
 sql.exec(`INSERT INTO volunteer_reviewers VALUES('volunteer@example.test','Volunteer','approved','volunteer'),('other@example.test','Other','approved','volunteer'),('disabled@example.test','Disabled','disabled','volunteer');
 INSERT INTO d1_people(id,display_name,slug,gc_personid,photo_url) VALUES(1,'Shared Person','shared',101,NULL),(2,'State Person','state-person',102,NULL),(3,'Merge Target','merge-target',103,NULL);
 INSERT INTO d1_person_legislator_roles(person_id,gc_personid,legislativebody,district,session_year) VALUES(1,101,'H','16',2026),(2,102,'S','14',2026);
 INSERT INTO d1_person_local_office_roles(person_id,office_id,status,entry_method,term_kind,source_url,verified_on,term_end_month) VALUES(1,1,'current','elected','full','https://example.test/roster','2026-11-29','2029-03');`);
 const db={prepare(query){let values=[];return{bind(...v){values=v;return this;},async first(){return sql.prepare(query).get(...values)||null;},_all(){return{results:sql.prepare(query).all(...values)};},async all(){return this._all();},async run(){return{meta:sql.prepare(query).run(...values)};}};},async batch(statements){sql.exec('BEGIN');try{const out=[];for(const s of statements)out.push(s._all());sql.exec('COMMIT');return out;}catch(e){sql.exec('ROLLBACK');throw e;}}};const objects=new Map(),bucket={async put(key,bytes){objects.set(key,bytes)},async get(key){return objects.has(key)?{body:objects.get(key)}:null},async delete(key){objects.delete(key)}};return{db,sql,bucket,objects};}
async function membership(db,who=author){return assignVolunteer(db,admin,{communityId:1,email:who.email});}
async function draft(db,who=author){await membership(db,who);return createEvidence(db,who,{communityId:1,personId:1,requestKey:crypto.randomUUID()});}
const complete={kind:'recording',roleKey:'local-office:1',title:'Recorded proposal',eventDate:'2026-11-09',capturedOn:'2026-11-30',sourceUrl:'https://example.test/meeting',sourceLocation:'00:42:15',summary:'The member proposed changing the service budget.',quote:'A quoted passage.',stage:'proposed',issue:'libraries',policy:'funding',context:'Potential effect requires further evidence.',reviewerNote:'Private context for reviewer',decisionId:null,attachments:[]};
async function pending(db,who=author){let e=await draft(db,who);e=await saveEvidence(db,who,{id:e.id,version:e.version,draft:complete});return submitEvidence(db,who,{id:e.id,version:e.version});}

test('shared inbox evidence stays reviewer-only and omits own pending submissions',async t=>{
 const {db}=fixture(t);
 const own=await createEvidence(db,admin,{communityId:1,personId:1,requestKey:crypto.randomUUID()});
 const edit=await saveEvidence(db,admin,{id:own.id,version:own.version,draft:complete});
 const ownPending=await submitEvidence(db,admin,{id:edit.id,version:edit.version});
 const otherDraft=await draft(db,author);
 const otherEdit=await saveEvidence(db,author,{id:otherDraft.id,version:otherDraft.version,draft:complete});
 const otherPending=await submitEvidence(db,author,{id:otherEdit.id,version:otherEdit.version});
 assert.deepEqual((await listEvidence(db,admin,{queue:true,excludeOwn:true})).map(row=>row.id),[otherPending.id]);
 assert.deepEqual((await listEvidence(db,admin)).map(row=>row.id),[ownPending.id]);
 await assert.rejects(listEvidence(db,author,{queue:true,excludeOwn:true}),{status:403});
});

test('a reviewer can edit pending content without publishing or changing authorship',async t=>{
 const {db}=fixture(t);
 let row=await draft(db);
 row=await saveEvidence(db,author,{id:row.id,version:row.version,draft:{format:'community',summary:'Original account',sourceUrl:'https://example.test/original',email:'private@example.test',taggedPersonIds:[2],freeStateThemes:['education']}});
 const pending=await submitEvidence(db,author,{id:row.id,version:row.version});
 const edit={id:row.id,version:pending.version,changes:{summary:'Corrected account'}};
 await assert.rejects(editPendingEvidence(db,author,edit),{status:403});
 await assert.rejects(editPendingEvidence(db,{...author,role:'super_admin'},edit),{status:403});
 await assert.rejects(editPendingEvidence(db,admin,{...edit,changes:{email:'replace@example.test'}}),{status:400});
 await assert.rejects(editPendingEvidence(db,admin,{...edit,changes:{photos:[crypto.randomUUID()]}}),{status:400});
 const saved=await editPendingEvidence(db,admin,edit);
 assert.equal(saved.status,'pending');
 assert.equal(saved.owner,author.email);
 assert.equal(saved.draft.summary,'Corrected account');
 assert.equal(saved.draft.sourceUrl,pending.draft.sourceUrl);
 assert.equal(saved.draft.email,pending.draft.email);
 assert.deepEqual(saved.draft.mentions,pending.draft.mentions);
 assert.deepEqual(saved.draft.freeStateThemes,pending.draft.freeStateThemes);
 assert.equal((await publishedEvidence(db,{personId:1})).length,0);
 assert.equal((await evidenceHistory(db,admin,row.id))[0].changed_by,admin.email);
 await assert.rejects(reviewEvidence(db,admin,{id:row.id,version:pending.version,decision:'published'}),{status:409});
 await reviewEvidence(db,admin,{id:row.id,version:saved.version,decision:'published'});
 await assert.rejects(editPendingEvidence(db,admin,edit),{status:409});
});

test('reviewers can correct the approved copy without resetting its date or overwriting a pending revision',async t=>{
 const {db}=fixture(t);
 let row=await draft(db);
 row=await saveEvidence(db,author,{id:row.id,version:row.version,draft:{format:'community',summary:'Original account',email:'private@example.test',taggedPersonIds:[2]}});
 row=await submitEvidence(db,author,{id:row.id,version:row.version});
 const change={id:row.id,version:row.version,changes:{summary:'Public correction'}};
 await assert.rejects(editPublishedEvidence(db,admin,change),{status:409});
 row=await reviewEvidence(db,admin,{id:row.id,version:row.version,decision:'published'});
 const date=row.published_at, edit={...change,version:row.version};
 await assert.rejects(editPublishedEvidence(db,author,edit),{status:403});
 await assert.rejects(editPublishedEvidence(db,{...author,role:'super_admin'},edit),{status:403});
 row=await editPublishedEvidence(db,admin,edit);
 assert.equal(row.status,'published');
 assert.equal(row.published.summary,'Public correction');
 assert.equal(row.published_at,date);
 assert.equal(row.published.email,undefined);
 assert.equal(row.draft.email,'private@example.test');
 assert.deepEqual(row.published.taggedPersonIds,[2]);
 assert.equal((await evidenceHistory(db,admin,row.id))[0].changed_by,admin.email);
 await assert.rejects(editPublishedEvidence(db,admin,edit),{status:409});

 row=await saveEvidence(db,author,{id:row.id,version:row.version,draft:{format:'community',summary:'Private pending revision'}});
 row=await submitEvidence(db,author,{id:row.id,version:row.version});
 row=await editPublishedEvidence(db,admin,{id:row.id,version:row.version,changes:{summary:'Corrected live copy'}});
 assert.equal(row.status,'pending');
 assert.equal(row.draft.summary,'Private pending revision');
 assert.equal((await publishedEvidence(db,{personId:1}))[0].evidence.summary,'Corrected live copy');
 await assert.rejects(listPublishedEvidenceForReview(db,author),{status:403});
 assert.equal((await listPublishedEvidenceForReview(db,admin,{query:'SHARED'})).rows[0].excerpt,'Corrected live copy');
 assert.equal((await listPublishedEvidenceForReview(db,admin,{query:'Private pending revision'})).rows.length,0);
});

test('profile feeds expose the inline editor only to an eligible reviewer, and its save edits the live copy',async t=>{
 const {db}=fixture(t);
 let row=await draft(db);
 row=await saveEvidence(db,author,{id:row.id,version:row.version,draft:{format:'community',summary:'Published from the review inbox',email:'private@example.test'}});
 row=await submitEvidence(db,author,{id:row.id,version:row.version});
 assert.deepEqual(await publishedEvidence(db,{personId:1,editorSession:admin}),[]);
 row=await reviewEvidence(db,admin,{id:row.id,version:row.version,decision:'published'});
 const feed=async editorSession=>(await publishedEvidence(db,{personId:1,editorSession}))[0];
 assert.equal((await feed(null)).editor,undefined);
 assert.equal((await feed(other)).editor,undefined);
 assert.equal((await feed({...author,role:'super_admin'})).editor,undefined);
 const reviewCard=await feed(admin);
 assert.equal(reviewCard.owner,undefined);
 assert.equal(reviewCard.evidence.email,undefined);
 assert.deepEqual(reviewCard.editor,{version:row.version,hasUnpublishedRevision:false});
 const handler=createEvidenceHandlers({requireAdmin:async()=>({ok:true,session:admin}),getDb:()=>db});
 const response=await handler.POST({request:new Request('https://example.test/api/admin/volunteer-evidence',{
  method:'POST',headers:{'Content-Type':'application/json',Origin:'https://example.test'},
  body:JSON.stringify({action:'editPublished',id:reviewCard.id,version:reviewCard.editor.version,changes:{summary:'Edited directly on the profile'}}),
 })});
 assert.equal(response.status,200);
 assert.equal((await feed(null)).evidence.summary,'Edited directly on the profile');
});

test('community-style drafts can submit a thought with policy tags and canonical mentions, without publishing email',async t=>{
 const {db}=fixture(t);let e=await draft(db);
 const tags=Object.keys(budgetPolicyTags);
 assert.equal(tags.length,9);
 const input={format:'community',summary:'A local update about the budget.',displayName:'A neighbor',email:'private@example.test',taggedPersonIds:[2,2],freeStateThemes:tags};
 await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:{...input,taggedPersonIds:[999]}}),/tagged people could not be found/);
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:input});
 assert.deepEqual(e.draft.mentions,[{id:2,name:'State Person',slug:'state-person'}]);
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 assert.equal((await publishedEvidence(db,{personId:1})).length,0);
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});
 assert.equal(e.published.displayName,'A neighbor');assert.equal(e.published.email,undefined);
 assert.deepEqual(e.published.freeStateThemes,tags);
 assert.deepEqual(e.published.mentions,e.draft.mentions);
});

test('the shorter form keeps existing source and office details when editing a draft',async t=>{
 const {db,bucket}=fixture(t);let e=await draft(db);
 const file=await uploadEvidenceFile(db,bucket,author,{id:e.id,version:e.version,filename:'notes.pdf',bytes:new TextEncoder().encode('%PDF-')});
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,attachments:[file.id]}});
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{format:'community',summary:'Updated thought',sourceUrl:'https://example.test/corrected'}});
 for(const key of ['title','roleKey','eventDate','sourceLocation','quote','stage','context','reviewerNote'])assert.equal(e.draft[key],complete[key]);
 assert.deepEqual(e.draft.attachments,[file.id]);
 assert.equal(e.draft.summary,'Updated thought');
 assert.equal(e.draft.sourceUrl,'https://example.test/corrected');
});

test('community photo-only updates accept up to eight verified images that stay private until approved',async t=>{
 const {db,bucket}=fixture(t);let e=await draft(db),photos=[];
 const png=new Uint8Array([137,80,78,71,13,10,26,10,0]);
 await assert.rejects(uploadEvidenceFile(db,bucket,author,{id:e.id,version:e.version,photo:true,filename:'source.pdf',bytes:new TextEncoder().encode('%PDF-')}),/PNG, JPEG, or WebP/);
 for(let i=0;i<8;i++)photos.push((await uploadEvidenceFile(db,bucket,author,{id:e.id,version:e.version,photo:true,filename:`photo-${i}.png`,bytes:png})).id);
 await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:{format:'community',photos:[...photos,crypto.randomUUID()]}}),{status:400});
 await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:{format:'community',photos:[crypto.randomUUID()]}}),/does not belong/);
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{format:'community',photos}});
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 assert.equal((await evidenceFileResponse(db,bucket,null,photos[0],{inline:true})).status,404);
 assert.equal((await evidenceFileResponse(db,bucket,admin,photos[0],{inline:true})).status,200);
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});
 assert.equal(e.published.photos.length,8);
 assert.match((await evidenceFileResponse(db,bucket,null,photos[0],{inline:true})).headers.get('Content-Disposition'),/^inline/);
});

test('an update reads the portrait from its canonical person without changing the draft',async t=>{
 const {db,sql}=fixture(t),initial=await draft(db);
 assert.equal(initial.photo_url,null);
 sql.prepare('UPDATE d1_people SET photo_url=? WHERE id=?').run('https://example.test/portrait.jpg',initial.person_id);
 const row=await getEvidence(db,author,initial.id);
 assert.equal(row.photo_url,'https://example.test/portrait.jpg');
 assert.deepEqual(row.draft,initial.draft);
 assert.equal(row.version,initial.version);
});

test('Free State themes are controlled, reviewed per update, and never change person labels',async t=>{
 const {db,sql}=fixture(t);
 const before=sql.prepare('SELECT * FROM d1_people WHERE id=1').get();
 let e=await draft(db);
 assert.deepEqual(e.draft.freeStateThemes,[]);
 await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,freeStateThemes:['member']}}),{status:400});
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,freeStateThemes:['services','education','services']}});
 assert.deepEqual(e.draft.freeStateThemes,['education','services']);
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 assert.deepEqual(await publishedEvidence(db,{personId:1}),[]);
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'needs_changes',note:'Verify which service the source identifies.',fields:['freeStateThemes']});
 assert.deepEqual(e.reviewFields,['freeStateThemes']);
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...e.draft,freeStateThemes:['services']}});
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});
 assert.deepEqual((await publishedEvidence(db,{personId:1}))[0].evidence.freeStateThemes,['services']);
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...e.draft,freeStateThemes:[]}});
 assert.deepEqual(e.draft.freeStateThemes,[]);
 assert.deepEqual((await publishedEvidence(db,{personId:1}))[0].evidence.freeStateThemes,['services']);
 assert.deepEqual(sql.prepare('SELECT * FROM d1_people WHERE id=1').get(),before);
});

test('admin activity combines volunteer submissions, protects drafts, and paginates ties', async t => {
 const {db,sql}=fixture(t);
 sql.exec('ALTER TABLE volunteer_reviewers ADD COLUMN id INTEGER; UPDATE volunteer_reviewers SET id=rowid;');
 await pending(db);
 await draft(db);
 sql.exec(`
   INSERT INTO local_change_submissions(person_id,kind,base_json,proposed_json,submitted_by,submitter_note,request_key,status)
   VALUES (1,'profile','{}','{}','other@example.test','','change','approved'),
          (1,'profile','{}','{}','unregistered@example.test','','change','pending');
   WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<31)
   INSERT INTO local_decision_submissions(base_json,proposed_json,submitted_by,submitter_note,request_key,created_at)
   SELECT '{}','{"title":"Meeting vote"}','volunteer@example.test','','meeting-'||i,'2026-12-01 14:00:00' FROM n;
 `);
 await assert.rejects(listVolunteerActivity(db,author,new URLSearchParams()),{status:403});
 const first=await listVolunteerActivity(db,admin,new URLSearchParams());
 const second=await listVolunteerActivity(db,admin,new URLSearchParams({before:first.next}));
 const rows=[...first.rows,...second.rows];
 assert.equal(first.rows.length,30);
 assert.equal(rows.length,33);
 assert.equal(new Set(rows.map(row=>row.href)).size,33);
 assert.deepEqual(new Set(rows.map(row=>row.kind)),new Set(['evidence','profile','meeting']));
 assert.equal(first.authors.length,2);
 const profile=await listVolunteerActivity(db,admin,new URLSearchParams({volunteer:'2',status:'published',type:'profile'}));
 assert.equal(profile.rows.length,1);
 assert.equal(profile.rows[0].status,'published');
 assert.equal(profile.rows[0].href,'/admin/local-changes/1');
});

test('existing approved accounts and canonical profiles receive town and primary/backup assignments',async t=>{const{db,sql}=fixture(t);await assert.rejects(assignVolunteer(db,author,{communityId:1,email:author.email}),{status:403});await assert.rejects(assignVolunteer(db,admin,{communityId:1,email:'disabled@example.test'}),{status:400});await membership(db);await membership(db,other);await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1});await assert.rejects(assignVolunteer(db,admin,{communityId:1,email:other.email,personId:1}),{status:409});await assignVolunteer(db,admin,{communityId:1,email:other.email,personId:1,responsibility:'backup'});assert.equal((await townCoverage(db,author,1)).people[0].mine,true);assert.equal(sql.prepare('SELECT count(*) n FROM d1_people').get().n,3);await assignVolunteer(db,admin,{communityId:1,email:author.email,active:false});assert.equal((await volunteerTowns(db,author)).length,0);assert.equal(sql.prepare("SELECT active FROM volunteer_person_assignments WHERE email=?").get(author.email).active,0);});
test('state-only people can be explicitly assigned without duplicate identities or local roles',async t=>{const{db,sql}=fixture(t);await membership(db);await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:2});const e=await createEvidence(db,author,{communityId:1,personId:2,requestKey:crypto.randomUUID()});const options=await evidenceRoleOptions(db,2);assert.match(options.find(r=>r.key==='state-office:2').label,/Senate.*14.*2026/);await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,roleKey:'state-office:2'}});assert.equal(sql.prepare('SELECT count(*) n FROM d1_person_local_office_roles').get().n,1);});
test('unassigned accounts cannot create or edit town evidence; other contributors cannot read private drafts',async t=>{const{db}=fixture(t);await assert.rejects(createEvidence(db,author,{communityId:1,personId:1,requestKey:crypto.randomUUID()}),{status:403});const e=await draft(db);await membership(db,other);await assert.rejects(getEvidence(db,other,e.id),{status:404});assert.equal((await listEvidence(db,other)).length,0);await assert.rejects(listEvidence(db,other,{queue:true}),{status:403});await assignVolunteer(db,admin,{communityId:1,email:author.email,active:false});assert.equal((await getEvidence(db,author,e.id)).id,e.id);await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:complete}),{status:403});});
test('incomplete drafts and idempotent creation remain private; stale saves cannot overwrite',async t=>{const{db}=fixture(t);await membership(db);const input={communityId:1,personId:1,requestKey:crypto.randomUUID()};const a=await createEvidence(db,author,input);assert.equal((await createEvidence(db,author,input)).id,a.id);assert.equal((await getEvidence(db,author,a.id)).version,a.version);await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:2});await assert.rejects(createEvidence(db,author,{...input,personId:2}),{status:409});const b=await saveEvidence(db,author,{id:a.id,version:a.version,draft:{title:'Incomplete'}});await assert.rejects(saveEvidence(db,author,{id:a.id,version:a.version,draft:complete}),{status:409});await assert.rejects(submitEvidence(db,author,{id:b.id,version:b.version}),{status:400});assert.deepEqual(await publishedEvidence(db,{personId:1}),[]);});
test('review publication is separate, preserves identity/affiliation fields, and excludes private notes',async t=>{const{db,sql}=fixture(t),before=sql.prepare('SELECT * FROM d1_people WHERE id=1').get();let e=await pending(db);await assert.rejects(reviewEvidence(db,author,{id:e.id,version:e.version,decision:'published'}),{status:403});const adminAuthored=await createEvidence(db,admin,{communityId:1,personId:1,requestKey:crypto.randomUUID()});await assert.rejects(reviewEvidence(db,admin,{id:adminAuthored.id,version:adminAuthored.version,decision:'published'}),{status:403});e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});const records=await publishedEvidence(db,{personId:1});assert.equal(records.length,1);assert.equal(records[0].evidence.stage,'proposed');assert.equal(records[0].evidence.reviewerNote,undefined);assert.equal(records[0].owner,undefined);assert.deepEqual(sql.prepare('SELECT * FROM d1_people WHERE id=1').get(),before);assert.match(records[0].evidence.roleLabel,/2029-03/);await assert.rejects(reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'}),{status:409});});
test('published version stays visible during corrections, returns, and rejected revisions',async t=>{const{db}=fixture(t);let e=await pending(db);e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,summary:'A correction under review.'}});assert.equal((await publishedEvidence(db,{personId:1}))[0].evidence.summary,complete.summary);e=await submitEvidence(db,author,{id:e.id,version:e.version});await assert.rejects(reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'needs_changes',note:''}),{status:400});e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'needs_changes',note:'Include the preceding exchange.'});e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...e.draft,sourceLocation:'00:40:00–00:44:00'}});e=await submitEvidence(db,author,{id:e.id,version:e.version});e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'rejected',note:'This source does not establish the claim.'});assert.equal((await publishedEvidence(db,{personId:1}))[0].evidence.summary,complete.summary);const history=await evidenceHistory(db,author,e.id);assert.equal(history.length,e.version);assert.ok(history.some(h=>h.status==='needs_changes'&&h.review_note));});
test('roles, source protocols, dates, unrecognized fields, and foreign attachments are validated',async t=>{const{db}=fixture(t),e=await draft(db);for(const value of [{...complete,roleKey:'state-office:2'},{...complete,sourceUrl:'javascript:alert(1)'},{...complete,eventDate:'2026-02-30'},{...complete,eventDate:'2099-01-01'},{...complete,isFreeStateAligned:true},{...complete,attachments:[crypto.randomUUID()]},null])await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:value}),{status:400});});
test('help requests and replies stay with owned work and appear in reviewer queue',async t=>{const{db}=fixture(t);let e=await draft(db);e=await evidenceHelp(db,author,{id:e.id,version:e.version,text:'Where can I find this recording?'});assert.equal((await listEvidence(db,admin,{queue:true})).length,1);await assert.rejects(evidenceHelp(db,other,{id:e.id,version:e.version,text:'Other reply',answer:true}),{status:404});e=await evidenceHelp(db,admin,{id:e.id,version:e.version,text:'Check the official meeting archive.',answer:true});assert.match(e.help_answer,/archive/);const history=await evidenceHistory(db,author,e.id);assert.equal(history[0].help_question,'Where can I find this recording?');assert.equal(history[0].help_answer,e.help_answer);assert.equal((await listEvidence(db,admin,{queue:true})).length,0);});
test('uploaded source bytes stay private until the exact attachment is approved; later files stay private',async t=>{const{db,bucket}=fixture(t);let e=await draft(db);const bytes=new Uint8Array([137,80,78,71,13,10,26,10,0]);const a=await uploadEvidenceFile(db,bucket,author,{id:e.id,version:e.version,filename:'source.png',bytes});assert.equal((await evidenceFileResponse(db,bucket,null,a.id)).status,404);assert.equal((await evidenceFileResponse(db,bucket,other,a.id)).status,404);assert.equal((await evidenceFileResponse(db,bucket,author,a.id)).status,200);assert.equal((await evidenceFileResponse(db,bucket,{...author,role:'org_editor'},a.id)).status,404);e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,sourceUrl:'',attachments:[a.id]}});e=await submitEvidence(db,author,{id:e.id,version:e.version});e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});const publicResponse=await evidenceFileResponse(db,bucket,null,a.id);assert.equal(publicResponse.status,200);assert.equal(publicResponse.headers.get('Cache-Control'),'no-store');assert.match(publicResponse.headers.get('Content-Disposition'),/^attachment/);e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:e.draft});const next=await uploadEvidenceFile(db,bucket,author,{id:e.id,version:e.version,filename:'new.png',bytes});assert.equal((await evidenceFileResponse(db,bucket,null,next.id)).status,404);});
test('uploads check bytes, size, ownership, and pending status',async t=>{const{db,bucket}=fixture(t);const e=await pending(db);await assert.rejects(uploadEvidenceFile(db,bucket,author,{id:e.id,version:e.version,filename:'x.png',bytes:new Uint8Array([137,80,78,71,13,10,26,10])}),{status:409});assert.throws(()=>evidenceFileType(new TextEncoder().encode('<script>bad</script>')),{status:400});await assert.rejects(boundedFileBytes(new Request('https://example.test',{method:'POST',body:new Uint8Array(evidenceFileLimit+1)})),{status:413});});
test('HTTP API shares existing authorization and rejects cross-origin or oversized writes',async t=>{const{db}=fixture(t);const handlers=createEvidenceHandlers({requireAdmin:async()=>({ok:true,session:author}),getDb:()=>db});const cross=await handlers.POST({request:new Request('https://site.test/api/admin/volunteer-evidence',{method:'POST',headers:{origin:'https://other.test','Content-Type':'application/json'},body:'{}'})});assert.equal(cross.status,403);const huge=await handlers.POST({request:new Request('https://site.test/api/admin/volunteer-evidence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({x:'a'.repeat(40000)})})});assert.equal(huge.status,413);const unauthorized=createEvidenceHandlers({requireAdmin:async()=>({ok:false,response:new Response('Sign in',{status:401})}),getDb:()=>{throw Error('No DB access');}});assert.equal((await unauthorized.GET({request:new Request('https://site.test')})).status,401);});
test('canonical merges preserve assignments and evidence, including revision invalidation',async t=>{const{db,sql}=fixture(t);const e=await draft(db);await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1});await db.batch(await localRoleMergeStatements(db,1,3));assert.equal(sql.prepare('SELECT person_id FROM volunteer_person_assignments').get().person_id,3);assert.equal((await getEvidence(db,author,e.id)).person_id,3);assert.equal((await getEvidence(db,author,e.id)).version,e.version+1);assert.equal((await evidenceHistory(db,author,e.id))[0].changed_by,'system:person-merge');});

test('coordinators can release coverage held by a disabled account',async t=>{const{db,sql}=fixture(t);await membership(db);await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1});sql.prepare("UPDATE volunteer_reviewers SET status='disabled' WHERE email=?").run(author.email);await assignVolunteer(db,admin,{communityId:1,email:author.email,active:false});await membership(db,other);await assignVolunteer(db,admin,{communityId:1,email:other.email,personId:1});assert.equal((await townCoverage(db,other,1)).people[0].mine,true);});

function sourceItem(sql,{id=1,source='community',url='https://community.fsp.org/example-article/',title='Collected headline',published='2026-11-20T15:00:00Z',excerpt='UNREVIEWED EXCERPT — not a verified claim',fingerprint='original'}={}){
 sql.prepare('INSERT INTO source_watch_items(id,source,url,title,excerpt,topic,fingerprint,published) VALUES(?,?,?,?,?,?,?,?)').run(id,source,url,title,excerpt,'Endorsements',fingerprint,published);
 return id;
}
async function sourcedDraft(db,sourceItemId=1,who=author,personId=1){return createEvidence(db,who,{communityId:1,personId,sourceItemId,requestKey:crypto.randomUUID()});}

test('source handoff copies references but leaves attribution, policy, and factual account to volunteers',async t=>{
 const {db,sql}=fixture(t);await membership(db);sourceItem(sql);
 const before=sql.prepare('SELECT * FROM d1_people WHERE id=1').get();
 const e=await sourcedDraft(db);
 assert.equal(e.status,'draft');assert.equal(e.draft.sourceUrl,'https://community.fsp.org/example-article/');
 assert.equal(e.draft.kind,'article');assert.equal(e.draft.title,'Collected headline');assert.equal(e.draft.eventDate,'2026-11-20');
 for(const field of ['summary','quote','policy','issue','sourceLocation','reviewerNote'])assert.equal(e.draft[field],'');
 assert.equal(e.draft.roleKey,'unknown');assert.equal(e.draft.stage,'unknown');
 assert.match(e.sourceOrigin.excerpt,/UNREVIEWED/);assert.equal(e.source_item_id,1);
 assert.equal((await evidenceHistory(db,author,e.id)).length,1);
 await assert.rejects(submitEvidence(db,author,{id:e.id,version:e.version}),{status:400});
 assert.deepEqual(await publishedEvidence(db,{personId:1}),[]);
 assert.deepEqual(sql.prepare('SELECT * FROM d1_people WHERE id=1').get(),before);
});

test('two source handoffs and later clicks resume one record without overwriting saved work',async t=>{
 const {db,sql}=fixture(t);await membership(db);sourceItem(sql);
 const [a,b]=await Promise.all([sourcedDraft(db),sourcedDraft(db)]);assert.equal(a.id,b.id);
 let e=await saveEvidence(db,author,{id:a.id,version:a.version,draft:complete});
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 const resumed=await sourcedDraft(db);assert.equal(resumed.id,e.id);assert.equal(resumed.version,e.version);assert.equal(resumed.status,'pending');
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});
 assert.equal((await sourcedDraft(db)).status,'published');
 assert.equal(sql.prepare('SELECT count(*) n FROM volunteer_evidence').get().n,1);
 const publicRow=(await publishedEvidence(db,{personId:1}))[0];
 assert.equal(publicRow.sourceOrigin,undefined);assert.equal(publicRow.source_snapshot_json,undefined);
 assert.ok(!JSON.stringify(publicRow).includes('UNREVIEWED EXCERPT'));
});

test('source changes cannot silently change a saved reference or overwrite a volunteer draft',async t=>{
 const {db,sql}=fixture(t);await membership(db);sourceItem(sql);
 const e=await sourcedDraft(db);
 sql.exec("UPDATE source_watch_items SET title='Changed headline',excerpt='Changed excerpt',fingerprint='changed' WHERE id=1");
 const resumed=await sourcedDraft(db);assert.equal(resumed.draft.title,'Collected headline');assert.equal(resumed.sourceOrigin.title,'Collected headline');
 assert.throws(()=>sql.prepare('UPDATE volunteer_evidence SET source_snapshot_json=? WHERE id=?').run('{}',e.id),/original source-feed reference/);
 await assert.rejects(saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,sourceOrigin:{title:'Forged'}}}),{status:400});
});

test('source handoff respects town authorization, existing identities, and private ownership',async t=>{
 const {db,sql}=fixture(t);sourceItem(sql);
 await assert.rejects(sourcedDraft(db),{status:403});
 await membership(db);await membership(db,other);
 await assert.rejects(sourcedDraft(db,1,{email:author.email,role:'org_editor'}),{status:403});
 await assert.rejects(sourcedDraft(db,1,author,2),{status:400});
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:2});
 const a=await sourcedDraft(db),state=await sourcedDraft(db,1,author,2),b=await sourcedDraft(db,1,other);
 assert.notEqual(a.id,state.id);assert.notEqual(a.id,b.id);
 assert.equal(state.person_id,2);assert.equal(sql.prepare('SELECT count(*) n FROM d1_people').get().n,3);
 await assert.rejects(getEvidence(db,other,a.id),{status:404});
 const {ownSourceEvidence}=await import('../src/lib/sourceEvidence.js');
 assert.deepEqual((await ownSourceEvidence(db,other.email,1)).map(x=>x.id),[b.id]);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,active:false});
 await assert.rejects(sourcedDraft(db),{status:403});
});

test('handoff rejects missing or invalid source links without creating an empty record',async t=>{
 const {db,sql}=fixture(t);await membership(db);
 await assert.rejects(sourcedDraft(db,999),{status:404});
 sourceItem(sql,{url:'javascript:alert(1)'});await assert.rejects(sourcedDraft(db),{status:400});
 sourceItem(sql,{id:2,source:'unknown-source'});await assert.rejects(sourcedDraft(db,2),{status:400});
 assert.equal(sql.prepare('SELECT count(*) n FROM volunteer_evidence').get().n,0);
});

test('retry keys cannot switch between a blank draft and different source items',async t=>{
 const {db,sql}=fixture(t);await membership(db);sourceItem(sql);sourceItem(sql,{id:2,url:'https://community.fsp.org/second/'});
 const input={communityId:1,personId:1,requestKey:crypto.randomUUID()};
 const blank=await createEvidence(db,author,input);await assert.rejects(createEvidence(db,author,{...input,sourceItemId:1}),{status:409});
 const sourceInput={...input,requestKey:crypto.randomUUID(),sourceItemId:1};const sourced=await createEvidence(db,author,sourceInput);
 await assert.rejects(createEvidence(db,author,{...sourceInput,sourceItemId:2}),{status:409});
 await assert.rejects(createEvidence(db,author,{...input,requestKey:sourceInput.requestKey}),{status:409});
 assert.equal((await getEvidence(db,author,blank.id)).sourceOrigin,null);assert.equal((await getEvidence(db,author,sourced.id)).version,1);
});

test('feed dates and media types are suggestions with unknown or future dates left empty',async()=>{
 const {sourceEvidenceSeed}=await import('../src/lib/sourceEvidence.js');
 const item={title:'A video',url:'https://www.youtube.com/watch?v=example',source:'youtube',sourceKind:'feed'};
 assert.equal(sourceEvidenceSeed({...item,published:'2026-12-05T00:00:00Z'},'2026-12-01').eventDate,'');
 assert.equal(sourceEvidenceSeed({...item,published:'2026-02-30'},'2026-12-01').eventDate,'');
 assert.equal(sourceEvidenceSeed({...item,published:null},'2026-12-01').eventDate,'');
 assert.equal(sourceEvidenceSeed(item,'2026-12-01').kind,'recording');
 assert.equal(sourceEvidenceSeed({...item,source:'telegram',sourceKind:'telegram'},'2026-12-01').kind,'comment');
});

test('identity merges roll back when two source-linked records would collide',async t=>{
 const {db,sql}=fixture(t);await membership(db);sourceItem(sql);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:2});
 const a=await sourcedDraft(db),b=await sourcedDraft(db,1,author,2);
 await assert.rejects(db.batch(await localRoleMergeStatements(db,1,2)),/UNIQUE/);
 assert.equal((await getEvidence(db,author,a.id)).person_id,1);
 assert.equal((await getEvidence(db,author,b.id)).person_id,2);
 assert.equal(sql.prepare('SELECT person_id FROM d1_person_local_office_roles WHERE id=1').get().person_id,1);
});

function addLocalRosterPerson(sql,personId){sql.prepare("INSERT INTO d1_person_local_office_roles(person_id,office_id,status,entry_method,term_kind,source_url,verified_on) VALUES(?,1,'current','elected','full','https://example.test/roster','2026-11-30')").run(personId);}

test('town membership automatically covers the full roster and people added later',async t=>{
 const {db,sql}=fixture(t);await membership(db);
 let coverage=await townCoverage(db,author,1);
 assert.ok(coverage.people.every(p=>p.mine));assert.equal(coverage.people[0].assignments[0].responsibility,'town');
 assert.equal(sql.prepare('SELECT count(*) n FROM volunteer_person_assignments').get().n,0);
 addLocalRosterPerson(sql,2);
 coverage=await townCoverage(db,author,1);assert.equal(coverage.people.length,2);assert.ok(coverage.people.every(p=>p.mine));
 await membership(db,other);const shared=await townCoverage(db,other,1);
 assert.ok(shared.people.every(p=>p.mine&&p.assignments.length===2));
 assert.equal(sql.prepare('SELECT count(*) n FROM d1_people').get().n,3);
});

test('person exclusions override inherited coverage and survive repeat assignments and reactivation',async t=>{
 const {db,sql}=fixture(t);addLocalRosterPerson(sql,2);await membership(db);await membership(db,other);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1,active:false});
 await membership(db);
 let coverage=await townCoverage(db,author,1),excluded=coverage.people.find(p=>p.id===1);
 assert.equal(excluded.mine,false);assert.equal(excluded.excludedForMe,true);assert.equal(excluded.assignments.length,1);assert.equal(excluded.assignments[0].email,other.email);
 assert.equal(coverage.people.find(p=>p.id===2).mine,true);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,active:false});await membership(db);
 assert.equal((await townCoverage(db,author,1)).people.find(p=>p.id===1).mine,false);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1,useTownDefault:true});
 excluded=(await townCoverage(db,author,1)).people.find(p=>p.id===1);
 assert.equal(excluded.mine,true);assert.equal(excluded.exclusions.length,0);assert.equal(excluded.assignments.find(a=>a.email===author.email).inherited,true);
});

test('explicit primary and backup roles coexist with town defaults without duplicate coverage',async t=>{
 const {db,sql}=fixture(t);await membership(db);await membership(db,other);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1,responsibility:'primary'});
 await assignVolunteer(db,admin,{communityId:1,email:other.email,personId:1,responsibility:'backup'});
 await membership(db);
 let p=(await townCoverage(db,author,1)).people[0];assert.equal(p.assignments.length,2);assert.deepEqual(p.assignments.map(a=>a.responsibility).sort(),['backup','primary']);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:1,useTownDefault:true});
 await assignVolunteer(db,admin,{communityId:1,email:other.email,personId:1,responsibility:'primary'});
 p=(await townCoverage(db,author,1)).people[0];assert.equal(p.assignments.find(a=>a.email===author.email).inherited,true);assert.equal(p.assignments.find(a=>a.email===other.email).responsibility,'primary');
 await assert.rejects(assignVolunteer(db,author,{communityId:1,email:author.email,personId:1,active:false}),{status:403});
 await assert.rejects(assignVolunteer(db,admin,{communityId:1,email:author.email,useTownDefault:true}),{status:400});
});

test('disabled accounts and removed town memberships stop inheriting coverage',async t=>{
 const {db,sql}=fixture(t);await membership(db);await membership(db,other);
 sql.prepare("UPDATE volunteer_reviewers SET status='disabled' WHERE email=?").run(author.email);
 let p=(await townCoverage(db,other,1)).people[0];assert.deepEqual(p.assignments.map(a=>a.email),[other.email]);
 await assignVolunteer(db,admin,{communityId:1,email:other.email,active:false});
 p=(await townCoverage(db,admin,1)).people[0];assert.equal(p.assignments.length,0);
});

test('town inheritance remains scoped to its town and includes shared state people explicitly added to the roster',async t=>{
 const {db,sql}=fixture(t);await membership(db);await membership(db,other);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:2});
 const p=(await townCoverage(db,other,1)).people.find(p=>p.id===2);assert.ok(p.mine);assert.equal(p.hasLocalRole,undefined);
 assert.equal(sql.prepare('SELECT count(*) n FROM d1_person_local_office_roles WHERE person_id=2').get().n,0);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,personId:2,active:false});
 assert.equal((await townCoverage(db,author,1)).people.find(p=>p.id===2).mine,false);
 assert.equal((await townCoverage(db,other,1)).people.find(p=>p.id===2).mine,true);
 await assignVolunteer(db,admin,{communityId:1,email:author.email,active:false});
 assert.equal((await townCoverage(db,other,1)).people.find(p=>p.id===2).mine,true);
 await assert.rejects(townCoverage(db,author,999),{status:403});
});

test('migration preserves prior individual removals without turning a removed town into exclusions',async t=>{
 const {db,sql}=fixture(t,{applyTownDefaults:false});
 sql.exec("INSERT INTO volunteer_community_memberships(community_id,email,active,assigned_by) VALUES(1,'volunteer@example.test',1,'reviewer@example.test'),(1,'other@example.test',0,'reviewer@example.test'); INSERT INTO volunteer_person_assignments(community_id,email,person_id,responsibility,active,assigned_by) VALUES(1,'volunteer@example.test',1,'primary',0,'reviewer@example.test'),(1,'other@example.test',1,'primary',0,'reviewer@example.test');");
 sql.exec(read('migrations/0057_town_assignment_defaults.sql'));
 assert.equal(sql.prepare('SELECT excluded FROM volunteer_person_assignments WHERE email=?').get(author.email).excluded,1);
 assert.equal(sql.prepare('SELECT excluded FROM volunteer_person_assignments WHERE email=?').get(other.email).excluded,0);
 assert.equal((await townCoverage(db,author,1)).people[0].mine,false);
 await membership(db,other);assert.equal((await townCoverage(db,other,1)).people[0].mine,true);
});

test('reviewers compare relevant submitted evidence without exposing private drafts to contributors',async t=>{
 const {db}=fixture(t),a=await pending(db),b=await pending(db,other);
 const privateDraft=await draft(db,other);
 const context=await evidenceReviewContext(db,admin,a.id);
 assert.deepEqual(context.related.map(r=>r.id),[b.id]);
 assert.ok(!context.related.some(r=>r.id===privateDraft.id));
 await assert.rejects(evidenceReviewContext(db,author,a.id),{status:403});
 await assert.rejects(evidenceReviewContext(db,other,a.id),{status:403});
});

test('duplicate linking closes only the extra submission, preserves drafts and files, and records attribution',async t=>{
 const {db,sql,bucket}=fixture(t),kept=await pending(db,other);
 let extra=await draft(db);
 const file=await uploadEvidenceFile(db,bucket,author,{id:extra.id,version:extra.version,filename:'extra.png',bytes:new Uint8Array([137,80,78,71,13,10,26,10,0])});
 extra=await saveEvidence(db,author,{id:extra.id,version:extra.version,draft:{...complete,attachments:[file.id]}});
 extra=await submitEvidence(db,author,{id:extra.id,version:extra.version});
 const before=extra.draft_json;
 extra=await linkEvidenceDuplicate(db,admin,{id:extra.id,version:extra.version,targetId:kept.id,targetVersion:kept.version,note:'Same proposal at 00:42:15; keep the clearer account.'});
 assert.equal(extra.status,'rejected');assert.equal(evidenceStateLabel(extra),'Linked duplicate');assert.equal(extra.duplicate_of,kept.id);
 assert.equal(extra.draft_json,before);assert.equal((await getEvidence(db,other,kept.id)).version,kept.version);
 assert.deepEqual((await listEvidence(db,admin,{queue:true})).map(r=>r.id),[kept.id]);
 assert.equal((await evidenceHistory(db,author,extra.id))[0].duplicate_of,kept.id);
 assert.equal((await evidenceHistory(db,author,extra.id))[0].changed_by,admin.email);
 assert.equal((await evidenceFileResponse(db,bucket,null,file.id)).status,404);
 assert.equal((await evidenceFileResponse(db,bucket,other,file.id)).status,404);
 assert.equal((await evidenceFileResponse(db,bucket,admin,file.id)).status,200);
 await assert.rejects(getEvidence(db,author,kept.id),{status:404});
 await assert.rejects(saveEvidence(db,author,{id:extra.id,version:extra.version,draft:complete}),{status:409});
 await assert.rejects(submitEvidence(db,author,{id:extra.id,version:extra.version}),{status:409});
 await assert.rejects(reviewEvidence(db,admin,{id:extra.id,version:extra.version,decision:'published'}),{status:409});
 assert.equal(sql.prepare('SELECT count(*) n FROM volunteer_evidence_files').get().n,1);
 const published=await reviewEvidence(db,admin,{id:kept.id,version:kept.version,decision:'published'});
 assert.equal((await publishedEvidence(db,{personId:1})).length,1);
 assert.equal((await evidenceReviewContext(db,admin,published.id)).linked[0].id,extra.id);
});

test('duplicate links require an independent reviewer, compatible targets, and current versions',async t=>{
 const {db}=fixture(t),a=await pending(db),b=await pending(db,other),input={id:a.id,version:a.version,targetId:b.id,targetVersion:b.version,note:'Same action and source location.'};
 await assert.rejects(linkEvidenceDuplicate(db,author,input),{status:403});
 await assert.rejects(linkEvidenceDuplicate(db,{...author,role:'super_admin'},input),{status:403});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,note:' '}),{status:400});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,targetId:a.id}),{status:400});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,version:a.version-1}),{status:409});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,targetVersion:b.version-1}),{status:409});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,targetId:99999}),{status:409});
 const privateDraft=await draft(db,other);
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,targetId:privateDraft.id,targetVersion:privateDraft.version}),{status:409});
 await assignVolunteer(db,admin,{communityId:1,email:other.email,personId:2});
 let different=await createEvidence(db,other,{communityId:1,personId:2,requestKey:crypto.randomUUID()});
 different=await saveEvidence(db,other,{id:different.id,version:different.version,draft:{...complete,roleKey:'state-office:2'}});
 different=await submitEvidence(db,other,{id:different.id,version:different.version});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{...input,targetId:different.id,targetVersion:different.version}),{status:409});
 assert.equal((await getEvidence(db,author,a.id)).status,'pending');
});

test('duplicate chains, cycles, and closing an already published version are rejected',async t=>{
 const {db}=fixture(t),a=await pending(db),b=await pending(db,other),c=await pending(db,other);
 const linked=await linkEvidenceDuplicate(db,admin,{id:a.id,version:a.version,targetId:b.id,targetVersion:b.version,note:'Same recorded action.'});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{id:b.id,version:b.version,targetId:c.id,targetVersion:c.version,note:'Would make a chain.'}),{status:409});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{id:c.id,version:c.version,targetId:linked.id,targetVersion:linked.version,note:'Would point at a duplicate.'}),{status:409});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{id:b.id,version:b.version,targetId:linked.id,targetVersion:linked.version,note:'Would create a cycle.'}),{status:409});
 let pub=await reviewEvidence(db,admin,{id:c.id,version:c.version,decision:'published'});
 pub=await saveEvidence(db,other,{id:pub.id,version:pub.version,draft:complete});
 pub=await submitEvidence(db,other,{id:pub.id,version:pub.version});
 await assert.rejects(linkEvidenceDuplicate(db,admin,{id:pub.id,version:pub.version,targetId:b.id,targetVersion:b.version,note:'Must not remove published content.'}),{status:409});
 assert.equal((await publishedEvidence(db,{personId:1})).length,1);
});

test('removing a mistaken duplicate link requires a reason and returns the author to corrections',async t=>{
 const {db}=fixture(t),a=await pending(db),b=await pending(db,other);
 let e=await linkEvidenceDuplicate(db,admin,{id:a.id,version:a.version,targetId:b.id,targetVersion:b.version,note:'Initially thought to be the same action.'});
 await assert.rejects(unlinkEvidenceDuplicate(db,author,{id:e.id,version:e.version,note:'Please reopen.'}),{status:403});
 await assert.rejects(unlinkEvidenceDuplicate(db,admin,{id:e.id,version:e.version,note:''}),{status:400});
 await assert.rejects(unlinkEvidenceDuplicate(db,admin,{id:e.id,version:e.version-1,note:'Please reopen.'}),{status:409});
 e=await unlinkEvidenceDuplicate(db,admin,{id:e.id,version:e.version,note:'Different agenda item. Clarify its timestamp before resubmitting.'});
 assert.equal(e.status,'needs_changes');assert.equal(e.duplicate_of,null);
 assert.match(e.review_note,/Clarify/);
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,sourceLocation:'00:55:00'}});
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published'});
 assert.equal(e.status,'published');
 const history=await evidenceHistory(db,author,e.id);
 assert.ok(history.some(h=>h.duplicate_of===b.id));assert.ok(history.some(h=>h.status==='needs_changes'&&h.duplicate_of===null));
});

test('specific correction areas survive draft saves and history but never enter the published account',async t=>{
 const {db}=fixture(t);let e=await pending(db);
 await assert.rejects(reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'needs_changes',fields:['role'],note:''}),{status:400});
 await assert.rejects(reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'needs_changes',fields:['affiliation'],note:'Invalid correction category.'}),{status:400});
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'needs_changes',fields:['location','account','location'],note:'Include the preceding exchange and distinguish the proposal from an adopted decision.'});
 assert.deepEqual(e.reviewFields,['location','account']);
 e=await saveEvidence(db,author,{id:e.id,version:e.version,draft:{...complete,sourceLocation:'00:40:00–00:44:00'}});
 assert.deepEqual(e.reviewFields,['location','account']);
 e=await submitEvidence(db,author,{id:e.id,version:e.version});
 assert.deepEqual(e.reviewFields,[]);assert.equal(e.review_note,'');
 e=await reviewEvidence(db,admin,{id:e.id,version:e.version,decision:'published',note:'Confirmed the source and context.'});
 const published=(await publishedEvidence(db,{personId:1}))[0];
 assert.ok(!JSON.stringify(published).includes('reviewFields'));assert.ok(!JSON.stringify(published).includes('Confirmed the source'));
 assert.ok((await evidenceHistory(db,author,e.id)).some(h=>h.review_fields_json==='["location","account"]'));
});

test('duplicate HTTP actions share authorization and optimistic version checks',async t=>{
 const {db}=fixture(t),a=await pending(db),b=await pending(db,other);
 const handlers=createEvidenceHandlers({requireAdmin:async()=>({ok:true,session:admin}),getDb:()=>db});
 const post=body=>handlers.POST({request:new Request('https://site.test/api/admin/volunteer-evidence',{method:'POST',headers:{origin:'https://site.test','Content-Type':'application/json'},body:JSON.stringify(body)})});
 const res=await post({action:'linkDuplicate',id:a.id,version:a.version,targetId:b.id,targetVersion:b.version,note:'Same action at the same timestamp.'});
 assert.equal(res.status,200);const linked=await res.json();assert.equal(linked.duplicate_of,b.id);
 assert.equal((await post({action:'unlinkDuplicate',id:a.id,version:a.version,note:'A stale reviewer tab cannot undo this.'})).status,409);
 assert.equal((await post({action:'unlinkDuplicate',id:a.id,version:linked.version,note:'Review the separate agenda item.'})).status,200);
});


test('review migration preserves existing evidence and history and records new correction metadata',async t=>{
 const {db,sql}=fixture(t,{applyReviewWorkspace:false});await membership(db);
 sql.prepare("INSERT INTO volunteer_evidence(community_id,person_id,owner,request_key,status,draft_json,published_json,changed_by) VALUES(1,1,?,?,'published',?,?,?)").run(author.email,crypto.randomUUID(),JSON.stringify(complete),JSON.stringify(complete),admin.email);
 const before=sql.prepare('SELECT draft_json,published_json,version FROM volunteer_evidence').get();
 sql.exec(read('migrations/0058_evidence_review_workspace.sql'));
 const row=await getEvidence(db,author,1);
 assert.equal(row.draft_json,before.draft_json);assert.equal(row.published_json,before.published_json);assert.equal(row.version,before.version);
 assert.equal(row.duplicate_of,null);assert.deepEqual(row.reviewFields,[]);
 const oldHistory=await evidenceHistory(db,author,1);assert.equal(oldHistory.length,1);assert.equal(oldHistory[0].review_fields_json,'[]');
 let edit=await saveEvidence(db,author,{id:row.id,version:row.version,draft:complete});
 edit=await submitEvidence(db,author,{id:edit.id,version:edit.version});
 edit=await reviewEvidence(db,admin,{id:edit.id,version:edit.version,decision:'needs_changes',fields:['source'],note:'Add a more direct original source.'});
 const history=await evidenceHistory(db,author,1);assert.equal(history[0].review_fields_json,'["source"]');assert.equal(history.length,edit.version);
 assert.equal((await publishedEvidence(db,{personId:1})).length,1);
});
