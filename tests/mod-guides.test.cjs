const test = require("node:test");
const assert = require("node:assert/strict");
const bosses = require("../bosses.js");
const crafts = require("../accessories.js");
const { modGuides, stageAfter } = require("../mod-guides.js");

const ids = bosses.map(boss => boss.id);
const ae2 = modGuides.find(mod => mod.id === "ae2");

test("every boss has ranked craft options and every craft has a valid material milestone", () => {
  assert.ok(crafts.some(([after]) => after === null));
  const names = new Set();
  for (const id of ids) assert.ok(crafts.some(([after]) => after === id), id);
  for (const [after, name, reason] of crafts) {
    assert.ok(after === null || ids.includes(after), name);
    assert.ok(name && reason);
    assert.ok(!names.has(name), name);
    names.add(name);
  }
});

test("all three mod guides link to reachable boss milestones in both rulesets", () => {
  assert.deepEqual(modGuides.map(mod => mod.id), ["ae2", "mekanism", "goety"]);
  for (const guide of modGuides) {
    for (const classic of [true, false]) {
      const gates = guide.steps.map(step => stageAfter(step, classic));
      assert.ok(gates.includes(null));
      assert.ok(gates.every(gate => gate === null || ids.includes(gate)));
    }
    assert.ok(guide.steps.every(step => step.title && step.tip));
  }
});

test("AE2 storage and autocrafting are available before any boss on Standard", () => {
  const upgrades = ae2.steps.filter(step => step.classicAfter);
  assert.deepEqual(upgrades.map(step => stageAfter(step, false)), [null, null, null]);
  assert.deepEqual(upgrades.map(step => stageAfter(step, true)), ["eldorath", "zoranth-forgotten", "elvenite-paladin"]);
});

test("changing rules only moves milestones with a Classic requirement", () => {
  for (const guide of modGuides) {
    for (const step of guide.steps.filter(step => !step.classicAfter)) {
      assert.equal(stageAfter(step, true), stageAfter(step, false));
    }
  }
});
