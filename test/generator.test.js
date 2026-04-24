import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { demoRequest, generateGuide } from "../src/generator.js";

describe("generateGuide", () => {
  it("generates a phone stand guide", () => {
    const guide = generateGuide(demoRequest("phone-stand"));
    assert.match(guide, /Build Guide: Cardboard phone stand/);
    assert.match(guide, /Fold-and-slot cardboard phone stand/);
    assert.match(guide, /Stability Test/);
  });

  it("generates a cable guide with safety limits", () => {
    const guide = generateGuide(demoRequest("cable-guide"));
    assert.match(guide, /Temporary under-desk cable guide/);
    assert.match(guide, /Do not use for hot, damaged, high-power/);
  });

  it("warns when a knife is part of the tool list", () => {
    const guide = generateGuide(demoRequest("phone-stand"));
    assert.match(guide, /Knife use detected/);
  });
});
