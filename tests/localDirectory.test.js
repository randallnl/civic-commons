import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { getLocalDirectory, getLocalPersonProfile, localCandidateGroup, localDateLabel, searchLocalPeople } from "../src/lib/localDirectory.js";
import { findLocalPersonMatches, saveLocalPerson } from "../src/lib/localPeople.js";
import { mergePeopleSearchResults } from "../src/lib/siteSearch.js";
import { existingPeople } from "../scripts/build_londonderry_directory_seed.mjs";
import { getTownLocalCommunity, legacyLocalDestination, localCommunityPath, communityDecisionsPath, townCommunityPath } from "../src/lib/communityAccountability.js";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
function fixture(t, seed = true, beforeMetadata = () => {}) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  sqlite.exec("PRAGMA foreign_keys=ON");
  sqlite.exec(read("migrations/0003_unified_people.sql").split("-- Current legislators become people first")[0]);
  sqlite.exec("ALTER TABLE d1_people ADD COLUMN name_aliases TEXT;");
  sqlite.exec(read("migrations/0045_add_person_profile_bio.sql"));
  sqlite.exec(read("migrations/0048_local_government_roles.sql"));
  for (const [name, p] of Object.entries(existingPeople)) {
    sqlite.prepare("INSERT INTO d1_people(id,display_name,slug,gc_personid,firstname,lastname,email,profile_bio) VALUES(?,?,?,?,?,?,?,?)")
      .run(p.id,name,p.slug,p.id,name.split(' ')[0],name.split(' ').at(-1),"state@example.org","Existing biography");
    sqlite.prepare("INSERT INTO d1_person_legislator_roles(person_id,gc_personid,legislativebody,district) VALUES(?,?,'H','16')").run(p.id,p.id);
  }
  beforeMetadata(sqlite);
  sqlite.exec(read("migrations/0049_local_directory_metadata.sql"));
  if(seed) sqlite.exec(read("migrations/0050_londonderry_directory_seed.sql"));
  const db = {
    prepare(sql) {
      let args = [];
      return { bind(...values) { args=values;return this; }, async first() { return sqlite.prepare(sql).get(...args) || null; }, async all() { return {results:sqlite.prepare(sql).all(...args)}; } };
    },
    async batch(statements) { const rows=[];for(const stmt of statements)rows.push(await stmt.all());return rows; },
  };
  return { sqlite, db };
}

test('existing town names resolve local roles without duplicating communities or people', async t => {
  const { sqlite, db } = fixture(t);
  const peopleBefore = sqlite.prepare('SELECT count(*) n FROM d1_people').get().n;
  const community = await getTownLocalCommunity(db, ' londonderry ');
  assert.equal(community.slug, 'londonderry-nh');
  const directory = await getLocalDirectory(db, community.slug, '2026-12-01');
  assert.equal(directory.officeRoles.length, 10);
  assert.equal(directory.candidateRoles.length, 7);
  assert.equal(await getTownLocalCommunity(db, 'Concord'), null);
  assert.equal(await getTownLocalCommunity(db, "Londonderry' OR 1=1 --"), null);
  assert.equal(sqlite.prepare('SELECT count(*) n FROM d1_people').get().n, peopleBefore);
});

test('legacy local links preserve filters and decision IDs on the town community routes', async t => {
  const { db } = fixture(t);
  assert.equal(await legacyLocalDestination(db, 'londonderry-nh', '?body=school-board&view=history&q=Ron+Dunn'), '/communities/towns/Londonderry?body=school-board&view=history&q=Ron+Dunn#local-government');
  assert.equal(await legacyLocalDestination(db, 'londonderry-nh', '?person=42&before=8', ''), '/communities/towns/Londonderry/decisions?person=42&before=8');
  assert.equal(await legacyLocalDestination(db, 'londonderry-nh', '?source=shared', '12'), '/communities/towns/Londonderry/decisions/12?source=shared');
  assert.equal(await legacyLocalDestination(db, 'missing'), null);
  assert.equal(await legacyLocalDestination(db, 'londonderry-nh', '', '../../admin'), null);
});

test('community links use recorded town names and safely encode path segments', () => {
  assert.equal(localCommunityPath({ communityName:'Londonderry', communitySlug:'londonderry-nh' }), '/communities/towns/Londonderry#local-government');
  assert.equal(communityDecisionsPath('New London'), '/communities/towns/New%20London/decisions');
  assert.equal(townCommunityPath('//example.org'), '/communities/towns/%2F%2Fexample.org');
});

test("pilot seed reuses four canonical identities and supplies ten officials and seven historical candidacies", async t => {
  const {sqlite,db}=fixture(t);
  const directory=await getLocalDirectory(db,"londonderry-nh","2026-11-30");
  assert.deepEqual(directory.bodies.map(b=>[b.name,b.current.length,b.candidates.length,b.history.length]),[["Town Council",5,0,4],["School Board",5,0,3]]);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM d1_people").get().n,13);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM d1_person_legislator_roles").get().n,4);
  for(const [name,p] of Object.entries(existingPeople)) {
    const row=sqlite.prepare("SELECT display_name,slug,email,profile_bio FROM d1_people WHERE id=?").get(p.id);
    assert.equal(row.display_name,name);assert.equal(row.slug,p.slug);assert.equal(row.email,"state@example.org");assert.equal(row.profile_bio,"Existing biography");
  }
  sqlite.exec(read("migrations/0050_londonderry_directory_seed.sql"));
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM d1_people").get().n,13);
  assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM d1_person_local_office_roles").get().n,10);
  assert.deepEqual(sqlite.prepare("PRAGMA foreign_key_check").all(),[]);
});

