import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {getPeopleDirectory,parsePeopleFilters} from '../src/lib/peopleDirectory.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
function fixture(t){
 const sql=new DatabaseSync(':memory:');t.after(()=>sql.close());sql.exec('PRAGMA foreign_keys=ON');
 sql.exec(read('migrations/0003_unified_people.sql').split('-- Current legislators become people first')[0]);
 sql.exec('ALTER TABLE d1_people ADD COLUMN name_aliases TEXT; ALTER TABLE d1_people ADD COLUMN online_testimony_alignment_pct REAL;');
 for(const f of ['0045_add_person_profile_bio','0048_local_government_roles','0049_local_directory_metadata'])sql.exec(read(`migrations/${f}.sql`));
 sql.exec(`INSERT INTO d1_people(id,display_name,slug,is_current_legislator,is_2026_candidate,name_aliases,online_testimony_alignment_pct) VALUES
 (1,'Alex Shared','alex-shared',1,1,'A. Shared',80),(2,'Bea Board','bea-board',0,0,NULL,NULL),(3,'Casey Former','casey-former',0,0,NULL,NULL),(4,'Devin State','devin-state',1,0,NULL,20),(5,'Eli Candidate','eli-candidate',0,1,NULL,NULL),(6,'Francis No Roles','francis',0,0,NULL,NULL);
 INSERT INTO d1_person_legislator_roles(person_id,legislativebody,countycode,district,towns_represented,active,session_year) VALUES(1,'H','08','16','Londonderry',1,2026),(1,'H','08','16','Londonderry',1,2024),(4,'S','08','14','Londonderry',1,2026);
 INSERT INTO d1_person_candidate_roles(person_id,filer_entity_number,office,county,district,election_year,status) VALUES(1,'A','State Representative','Rockingham','16',2026,'active'),(4,'D','State Senator','Rockingham','14',2024,'inactive'),(5,'E','State Senator','Rockingham','14',2026,'active');
 INSERT INTO d1_person_local_office_roles(person_id,office_id,status,entry_method,term_kind,source_url,service_end) VALUES(1,1,'current','elected','full','https://example.org',NULL),(2,2,'current','elected','full','https://example.org',NULL),(3,2,'former','appointed','unexpired','https://example.org','2025-03-01');
 INSERT INTO local_elections(id,governing_body_id,slug,name,election_date,election_type,source_url) VALUES(1,1,'past-council','Council election','2026-03-10','regular','https://example.org'),(2,2,'upcoming-board','Board election','2027-03-09','regular','https://example.org'),(3,2,'past-board','Board election','2026-03-10','regular','https://example.org');
 INSERT INTO local_election_contests(id,governing_body_id,election_id,office_id,slug,name,seats_available,term_kind,source_url) VALUES(1,1,1,1,'council','Council',2,'full','https://example.org'),(2,2,2,2,'board','Board',2,'full','https://example.org'),(3,2,3,2,'board','Board',2,'full','https://example.org');
 INSERT INTO d1_person_local_candidate_roles(person_id,contest_id,status,source_url) VALUES(1,1,'not_elected','https://example.org'),(2,2,'filed','https://example.org'),(3,3,'filed','https://example.org');`);
 const db={prepare(query){let args=[];return{bind(...a){args=a;return this;},async first(){return sql.prepare(query).get(...args)||null;},async all(){return{results:sql.prepare(query).all(...args)};}};}};
 return{db,sql};
}
const options={today:'2026-11-30'};
const ids=result=>result.people.map(p=>p.id);
test('directory returns one canonical person with every state and local role attached',async t=>{
 const {db}=fixture(t),r=await getPeopleDirectory(db,{},options);assert.equal(r.total,5);assert.deepEqual(ids(r),[1,2,3,4,5]);
 const alex=r.people[0];assert.equal(alex.slug,'alex-shared');assert.equal(alex.roles.length,5);assert.equal(alex.hasCurrentStateOffice,true);assert.ok(alex.roleLabels.some(x=>x.includes('Town Councilor')));assert.ok(alex.roleLabels.some(x=>x.includes('State Representative')));assert.ok(alex.roleLabels.some(x=>x.includes('Past candidate')));
});
test('level, kind, status, body and location must match the same role',async t=>{
 const {db}=fixture(t);
 assert.deepEqual(ids(await getPeopleDirectory(db,{level:'local',role:'candidate',status:'current'},options)),[2]);
 assert.deepEqual(ids(await getPeopleDirectory(db,{level:'local',role:'official',body:'school-board',status:'current',town:'Londonderry',county:'Rockingham'},options)),[2]);
 assert.deepEqual(ids(await getPeopleDirectory(db,{level:'state',role:'official',status:'current'},options)),[1,4]);
 assert.deepEqual(ids(await getPeopleDirectory(db,{level:'state',role:'candidate',status:'current'},options)),[1,5]);
 assert.equal((await getPeopleDirectory(db,{level:'local',body:'house'},options)).total,0);
});
test('past candidacies stay discoverable and old filed elections do not become upcoming',async t=>{
 const {db}=fixture(t);const r=await getPeopleDirectory(db,{level:'local',role:'candidate',status:'history'},options);
 assert.deepEqual(ids(r),[1,3]);assert.ok(r.people[1].roleLabels.some(x=>x.includes('Past candidate')&&x.includes('March 10, 2026')));
 const advanced=await getPeopleDirectory(db,{level:'local',role:'candidate',status:'current'},{today:'2027-03-10'});assert.equal(advanced.total,0);
});
test('search matches aliases and local role context, escapes wildcards and keeps one profile',async t=>{
 const {db}=fixture(t);
 assert.deepEqual(ids(await getPeopleDirectory(db,{q:'A. Shared'},options)),[1]);
 assert.deepEqual(ids(await getPeopleDirectory(db,{q:'School Board',level:'local'},options)),[2,3]);
 assert.deepEqual(ids(await getPeopleDirectory(db,{q:'Londonderry',level:'local'},options)),[1,2,3]);
 assert.equal((await getPeopleDirectory(db,{q:'%'},options)).total,0);
 assert.equal((await getPeopleDirectory(db,{q:"' OR 1=1 --"},options)).total,0);
});
test('pagination counts people, preserves all their roles and clamps pages',async t=>{
 const {db}=fixture(t);const a=await getPeopleDirectory(db,{}, {...options,limit:2}),b=await getPeopleDirectory(db,{page:2},{...options,limit:2}),c=await getPeopleDirectory(db,{page:999},{...options,limit:2});
 assert.equal(a.total,5);assert.equal(a.pages,3);assert.deepEqual([...ids(a),...ids(b),...ids(c)],[1,2,3,4,5]);assert.equal(c.page,3);assert.equal(a.people[0].roles.length,5);
 const high=await getPeopleDirectory(db,{sort:'grade:desc'},options);assert.deepEqual(ids(high).slice(0,2),[1,4]);
 const low=await getPeopleDirectory(db,{sort:'grade:asc'},options);assert.deepEqual(ids(low).slice(0,2),[4,1]);
});
test('URL parsing preserves old directory parameters and bounds query inputs',()=>{
 const f=parsePeopleFilters(new URLSearchParams('name=Bob+Slater&body=house&town=Londonderry&level=bad&role=drop&sort=DROP&page=-1'));
 assert.equal(f.q,'Bob Slater');assert.equal(f.body,'house');assert.equal(f.level,'');assert.equal(f.role,'');assert.equal(f.sort,'name:asc');assert.equal(f.page,1);
 assert.equal(parsePeopleFilters(new URLSearchParams({q:'x'.repeat(200)})).q.length,120);
});
