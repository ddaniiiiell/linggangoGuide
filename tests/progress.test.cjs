const test = require("node:test");
const assert = require("node:assert/strict");
const JourneyProgress = require("../progress.js");

const ids = ["kit", "remote", "iron-colossus", "coin", "goblin-lord"];

test("neither a locked boss nor an unknown step can be checked", () => {
  const run = new JourneyProgress(ids);
  for (const id of [...ids.slice(1), "other"]) {
    assert.equal(run.setChecked(id, true), false);
  }
  assert.deepEqual(run.snapshot(), []);
});

test("each check unlocks exactly one step and repeating it is harmless", () => {
  const run = new JourneyProgress(ids);
  for (const [i, id] of ids.entries()) {
    assert.equal(run.setChecked(id, true), true);
    assert.equal(run.setChecked(id, true), false);
    assert.deepEqual(run.snapshot(), ids.slice(0, i + 1));
  }
  assert.deepEqual(new JourneyProgress(ids, run.snapshot()).snapshot(), ids);
});

test("undo cannot leave a dependent step checked", () => {
  const run = new JourneyProgress(ids, ids);
  assert.equal(run.setChecked("iron-colossus", false), false);
  for (const id of [...ids].reverse()) assert.equal(run.setChecked(id, false), true);
  assert.equal(run.setChecked("goblin-lord", true), false);
  assert.deepEqual(run.snapshot(), []);
});

test("saved progress stops at the first missing or invalid prerequisite", () => {
  for (const invalid of [null, {}, "coin", ["goblin-lord"]]) {
    assert.deepEqual(new JourneyProgress(ids, invalid).snapshot(), []);
  }
  for (const invalid of ["coin", "kit", "retired-step"]) {
    assert.deepEqual(new JourneyProgress(ids, ["kit", invalid, "goblin-lord"]).snapshot(), ["kit"]);
  }
});
