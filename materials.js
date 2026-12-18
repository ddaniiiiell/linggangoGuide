"use strict";

// The first source is a practical place to get the material in this pack.
const materialSources = [
  ["Boss hunts", "Trial Guardian in an ocean Trial Spire. Four of Brutality’s Trial Guardian’s Hands also make one Terramity Guardian’s Hand.", ["Guardian’s Hand"]],
  ["Boss hunts", "Iron Colossus treasure bag", ["Colossal Iron Ingot"]],
  ["Boss hunts", "Goblin Lord treasure bag", ["Gilded Plate", "Gilded Nugget"]],
  ["Boss hunts", "Arion treasure bag", ["Arion’s Heart", "Gemwoven Fragment"]],
  ["Boss hunts", "Eldorath treasure bag", ["Ancient Builder’s Charm"]],
  ["Boss hunts", "Zoranth the Forgotten treasure bag", ["Zoranth’s Hand"]],
  ["Boss hunts", "Ender Dragon treasure bag", ["Khyros’s Goldened Tear", "Ender Dragon Bone"]],
  ["Boss hunts", "Bottle the Ender Dragon’s breath clouds", ["Dragon’s Breath"]],
  ["Boss hunts", "Elvenite Paladin treasure bag", ["Elvenite Bell", "Elvenite Ingot"]],
  ["Boss hunts", "Vaedric treasure bag", ["Voiderite Ingot"]],
  ["Boss hunts", "Bringer of Doom treasure bag", ["Doom Powder"]],
  ["Boss hunts", "Calamities treasure bag", ["Calamitous Core", "Spirit of Chaos", "Spirit of Dread", "Spirit of Despair"]],
  ["Boss hunts", "Sanghor treasure bag", ["Bloody Ingot", "Hemalith Catalyst"]],
  ["Boss hunts", "Zoranth Newborn treasure bag", ["Helionite Ingot"]],
  ["Boss hunts", "Nyxaris treasure bag", ["Shadow Fragment"]],
  ["Boss hunts", "Defeat a Wither", ["Nether Star"]],
  ["Mining", "Overworld ore or its refined form", ["Iron Ingot", "Copper Ingot", "Iron Nugget", "Gold Ingot", "Diamond", "Lapis Lazuli", "Redstone Dust", "Emerald", "Block of Copper", "Block of Iron", "Block of Redstone"]],
  ["Mining", "Underground in the Overworld", ["Deepslate", "Amethyst Shard"]],
  ["Mining", "Gather in the Nether", ["Glowstone Dust", "Netherite Scrap"]],
  ["Mining", "Mine in the Nether or process a quartz block or pillar in a Mekanism Enrichment Chamber", ["Nether Quartz"]],
  ["Gathering and mob drops", "Gather in the Overworld", ["Stick", "Any Log", "Any Planks", "Glow Berries", "Moss Block", "Rose Bush"]],
  ["Gathering and mob drops", "Common mob drops or their derivatives", ["Bone", "Bone Block", "Bone Meal", "Rotten Flesh", "Feather", "Ink Sac", "Rabbit’s Foot", "String", "Leather", "Ender Pearl"]],
  ["Gathering and mob drops", "Ocean monuments and guardians", ["Prismarine Crystals", "Prismarine Shard"]],
  ["Gathering and mob drops", "Nether mobs", ["Ghast Tear", "Blaze Powder", "Wither Skeleton Skull"]],
  ["Gathering and mob drops", "Look in ruined portal chests. After Eldorath, blaze powder opens a crafting route.", ["Fire Charge"]],
  ["Ritual supplies", "Search Goety graveyard treasure or Crypt urns", ["Ectoplasm"]],
  ["Ritual supplies", "Search Goety graveyard treasure or Crypt chests. Keep enough pieces for the Forbidden Scroll.", ["Forbidden Piece"]],
  ["Ritual supplies", "Infuse an emerald in a Cursed Infuser", ["Awakened Emerald"]],
  ["Ritual supplies", "Craft from eight Awakened Emeralds and an Empty Focus", ["Concentrated Emerald"]],
  ["Ritual supplies", "Use four amethyst shards and a charged Totem of Roots for a batch of four foci", ["Empty Focus"]],
  ["Ritual supplies", "Craft with Occult Fabric and leather", ["Illusive Robe"]],
  ["Ritual supplies", "Combine string and lapis with a fermented spider eye", ["Occult Fabric"]],
  ["Ritual supplies", "Combine string and lapis with Ectoplasm", ["Spirit Fabric"]],
  ["Ritual supplies", "Combine string and lapis with a gold ingot", ["Magic Fabric"]],
  ["Ritual supplies", "Store souls for your Goety rituals", ["Soul Energy"]],
];
const materialLookup = new Map(materialSources.flatMap(([group, source, names]) =>
  names.map(name => [name.toLowerCase(), { group, source }])));

function sharedMaterials(journal, defeatedCount, includeFuture) {
  const supplies = new Map();
  const setups = new Set();
  const recipes = new Map(journal.accessories.map(([, name]) => [name.toLowerCase(), journal.plans.get(name)]));
  let active = 0;
  let future = 0;
  for (const [, name] of journal.accessories) {
    const plan = journal.plans.get(name);
    if (!journal.has(plan, "tracked") || journal.has(plan, "owned")) continue;
    const unlocked = plan.required <= defeatedCount;
    if (unlocked) active++;
    else future++;
    if (!unlocked && !includeFuture) continue;
    for (const field of plan.needs) {
      const match = /^(\d+) (?:× )?(.+)$/.exec(field);
      if (!match) {
        setups.add(field);
        continue;
      }
      const quantity = Number(match[1]);
      const material = match[2];
      const key = material.toLowerCase();
      if (!supplies.has(key)) {
        const recipe = recipes.get(key);
        const source = materialLookup.get(key) || (recipe
          ? { group: "Accessory crafts", source: "Make " + recipe.name + " as an ingredient for this upgrade.", recipe }
          : { group: "Other crafts and loot", source: "Check this ingredient’s recipes and uses in JEI." });
        supplies.set(key, { key, name: material, ...source, total: 0, editable: 0, have: 0, crafts: [] });
      }
      const row = supplies.get(key);
      const reserved = unlocked ? journal.reserved(plan, field) : 0;
      row.total += quantity;
      if (unlocked) row.editable += quantity;
      row.have += reserved;
      row.crafts.push({ plan, field, quantity, reserved, unlocked });
    }
  }
  const rows = [...supplies.values()].sort((a, b) => a.name.localeCompare(b.name));
  return { rows, setups: [...setups].sort(), active, future };
}

// Allocate only the change. Existing full checklist marks and other materials stay put.
function reserveSharedMaterial(journal, row, value, defeatedCount) {
  if (!Number.isInteger(value) || value < 0 || value > row.editable) return false;
  let delta = value - row.have;
  const crafts = delta < 0 ? [...row.crafts].reverse() : row.crafts;
  let persisted = true;
  for (const craft of crafts) {
    if (!craft.unlocked || !delta) continue;
    const change = delta > 0 ? Math.min(delta, craft.quantity - craft.reserved) : -Math.min(-delta, craft.reserved);
    if (!change) continue;
    const saved = journal.reserve(craft.plan, craft.field, craft.reserved + change, defeatedCount);
    if (saved === false) persisted = false;
    delta -= change;
  }
  return persisted;
}

if (typeof module !== "undefined") module.exports = { sharedMaterials, reserveSharedMaterial };
