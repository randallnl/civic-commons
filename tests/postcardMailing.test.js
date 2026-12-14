import assert from "node:assert/strict";
import test from "node:test";
import { officialPostcardMailing, parseSenateMailingDirectory, verifiedSenateOffices } from "../src/lib/postcardMailing.js";

const card = (number, name, address, email = "") => `<div class="card">
  <h5 class="card-header">District&nbsp;${number}&nbsp;-&nbsp;Senator&nbsp;${name}</h5>
  <div class="col-md-5 pb-2">${address}<br>603.555.0100<br>Staff: <a href="mailto:staff@gc.nh.gov">Staff name</a></div>
  <div class="col-md-5 pb-2"><a href="mailto:${email}">${email}</a></div>
</div>`;

const directory = parseSenateMailingDirectory([
  card(4, "Example Senator", "State House Annex, Room 228<br>25 Capitol Street&nbsp;Concord&nbsp;NH&nbsp;&nbsp;03301", "example.senator@gc.nh.gov"),
  card(21, "Rebecca Perkins Kwoka", "State House<br>Room 301<br>107 North State Street&nbsp;Concord&nbsp;NH&nbsp;&nbsp;03301"),
  card(9, "Invalid Listing", "State House<br>Room 106<br>15 Example Street&nbsp;Concord&nbsp;NH&nbsp;&nbsp;03301"),
].join(""));

test("Senate mail is matched by district and name or official member email", () => {
  const rep = { chamber: "Senate", raw_district: "04" };
  assert.deepEqual(officialPostcardMailing(rep, "Example Senator", directory)?.lines, [
    "Senator Example Senator", "State House Annex, Room 228", "25 Capitol Street", "Concord, NH 03301",
  ]);
  assert.ok(officialPostcardMailing({ ...rep, email: "Example.Senator@gc.nh.gov" }, "Example Alias", directory));
  assert.equal(officialPostcardMailing({ ...rep, email: "staff@gc.nh.gov" }, "Someone Else", directory), null);
  assert.equal(officialPostcardMailing({ ...rep, raw_district: 5 }, "Example Senator", directory), null);
  assert.equal(directory.has(9), false);
});

test("uses the official State House street without replacing the listed room", () => {
  assert.deepEqual(directory.get(21)?.lines, ["State House, Room 301", "107 North Main Street", "Concord, NH 03301"]);
});

test("House member mail uses the shared official address and ignores other address fields", () => {
  assert.deepEqual(officialPostcardMailing({ chamber: "House", address: "Do Not Use" }, "Example Name", directory)?.lines, [
    "Representative Example Name", "State House – House Member Mail", "107 North Main Street", "Concord, NH 03301",
  ]);
  assert.equal(officialPostcardMailing({ chamber: "Former Legislator" }, "Example Name", directory), null);
});

test("the verified Senate snapshot covers all districts and serves known names without making a network call", () => {
  assert.deepEqual([...verifiedSenateOffices.keys()], Array.from({length: 24}, (_, index) => index + 1));
  assert.deepEqual(officialPostcardMailing({ chamber: "Senate", raw_district: 20 }, "Pat Long")?.lines.slice(1), [
    "State House, Room 303A", "107 North Main Street", "Concord, NH 03301",
  ]);
  assert.equal(officialPostcardMailing({ chamber: "Senate", raw_district: 23 }, "William Gannon")?.lines[0], "Senator Bill Gannon");
  assert.equal(officialPostcardMailing({ chamber: "Senate", raw_district: 20 }, "Different Person"), null);
});
