const test = require("node:test");
const assert = require("node:assert/strict");
const GearJournal = require("../gear-tracker.js");
const { sharedMaterials, reserveSharedMaterial } = require("../materials.js");

function makeJournal(store = new Map()) {
  const plans = [
    { id: "a", name: "A", needs: ["4 × Diamond", "10 Soul Energy", "Sky ritual setup"] },
    { id: "b", name: "B", needs: ["4 × Diamond", "10 Soul Energy", "Sky ritual setup"] },
  ];
  return new GearJournal(plans, [[null, "A"], ["boss", "B"]], ["boss"], () => ({
    getItem: key => store.get(key), setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key),
  }));
}

test("set-asides are shared once, agree with checkboxes, survive reload and stay attached to their craft", () => {
  const store = new Map();
  let journal = makeJournal(store);
  const diamond = () => sharedMaterials(journal, 1, false).rows.find(row => row.name === "Diamond");
  for (const plan of journal.plans.values()) journal.set(plan, "tracked", true, 1);
  assert.equal(diamond().total, 8);
  assert.equal(reserveSharedMaterial(journal, diamond(), 5, 1), true);
  assert.equal(diamond().total - diamond().have, 3);
  journal = makeJournal(store);
  const a = journal.plans.get("A"), b = journal.plans.get("B");
  assert.ok(journal.has(a, "4 × Diamond"));
  assert.equal(journal.reserved(b, "4 × Diamond"), 1);
  assert.equal(journal.status(b, 1), "Gathering supplies");
  journal.set(a, "owned", true, 1);
  assert.equal(diamond().have, 1);
  assert.equal(diamond().total, 4);
  journal.set(a, "owned", false, 1);
  assert.equal(diamond().have, 5);
  journal.set(b, "tracked", false, 1);
  assert.equal(diamond().have, 4);
  journal.set(b, "tracked", true, 1);
  assert.ok(reserveSharedMaterial(journal, diamond(), 3, 1));
  assert.equal(journal.reserved(a, "4 × Diamond"), 3);
  assert.equal(journal.reserved(b, "4 × Diamond"), 0);
  journal.set(a, "4 × Diamond", true, 1);
  assert.equal(diamond().have, 4);
});

test("future crafts preview their quantities, preserve rollback marks, and share one reusable setup", () => {
  const journal = makeJournal();
  for (const plan of journal.plans.values()) journal.set(plan, "tracked", true, 0);
  const b = journal.plans.get("B");
  journal.reserve(b, "4 × Diamond", 2, 1);
  assert.equal(sharedMaterials(journal, 0, false).rows[0].total, 4);
  const preview = sharedMaterials(journal, 0, true);
  const diamond = preview.rows.find(row => row.name === "Diamond");
  assert.deepEqual([preview.active, preview.future, diamond.total, diamond.editable, diamond.have], [1, 1, 8, 4, 0]);
  assert.equal(preview.rows.find(row => row.name === "Soul Energy").total, 20);
  assert.deepEqual(preview.setups, ["Sky ritual setup"]);
  for (const invalid of [5, -1, 0.5, Infinity]) assert.equal(reserveSharedMaterial(journal, diamond, invalid, 0), false);
  assert.ok(reserveSharedMaterial(journal, diamond, 3, 0));
  assert.equal(sharedMaterials(journal, 1, false).rows[0].have, 5);
});
