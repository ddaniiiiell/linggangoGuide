const test = require("node:test");
const assert = require("node:assert/strict");
const GearJournal = require("../gear-tracker.js");
const plans = require("../gear-plans.js");
const bosses = require("../bosses.js");
const accessories = require("../accessories.js");
const ids = bosses.map(boss => boss.id);

function journal(store = new Map()) {
  return new GearJournal(plans, accessories, ids, () => ({
    getItem: key => store.get(key), setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key),
  }));
}

test("all pre-fight gear and ranked accessories have reachable recipes or a hunt", () => {
  const gear = journal();
  assert.equal(new Set(plans.map(plan => plan.id)).size, plans.length);
  assert.equal(gear.plans.size, plans.length);
  for (const [i, boss] of bosses.entries()) {
    for (const [name] of boss.gear) assert.ok(gear.plans.get(name).required <= i, name);
    assert.ok(accessories.find(([after]) => after === (bosses[i - 1]?.id ?? null)));
  }
  for (const [after, name] of accessories) assert.equal(gear.plans.get(name).after, after);
  for (const { needs, hunt, name } of plans) {
    assert.equal(new Set(needs).size, needs.length, name);
    assert.equal(needs.length === 0, Boolean(hunt), name);
  }
});

test("an upgrade never opens before the gear used to craft it", () => {
  const gear = journal();
  const byName = new Map([...gear.plans.values()].map(plan => [plan.name.toLowerCase(), plan]));
  for (const plan of byName.values()) {
    for (const need of plan.needs) {
      const ingredientName = /^\d+ × (.+)$/.exec(need)?.[1];
      const ingredient = ingredientName && byName.get(ingredientName.toLowerCase());
      if (ingredient) {
        assert.ok(ingredient.required <= plan.required, plan.name + " requires " + ingredient.name);
      }
    }
  }
});

test("recipe checks, readiness and ownership survive reload and unlock rollback", () => {
  const store = new Map();
  const gear = journal(store);
  const parrot = gear.plans.get("Parrot Staff");
  assert.deepEqual(parrot.needs, ["2 × Feather", "3 × Stick"]);
  gear.set(parrot, "owned", true, 0);
  assert.equal(store.size, 0);
  assert.equal(gear.status(parrot, 0), "Locked");
  assert.equal(gear.status(parrot, 1), "Unlocked");
  gear.set(parrot, parrot.needs[0], true, 1);
  assert.equal(gear.status(parrot, 1), "Gathering 1/2");
  gear.set(parrot, parrot.needs[1], true, 1);
  assert.equal(gear.status(parrot, 1), "Ready to craft");
  gear.set(parrot, "owned", true, 1);
  assert.equal(journal(store).status(parrot, 1), "Owned");
  assert.equal(gear.status(parrot, 0), "Locked");
  gear.set(parrot, "owned", false, 0);
  assert.equal(gear.status(parrot, 1), "Owned");
  gear.set(parrot, "owned", false, 1);
  gear.set(parrot, parrot.needs[1], false, 1);
  assert.equal(gear.status(parrot, 1), "Gathering 1/2");
});

test("drop-only gear tracks acquisition, and ritual readiness includes setup and energy", () => {
  const gear = journal();
  const dragon = gear.plans.get("Stardust Dragon Staff");
  assert.match(dragon.hunt, /Ultra Sniffer/);
  gear.set(dragon, "made-up supply", true, 9);
  assert.equal(gear.status(dragon, 9), "Unlocked");
  gear.set(dragon, "owned", true, 9);
  assert.equal(gear.status(dragon, 9), "Owned");
  const crown = gear.plans.get("Necro Crown");
  for (const need of crown.needs.filter(n => n.includes("×"))) gear.set(crown, need, true, 1);
  assert.match(gear.status(crown, 1), /Gathering/);
  gear.set(crown, "Necroturgy ritual setup", true, 1);
  gear.set(crown, "10 Soul Energy", true, 1);
  assert.equal(gear.status(crown, 1), "Ready to craft");
});

test("independent check writes from different tabs coexist and blocked storage works in memory", () => {
  const store = new Map();
  const a = journal(store), b = journal(store);
  const parrot = a.plans.get("Parrot Staff");
  a.set(parrot, parrot.needs[0], true, 1);
  b.set(parrot, parrot.needs[1], true, 1);
  assert.equal(journal(store).status(parrot, 1), "Ready to craft");
  const blocked = new GearJournal(plans, accessories, ids, () => { throw Error("blocked"); });
  assert.equal(blocked.set(parrot, "owned", true, 1), false);
  assert.equal(blocked.status(parrot, 1), "Owned");
});

