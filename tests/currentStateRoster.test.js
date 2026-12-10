import { DatabaseSync } from "node:sqlite";
import assert from "node:assert/strict";
import test from "node:test";
import { currentStateRosterSql } from "../src/lib/currentStateRoster.js";
import { parseRepresentative } from "../src/lib/schemas.js";

test("first-term legislators stay searchable without General Court identifiers", () => {
  const parsed = parseRepresentative({
    id: "first-term", personId: 3, slug: "first-term", personid: null, employeeno: null,
    name: "First Term", chamber: "Senate", body: "S", district: "2", countycode: null,
  });
  assert.equal(parsed.name, "First Term");
  assert.equal(parsed.slug, "first-term");
  assert.equal(parsed.personId, 3);
  assert.equal(parsed.personid, undefined);
  assert.equal(parsed.employeeno, undefined);
});

test("the current roster trusts role membership and geography, not the legacy active list", () => {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE d1_people (id INTEGER PRIMARY KEY, gc_personid INTEGER, employeeno INTEGER,
      firstname TEXT, lastname TEXT, middlename TEXT, display_name TEXT, party TEXT, email TEXT, is_free_stater INTEGER);
    CREATE TABLE d1_legislators (personid INTEGER PRIMARY KEY, active INTEGER, district TEXT, city TEXT,
      firstname TEXT, lastname TEXT, middlename TEXT, party TEXT, emailaddress TEXT, address TEXT,
      address2 TEXT, zipcode TEXT, database_name TEXT, preferred_vote_alignment_pct REAL, is_free_stater INTEGER);
    CREATE TABLE d1_person_legislator_roles (id INTEGER PRIMARY KEY, person_id INTEGER, gc_personid INTEGER,
      employeeno INTEGER, legislativebody TEXT, countycode TEXT, district TEXT, seatno TEXT,
      session_year INTEGER, active INTEGER, towns_represented TEXT);
    INSERT INTO d1_people (id,gc_personid,display_name,party) VALUES
      (1,101,'Returning','Democratic'),(2,102,'Outgoing','Republican'),
      (3,NULL,'First term','Independent'),(4,104,'Inactive latest','Democratic'),(5,105,'Legacy only','Democratic');
    INSERT INTO d1_legislators (personid,active,district,party,emailaddress) VALUES
      (101,0,'1','Republican','returning@example.com'),(102,1,'2','Republican',NULL),
      (104,1,'4','Democratic',NULL),(105,1,'5','Democratic',NULL);
    INSERT INTO d1_person_legislator_roles VALUES
      (1,1,101,11,'S',NULL,'1',NULL,2026,1,NULL),
      (2,1,101,11,'H','04','3',NULL,2027,1,'Berlin'),
      (3,2,102,12,'S',NULL,'2',NULL,2026,0,NULL),
      (4,3,NULL,NULL,'S',NULL,'2',NULL,2027,1,'Cornish'),
      (5,4,104,14,'H','04','4',NULL,2026,1,NULL),
      (6,4,104,14,'H','04','4',NULL,2027,0,NULL);
  `);
  const rows = db.prepare(`SELECT person_id, personid, legislativebody, district, countycode, name, party, emailaddress, city
    FROM (${currentStateRosterSql}) ORDER BY person_id`).all().map((row) => Object.values(row));
  assert.deepEqual(rows, [
    [1, 101, "H", "3", "04", "Returning", "Democratic", "returning@example.com", "Berlin"],
    [3, null, "S", "2", null, "First term", "Independent", "", "Cornish"],
  ]);
});