test("month-only terms and unknown service dates are retained without manufactured dates", async t => {
  const {db,sqlite}=fixture(t);
  const profile=await getLocalPersonProfile(db,"bob-slater");
  assert.equal(profile.localOfficeRoles[0].serviceStart,null);
  assert.equal(profile.localOfficeRoles[0].termEnd,null);
  assert.equal(profile.localOfficeRoles[0].termEndMonth,"2029-03");
  assert.equal(localDateLabel(profile.localOfficeRoles[0].termEndMonth),"March 2029");
  assert.equal(profile.person.profileVerifiedOn,"2026-11-30");
  assert.throws(()=>sqlite.exec("UPDATE d1_person_local_office_roles SET term_end_month='2029-13'"),/constraint failed/);
  assert.equal(profile.localCandidateRoles[0].votesReceived,3156);
});

test("candidacy grouping uses election date as well as status", () => {
  assert.equal(localCandidateGroup({electionDate:"2026-03-10",status:"filed"},"2026-11-30"),"history");
  assert.equal(localCandidateGroup({electionDate:"2027-03-09",status:"filed"},"2026-11-30"),"candidates");
  assert.equal(localCandidateGroup({electionDate:"2027-03-09",status:"withdrawn"},"2026-11-30"),"history");
});

test("local search finds name, body, and community without duplicating state people", async t => {
  const {db}=fixture(t);
  const local=await searchLocalPeople(db,"Ron Dunn","2026-11-30");
  assert.equal(local.length,1);assert.equal(local[0].isLocalOfficial,true);assert.equal(local[0].isLocalCandidate,false);
  const merged=mergePeopleSearchResults([{slug:"ron-dunn-10693",name:"Ron Dunn"}],[],"Ron Dunn",local);
  assert.equal(merged.length,1);assert.equal(merged[0].isLegislator,true);assert.equal(merged[0].localRoles.length,2);
  assert.equal((await searchLocalPeople(db,"School Board")).length,6);
  assert.equal((await searchLocalPeople(db,"Londonderry")).length,13);
});

const profileInput = overrides => ({displayName:"Example Local Person",firstName:"Example",lastName:"Person",searchedName:"Example Local Person",sourceUrl:"https://example.org/roster",verifiedOn:"2026-11-30",...overrides});
test("metadata migration preserves preexisting office role IDs, dates, and sources", t => {
  const {sqlite}=fixture(t,false,db=>db.exec(`INSERT INTO d1_person_local_office_roles
    (id,person_id,office_id,status,entry_method,term_kind,service_start,term_end,source_url,source_note)
    VALUES(42,257,1,'current','elected','full','2026-03-16','2029-03-15','https://example.org/roster','Original evidence');`));
  const role=sqlite.prepare("SELECT * FROM d1_person_local_office_roles WHERE id=42").get();
  assert.equal(role.person_id,257);assert.equal(role.service_start,"2026-03-16");assert.equal(role.term_end,"2029-03-15");
  assert.equal(role.source_note,"Original evidence");assert.equal(role.verified_on,null);
  assert.deepEqual(sqlite.prepare("PRAGMA foreign_key_check").all(),[]);
});

test("intake requires searching, detects aliases and existing state people, and requires an explanation for distinct identities", async t => {
  const {db,sqlite}=fixture(t);
  sqlite.prepare("UPDATE d1_people SET name_aliases='Ronald Dunn' WHERE id=257").run();
  assert.equal((await findLocalPersonMatches(db,"Ronald Dunn"))[0].id,257);
  await assert.rejects(saveLocalPerson(db,profileInput({searchedName:""})),/Search/);
  await assert.rejects(saveLocalPerson(db,profileInput({displayName:"Ronald Dunn",searchedName:"Ronald Dunn"})),{status:409});
  const person=await saveLocalPerson(db,profileInput());
  assert.equal(person.displayName,"Example Local Person");
  await assert.rejects(saveLocalPerson(db,profileInput()),{status:409});
  const distinct=await saveLocalPerson(db,profileInput({distinctPersonReason:"Different individual confirmed against official school roster."}));
  assert.notEqual(distinct.id,person.id);
  assert.notEqual(distinct.slug,person.slug);
});

test("profile edits preserve identity, state roles, and canonical links", async t => {
  const {db,sqlite}=fixture(t);
  const updated=await saveLocalPerson(db,profileInput({personId:257,displayName:"Ron Dunn",firstName:"Ron",lastName:"Dunn",bio:"Sourced biography.",bioSourceUrl:"https://example.org/bio"}));
  assert.equal(updated.id,257);assert.equal(updated.slug,"ron-dunn-10693");
  assert.equal(sqlite.prepare("SELECT gc_personid FROM d1_people WHERE id=257").get().gc_personid,257);
  assert.equal((await getLocalPersonProfile(db,updated.slug)).stateElectedRoles.length,1);
  await assert.rejects(saveLocalPerson(db,profileInput({bio:"Unsourced biography"})),/source for the biography/);
});

test("verification dates are not auto-refreshed on public reads", async t => {
  const {db}=fixture(t);
  const before=await getLocalPersonProfile(db,"bob-slater");
  await getLocalDirectory(db);await searchLocalPeople(db,"Bob");
  const after=await getLocalPersonProfile(db,"bob-slater");
  assert.equal(before.person.profileVerifiedOn,after.person.profileVerifiedOn);
  assert.equal(before.localOfficeRoles[0].verifiedOn,after.localOfficeRoles[0].verifiedOn);
});