test("several accessories from the same or later acts can be tracked before the craft unlocks", () => {
  const store = new Map();
  const gear = journal(store);
  const picks = ["Necro Crown", "Colossal Ward", "Pygmy Necklace"];
  for (const name of picks) {
    const plan = gear.plans.get(name);
    assert.equal(gear.has(plan, "tracked"), false);
    assert.equal(gear.set(plan, "tracked", true, 0), true);
    assert.equal(gear.status(plan, 0), "Locked");
    assert.equal(gear.set(plan, "owned", true, 0), undefined);
  }
  const restored = journal(store);
  for (const name of picks) assert.equal(restored.has(restored.plans.get(name), "tracked"), true);
  assert.equal(gear.set(gear.plans.get("Parrot Staff"), "tracked", true, 0), undefined);
});

test("untracking a craft preserves its supplies, ownership and the other selections", () => {
  const gear = journal();
  const crown = gear.plans.get("Necro Crown");
  const ward = gear.plans.get("Colossal Ward");
  gear.set(crown, "tracked", true, 1);
  gear.set(ward, "tracked", true, 1);
  gear.set(crown, crown.needs[0], true, 1);
  gear.set(crown, "owned", true, 1);
  gear.set(crown, "tracked", false, 0);
  assert.equal(gear.has(crown, "tracked"), false);
  assert.equal(gear.has(ward, "tracked"), true);
  assert.equal(gear.has(crown, crown.needs[0]), true);
  assert.equal(gear.status(crown, 1), "Owned");
});

test("unfinished rewards include never-tracked crafts from defeated bosses and follow ownership and undo", () => {
  const gear = journal();
  const pending = count => gear.unfinishedBossAccessories(count).map(([, name]) => name);
  const crown = gear.plans.get("Necro Crown");
  assert.deepEqual(pending(0), []);
  assert.ok(pending(1).includes("Colossal Ward"));
  assert.ok(!pending(1).includes("Necro Cape"));
  assert.ok(!pending(1).includes("Copper Battery"));
  gear.set(crown, "tracked", true, 1);
  assert.ok(pending(2).includes(crown.name));
  assert.ok(pending(2).includes("Necro Cape"));
  gear.set(crown, "owned", true, 2);
  assert.ok(!pending(2).includes(crown.name));
  gear.set(crown, "owned", false, 2);
  assert.ok(pending(1).includes(crown.name));
  assert.deepEqual(pending(0), []);
});

test("hiding and showing already-owned tracked accessories preserves the original selection and checks", () => {
  const store = new Map();
  const gear = journal(store);
  const crown = gear.plans.get("Necro Crown");
  const ward = gear.plans.get("Colossal Ward");
  const visible = run => run.prepAccessories().visible.map(([, name]) => name);
  gear.set(crown, "tracked", true, 1);
  gear.set(crown, crown.needs[0], true, 1);
  gear.set(crown, "owned", true, 1);
  gear.set(ward, "tracked", true, 1);

  assert.deepEqual(visible(gear), [crown.name, ward.name]);
  gear.setHideOwned(true);
  assert.deepEqual(visible(gear), [ward.name]);
  assert.equal(gear.prepAccessories().hiddenCount, 1);
  const reloaded = journal(store);
  assert.ok(reloaded.hideOwned);
  reloaded.setHideOwned(false);
  assert.deepEqual(visible(reloaded), [crown.name, ward.name]);
  assert.equal(reloaded.status(crown, 1), "Owned");
  assert.ok(reloaded.has(crown, crown.needs[0]));
});

test("marking an accessory owned while filtered can be reversed without tracking it again", () => {
  const gear = journal();
  const crown = gear.plans.get("Necro Crown");
  gear.setHideOwned(true);
  gear.set(crown, "tracked", true, 1);
  gear.set(crown, "owned", true, 0);
  assert.equal(gear.prepAccessories().visible.length, 1);
  gear.set(crown, "owned", true, 1);
  assert.ok(gear.has(crown, "tracked"));
  assert.deepEqual(gear.prepAccessories(), { visible: [], hiddenCount: 1 });
  gear.set(crown, "owned", false, 1);
  assert.equal(gear.prepAccessories().visible[0][1], crown.name);
  gear.set(crown, "owned", true, 1);
  gear.set(crown, "tracked", false, 1);
  gear.setHideOwned(false);
  assert.deepEqual(gear.prepAccessories(), { visible: [], hiddenCount: 0 });
  assert.equal(gear.status(crown, 1), "Owned");
});

test("old saved preferences hide owned picks and respect an absent tracking flag", () => {
  const prefix = "linggango.puppeteer.6.6.9.gear.v1.";
  const gear = journal(new Map([
    [prefix + "auto-remove-owned", "1"],
    [prefix + "goety:necro_crown/owned", "1"],
    [prefix + "goety:necro_crown/tracked", "1"],
    [prefix + "armageddon_mod:colossal_ward/owned", "1"],
  ]));
  assert.equal(gear.prepAccessories().hiddenCount, 1);
  gear.setHideOwned(false);
  assert.deepEqual(gear.prepAccessories().visible.map(([, name]) => name), ["Necro Crown"]);
});
