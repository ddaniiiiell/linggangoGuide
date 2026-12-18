const test = require("node:test");
const assert = require("node:assert/strict");
const bosses = require("../bosses.js");
const crafts = require("../accessories.js");
const { modGuides, stageAfter, followedMilestones } = require("../mod-guides.js");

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

test("each mod guide has gameplay tips and reachable milestones in both rulesets", () => {
  assert.deepEqual(modGuides.map(mod => mod.id), ["ae2", "mekanism", "goety", "ars"]);
  for (const guide of modGuides) {
    assert.ok(guide.tips.length >= 2 && guide.tips.every(([title, tip]) => title && tip));
    for (const classic of [true, false]) {
      const gates = guide.steps.map(step => stageAfter(step, classic));
      assert.ok(gates.includes(null));
      assert.ok(gates.every(gate => gate === null || ids.includes(gate)));
    }
    assert.ok(guide.steps.every(step => step.title && step.tip));
  }
});

test("following Ars reflects the crossbow gate, the next book and undoing a victory", () => {
  const ars = modGuides.find(mod => mod.id === "ars");
  const before = followedMilestones(ars, ids, 2, false);
  const after = followedMilestones(ars, ids, 3, false);
  assert.equal(before.next, 3);
  assert.ok(before.upcoming.some(step => step.title.includes("crossbow")));
  assert.deepEqual(before.upcoming, after.available);
  assert.equal(after.next, 4);
  assert.ok(after.upcoming.some(step => step.title.includes("Mage’s Spell Book")));
  assert.equal(followedMilestones(ars, ids, 11, true).upcoming.length, 0);
  for (const classic of [false, true]) {
    assert.equal(followedMilestones(ars, ids, 0, classic).available.some(s => s.title.includes("Apparatus")), !classic);
  }
});

test("unlock history contains each reached milestone once, newest boss first, in both rulesets", () => {
  for (const guide of modGuides) {
    for (const classic of [false, true]) {
      for (let defeated = 0; defeated <= ids.length; defeated++) {
        const { history, latest, available, upcoming } = followedMilestones(guide, ids, defeated, classic);
        const expected = [];
        for (let tier = defeated; tier >= 0; tier--) {
          const bossId = tier ? ids[tier - 1] : null;
          const steps = guide.steps.filter(step => stageAfter(step, classic) === bossId);
          if (steps.length) expected.push([tier, steps]);
        }
        assert.deepEqual(history, expected, guide.name + " at " + defeated);
        assert.deepEqual(history[0], [latest, available]);
        const reached = history.flatMap(([, steps]) => steps);
        assert.equal(new Set(reached).size, reached.length);
        assert.ok(upcoming.every(step => !reached.includes(step)));
      }
    }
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
