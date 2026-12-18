const test = require("node:test");
const assert = require("node:assert/strict");
const JourneyProgress = require("../progress.js");

const bosses = require("../bosses.js");
const ids = bosses.map(boss => boss.id);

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
  assert.equal(run.setChecked("nyxaris", true), false);
  assert.deepEqual(run.snapshot(), []);
});

test("saved progress stops at the first missing or invalid prerequisite", () => {
  for (const invalid of [null, {}, "coin", ["nyxaris"]]) {
    assert.deepEqual(new JourneyProgress(ids, invalid).snapshot(), []);
  }
  for (const invalid of ["nyxaris", "iron-colossus", "retired-step"]) {
    assert.deepEqual(new JourneyProgress(ids, ["iron-colossus", invalid, "nyxaris"]).snapshot(), ["iron-colossus"]);
  }
});

test("migrates only confirmed boss defeats from the opening checklist", () => {
  const opening = ["puppeteer", "flint-axe", "stone-tools", "iron-remote",
    "iron-colossus", "colossal-ingot", "strange-coin", "goblin-lord"];
  for (let n = 0; n <= opening.length; n++) {
    const migrated = JourneyProgress.fromOpeningChecklist(ids, opening.slice(0, n));
    assert.deepEqual(migrated.snapshot(), ids.slice(0, n === 8 ? 2 : n >= 5 ? 1 : 0));
  }
  assert.deepEqual(JourneyProgress.fromOpeningChecklist(ids, ["goblin-lord"]).snapshot(), []);
});

test("each of the eleven acts has one reachable entry with all three guide sections", () => {
  assert.equal(ids.length, 11);
  assert.equal(new Set(ids).size, 11);
  for (const boss of bosses) {
    assert.ok(boss.summon && boss.unlock && boss.icon);
    assert.ok(boss.materials.length && boss.materials.every(([item, source]) => item && source));
    assert.ok(boss.gear.length >= 2 && boss.gear.every(([item, reason]) => item && reason));
  }
});

test("the eight soul recipes compare every eligible fight and identify the pick in the material list", () => {
  const options = bosses.filter(boss => boss.souls);
  assert.equal(options.length, 8);
  const names = options.flatMap(boss => boss.souls.options.map(([name]) => name));
  assert.equal(names.length, 33);
  assert.equal(new Set(names).size, 33);
  for (const boss of options) {
    const [pick] = boss.souls.options[0];
    assert.ok(boss.materials.some(([item, source]) => item.includes("Boss Soul") && source.includes(pick)), boss.name);
  }
});

test("each act offers staff advice and only the nine staff unlock tiers offer a comparison", () => {
  const counts = [1, 2, 2, 4, 4, 1, 1, 0, 1, 4, 0];
  for (const [i, boss] of bosses.entries()) {
    assert.ok(boss.staffAdvice, boss.name);
    assert.equal(boss.staffs?.length ?? 0, counts[i], boss.name);
  }
});
