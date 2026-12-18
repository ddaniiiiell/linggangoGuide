const test = require("node:test");
const assert = require("node:assert/strict");
const bosses = require("../bosses.js");
const { summonRoutesFor } = require("../summon-routes.js");

function routes(id) {
  return summonRoutesFor(bosses.find(boss => boss.id === id));
}

test("each token offers its own Linggango 6.6.9 routes and defaults to its journal recipe", () => {
  for (const boss of bosses) {
    const options = summonRoutesFor(boss);
    assert.equal(options.length, boss.souls ? 6 : 1, boss.name);
    assert.equal(new Set(options.map(route => route.id)).size, options.length, boss.name);
    assert.equal(options[0].id, boss.souls ? "boss-soul" : "standard");
    assert.deepEqual(options[0].materials, boss.materials);
    for (const option of options) {
      assert.ok(option.label && option.materials.length, boss.name);
      assert.ok(option.materials.every(([name, source]) => name && source));
    }
  }
});

test("Eldorath's Inscriber replaces the entire soul recipe with two processors and an emerald", () => {
  const route = routes("eldorath").find(option => option.id === "ae2:inscriber");
  assert.deepEqual(route.materials.map(([name]) => name), [
    "1 × Logic Processor", "1 × Emerald", "1 × Calculation Processor",
  ]);
});

test("the Strange Coin has separate soul and Inferium lists with the same metals", () => {
  const [soul, inferium] = routes("goblin-lord");
  assert.ok(soul.materials.some(([name]) => name === "1 Boss Soul"));
  assert.deepEqual(inferium.materials.map(([name]) => name), [
    "4 × Gold Ingot", "1 × Colossal Iron Ingot", "1 × Inferium Ingot",
  ]);
});

test("routes preserve fluid units and distinguish stored Will from Will spent", () => {
  const skull = routes("zoranth-forgotten");
  const chamber = skull.find(route => route.id === "mekanism:reaction");
  assert.ok(chamber.materials.some(([name]) => name === "1,000 mB Lava"));
  assert.ok(chamber.materials.some(([name]) => name === "100 mB Sulfuric Acid"));
  const forge = skull.find(route => route.id === "bloodmagic:soulforge");
  assert.match(forge.note, /at least 400 Demon Will/);
  assert.match(forge.note, /spends 100/);
});
