import assert from "node:assert/strict";
import test from "node:test";

import { communityImageUrl, countyImageUrl } from "../src/lib/communityImages.js";

test("Milford uses its town-specific community hero", () => {
  assert.equal(
    communityImageUrl({ name: "Milford", county: "Hillsborough" }),
    "/api/organization-assets/community/milford-nh-downtown-oval-73b9adcb.png",
  );
});

test("other towns continue to use their county hero", () => {
  assert.equal(
    communityImageUrl({ name: "Nashua", county: "Hillsborough" }),
    countyImageUrl("Hillsborough"),
  );
});
