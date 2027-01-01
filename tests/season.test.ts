import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getNewYear, getSeason } from "@/lib/season";

describe("seasonal theme dates", () => {
  it("switches Christmas → New Year → none on the right days", () => {
    assert.equal(getSeason(new Date(2026, 10, 30, 23, 59)), null);
    assert.equal(getSeason(new Date(2026, 11, 1)), "christmas");
    assert.equal(getSeason(new Date(2026, 11, 30, 23, 59)), "christmas");
    assert.equal(getSeason(new Date(2026, 11, 31)), "new-year");
    assert.equal(getSeason(new Date(2027, 0, 6, 23, 59)), "new-year");
    assert.equal(getSeason(new Date(2027, 0, 7)), null);
  });

  it("welcomes the same year on both sides of midnight", () => {
    assert.equal(getNewYear(new Date(2026, 11, 31)), 2027);
    assert.equal(getNewYear(new Date(2027, 0, 1)), 2027);
  });
});
