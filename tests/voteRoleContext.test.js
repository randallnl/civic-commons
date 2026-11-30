import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { stateTermStart, stateTermLabel, groupStateVotes, canUsePersonGrade, groupLocalDecisionVotes, stateVoteInventory, chamberCode } from '../src/lib/voteRoleContext.js';
const profile={person:{isCurrentLegislator:1},stateElectedRoles:[{id:1,sessionYear:2026,legislativebody:'H',district:'16',active:1},{id:2,sessionYear:2024,legislativebody:'S',district:'8',active:1}]};
const votes=[{sessionyear:2026,legislativebody:'H'},{sessionyear:2025,legislativebody:'H'},{sessionyear:2024,legislativebody:'S'},{sessionyear:2022,legislativebody:'H'}];
test('biennia label the term without treating a session year as a service start',()=>{
 assert.equal(stateTermLabel(2026),'2025–2026 term');assert.equal(stateTermStart(2025),2025);assert.equal(stateTermStart('2025 OR 1=1'),null);assert.equal(stateTermStart(null),null);
});
test('state records follow their recorded chamber and term, not the current office',()=>{
 const g=groupStateVotes(profile,votes,votes);assert.equal(g.length,3);assert.equal(g[0].label,'State House · District 16 · 2025–2026 term');assert.equal(g[0].coverage,'2025, 2026 votes');assert.equal(g[0].current,true);assert.equal(g[0].votes.length,2);assert.equal(g[1].label,'State Senate · District 8 · 2023–2024 term');assert.equal(g[1].current,false);assert.equal(g[2].label,'State House · 2021–2022 term');
});
test('unknown years and conflicting districts are not assigned to the current district',()=>{
 const g=groupStateVotes({...profile,stateElectedRoles:[...profile.stateElectedRoles,{sessionYear:2025,legislativebody:'H',district:'10',active:1}]},[{legislativebody:'H'}]);assert.ok(!g[0].label.includes('District'));assert.equal(g.find(x=>!x.termStart).current,false);assert.equal(g.find(x=>!x.termStart).coverage,'Vote years not established');
});
test('a person-wide score is reused only when all vote records establish one role term',()=>{
 const g=groupStateVotes(profile,votes);assert.equal(canUsePersonGrade(votes,g[0]),false);assert.equal(canUsePersonGrade(votes.slice(0,2),g[0]),false);assert.equal(canUsePersonGrade(votes.slice(0,1),g[0]),true);assert.equal(canUsePersonGrade([],g[0]),false);assert.equal(canUsePersonGrade([{sessionyear:2026,legislativebody:'S'}],g[0]),false);
});
test('local votes honor appointments, early departures, and governing bodies',()=>{
 const base={governingBodyName:'Town Council',communityName:'Londonderry',governingBodyId:1};
 const p={localOfficeRoles:[{...base,id:1,status:'former',serviceStart:'2023-03-01',serviceEnd:'2026-03-10'},{...base,id:2,status:'current',serviceStart:'2026-03-11',termEndMonth:'2029-03',entryMethod:'appointed'}]};
 const g=groupLocalDecisionVotes(p,[{id:1,governingBodyId:1,meetingDate:'2026-03-09'},{id:2,governingBodyId:1,meetingDate:'2026-03-12'},{id:3,governingBodyId:2,bodyName:'School Board',meetingDate:'2026-03-12'}],'2026-11-30');
 assert.equal(g[0].role.id,2);assert.deepEqual(g[0].votes.map(v=>v.id),[2]);assert.deepEqual(g.find(x=>x.role?.id===1).votes.map(v=>v.id),[1]);assert.equal(g.find(x=>x.unconfirmed).votes[0].id,3);
});
test('overlapping incomplete local terms stay unassigned; month precision is preserved',()=>{
 const r={governingBodyName:'Town Council',communityName:'Londonderry',governingBodyId:1};
 const g=groupLocalDecisionVotes({localOfficeRoles:[{...r,id:1,status:'former'},{...r,id:2,status:'current',termEndMonth:'2029-03'}]},[{governingBodyId:1,bodyName:'Town Council',meetingDate:'2026-01-01'}]);
 assert.ok(g[0].label.includes('Term ends March 2029 · start not recorded'));assert.equal(g[0].votes.length,0);assert.equal(g.find(x=>x.unconfirmed).votes.length,1);
});
test('inventory reads all terms independently of the preview limit and isolates the person',async t=>{
 const sql=new DatabaseSync(':memory:');t.after(()=>sql.close());sql.exec(`CREATE TABLE d1_rollcallhistory(sessionyear INTEGER,legislativebody TEXT,employeenumber INTEGER); INSERT INTO d1_rollcallhistory VALUES(2026,'H',1),(2024,'S',1),(2026,'H',1),(2022,'H',2);`);
 const db={prepare:q=>({bind:(...args)=>({all:async()=>({results:sql.prepare(q).all(...args)})})})};assert.deepEqual((await stateVoteInventory(db,{employeeno:1})).map(r=>r.sessionyear),[2026,2024]);
});
test('vote API applies term and chamber scope before limiting records',async t=>{
 const source=readFileSync(new URL('../src/lib/nhCivicsApiWorker.js',import.meta.url),'utf8');
 const body=source.slice(source.indexOf('async function getVoteHistoryForRep('),source.indexOf('async function handlePhotoSync('));
 let query,args;const db={prepare:q=>{query=q;return {bind:(...a)=>{args=a;return {all:async()=>({results:[]})}}}}};
 const fn=new Function('stateTermStart','chamberCode','ensureVoteVisibilityOverridesTable','ensureGradeVoteSelectionOverrideTable','voteVisibilityCaseExpression',body+';return getVoteHistoryForRep;')(stateTermStart,chamberCode,async()=>{},async()=>{},()=>1);
 await fn({DB:db},7,1,{term:2024,body:'Senate'});
 const sql=new DatabaseSync(':memory:');t.after(()=>sql.close());sql.exec(`CREATE TABLE d1_rollcallhistory(employeenumber INTEGER,sessionyear INTEGER,legislativebody TEXT,votesequencenumber INTEGER); INSERT INTO d1_rollcallhistory VALUES(7,2026,'H',50),(7,2024,'S',20),(7,2024,'H',30),(8,2024,'S',40);`);
 const scopedWhere=query.match(/WHERE h.employeenumber = \?[\s\S]*?AND rs.votesequencenumber/)[0].replace(/AND rs.votesequencenumber$/,'');
 const rows=sql.prepare(`SELECT * FROM d1_rollcallhistory h ${scopedWhere} ORDER BY h.sessionyear DESC,h.votesequencenumber DESC LIMIT ?`).all(...args);
 assert.equal(rows.length,1);assert.equal(rows[0].legislativebody,'S');assert.equal(rows[0].sessionyear,2024);
});
test('alignment testimony never comes from a different session reusing the same bill number',()=>{
 const source=readFileSync(new URL('../src/lib/trackedBills.js',import.meta.url),'utf8');
 const body=source.slice(source.indexOf('function billSummaryForVote('),source.indexOf('function isDocumentedNonVote('));
 const lookup=new Function('normalizeBillCode',body+';return billSummaryForVote;')(s=>String(s).toUpperCase().replace(/\s/g,''));
 const old={sessionyear:2024,support_count:10},current={sessionyear:2026,support_count:100};
 const map=new Map([['HB1',current],['2024:HB1',old]]);
 assert.equal(lookup(map,{sessionyear:2024,condensedbillno:'HB1'}),old);
 assert.equal(lookup(new Map([['HB1',current]]),{sessionyear:2024,condensedbillno:'HB1'}),null);
 assert.equal(lookup(map,{sessionyear:2024,condensedbillno:'HB1',billSummary:current}),old);
});
