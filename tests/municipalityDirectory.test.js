import assert from "node:assert/strict";
import test from "node:test";
import { countyDirectory, matchCountyTowns, townDirectoryPath } from "../src/lib/municipalityDirectory.js";

test("the directory lists all 234 incorporated municipalities once across ten counties", () => {
  const towns = countyDirectory.flatMap(county => county.towns);
  assert.equal(countyDirectory.length, 10);
  assert.equal(towns.length, 234);
  assert.equal(new Set(towns).size, 234);
});

test("town search returns matching links, with optional county filtering", () => {
  const find = (query, county) => countyDirectory.flatMap(row => matchCountyTowns(row, query, county));
  assert.deepEqual(find("LONDONDERRY"), ["Londonderry"]);
  assert.deepEqual(find("hart’s location"), ["Hart's Location"]);
  assert.deepEqual(find("dover", "hillsborough"), []);
  assert.deepEqual(find("dover", "strafford"), ["Dover"]);
  const coos = countyDirectory.find(county => county.slug === "coos");
  assert.deepEqual(find("Coös County"), coos.towns);
  assert.equal(townDirectoryPath("New London"), "/communities/towns/New%20London");
});
