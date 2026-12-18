const test = require("node:test");
const assert = require("node:assert/strict");
const crafts = require("../accessories.js");
const plans = new Map(require("../gear-plans.js").map(plan => [plan.name, plan]));
const { accessorySlotLabel, compareAccessorySlots } = require("../accessory-slots.js");
const hunts = require("../hunts.js");
const bossIds = require("../bosses.js").map(boss => boss.id);
const compare = names => compareAccessorySlots(names.map(name => plans.get(name)));

test("every ranked accessory has a slot and Armageddon uses its own pool", () => {
  for (const [, name] of crafts) assert.ok(accessorySlotLabel(plans.get(name)), name);
  assert.equal(plans.get("Life Necklace").slot, "accessory");
  assert.equal(plans.get("Pygmy Necklace").slot, "necklace");
  assert.equal(plans.get("Whipping Gloves").slot, "hands");
});

test("two slot groups share only one spare Curio slot", () => {
  const necklaces = ["Pygmy Necklace", "Ember Locket", "Beastmaster’s Necklace"];
  assert.equal(compare(necklaces.slice(0, 2)).overflow, 0);
  assert.deepEqual([compare(necklaces).overflow, compare(necklaces).swaps], [1, 0]);
  const { rows, swaps } = compare([...necklaces, "Necro Crown", "Abyss Crown"]);
  assert.equal(swaps, 1);
  assert.equal(rows.filter(group => group.overflow === 1).length, 2);
});

test("flexible cape positions, carried totems and servant gear save wearable slots", () => {
  const { rows, overflow, alternatives } = compare(["Necro Cape", "Nameless Cape", "Totem of Souls", "Totem of Roots", "Soul Healer", "Copper Battery"]);
  assert.equal(overflow, 0);
  assert.equal(rows.find(row => row.label === "Back or Body").count, 2);
  assert.deepEqual(rows.find(row => row.label === "Charm").names, ["Copper Battery"]);
  assert.deepEqual(alternatives.map(a => a.placement), ["hotbar", "hotbar", "bound illager"]);
});

test("a spare Curio slot cannot equip a second whistle and the slot count uses one whistle", () => {
  const result = compare(["War Whistle", "Copper Whistle", "Lead Bell", "Necromantic Scroll", "Papyrus Scarab", "Copper Battery", "Minion Metronome"]);
  assert.equal(result.swaps, 1);
  assert.equal(result.overflow, 0);
  assert.equal(result.rows[0].spaces, 6);
  assert.deepEqual(result.conflicts, [["whistle", ["War Whistle", "Copper Whistle"]]]);
});

test("every optional hunt has a unique route and links to existing reward checklists", () => {
  assert.equal(new Set(hunts.map(hunt => hunt.id)).size, hunts.length);
  for (const hunt of hunts) {
    assert.ok(bossIds.includes(hunt.scoutAfter) && hunt.when && hunt.find && hunt.collect);
    for (const name of hunt.rewards) assert.ok(plans.has(name), name);
  }
  const gloves = plans.get("Whipping Gloves");
  assert.ok(hunts.find(hunt => hunt.id === "trial-guardian").rewards.includes(gloves.name));
  assert.ok(gloves.needs.includes("1 × Guardian’s Hand"));
});
