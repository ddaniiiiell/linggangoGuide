"use strict";

// Quantities are per token. Fluids and gases use millibuckets.
const routeSupplies = {
  ancient_blueprint: ["Ancient Blueprint", "Search End City chests on the outer End islands."],
  ancient_sapling: ["Ancient Sapling", "Grow one through Nature’s Aura’s Ritual of the Forest."],
  antimatter: ["Antimatter", "Process polonium in Mekanism’s Supercritical Phase Shifter.", "mB"],
  awakened_supremium_block: ["Awakened Supremium Block", "Collect Awakened Supremium Essence from the Awakening Altar and compress it into a block."],
  awakened_supremium_ingot: ["Awakened Supremium Ingot", "Upgrade a Prosperity Ingot with essence from the Awakening Altar."],
  blankrune: ["Blank Rune", "Get Blank Slates from a Blood Altar and combine them with stone using a Blood Orb."],
  bloody_ingot: ["Bloody Ingot", "Open Sanghor’s Treasure Bag."],
  broken_halo: ["Broken Halo", "Hunt a regular Apostle for a 10% drop. The halo opens after the Calamities."],
  calculation_processor: ["Calculation Processor", "Process a Certus Quartz circuit with printed silicon and redstone in an AE2 Inscriber."],
  calamitous_core: ["Calamitous Core", "Open Calamities Treasure Bags until a core drops."],
  colossal_iron_ingot: ["Colossal Iron Ingot", "Open the Iron Colossus Treasure Bag."],
  crystallized_demon_will_block: ["Crystallized Demon Will Block", "Use the Animus Hellfire Forge recipe with sculk, an Ethereal Slate, a Weak Blood Shard and a Nether Star."],
  cursed_cage: ["Cursed Cage", "Make a spare cage from Cursed Bars. This ritual takes the cage as an offering."],
  defaultcrystal: ["Demon Will Crystal", "Harvest a Demon Will crystal cluster grown at a Demon Crystallizer."],
  desh_plate: ["Desh Plate", "Mine Desh on the Moon and press the smelted ingots into plates."],
  diamond: ["Diamond", "Mine diamond ore in the Overworld’s deepslate layers."],
  egg: ["Egg", "Collect an egg laid by a chicken."],
  electric_motor: ["Electric Motor", "Make a spare motor in Mechanical Crafters using brass plates, copper spools and a capacitor."],
  elvenite_ingot: ["Elvenite Ingot", "Open an Elvenite Paladin Treasure Bag."],
  emerald: ["Emerald", "Trade with villagers or mine emerald ore in mountain biomes."],
  end_stone: ["End Stone", "Mine the ground on any End island."],
  ender_pearl: ["Ender Pearl", "Hunt Endermen on the End islands."],
  gilded_plate: ["Gilded Plate", "Open Goblin Lord Treasure Bags."],
  gold_ingot: ["Gold Ingot", "Smelt raw gold from Overworld gold ore."],
  gold_leaf: ["Gold Leaf", "Apply Brilliant Fiber to leaves, then harvest the leaves once they turn gold."],
  imperium_ingot: ["Imperium Ingot", "Refine Inferium up to Imperium Essence and use it to upgrade a Prosperity Ingot."],
  inferium_ingot: ["Inferium Ingot", "Mine Prosperity Shards and Inferium Essence, then use them with iron for the ingot."],
  ingot_steel: ["Immersive Engineering Steel Ingot", "One extra Colossal Iron Ingot and coal yield all four steel ingots in this pack. A Blast Furnace also makes steel."],
  iron_ingot: ["Iron Ingot", "Mine and smelt raw iron."],
  khyros_tear: ["Khyros’s Goldened Tear", "Defeat the Ender Dragon and open its treasure bag."],
  lapis_lazuli: ["Lapis Lazuli", "Mine lapis ore underground in the Overworld."],
  lava: ["Lava", "Scoop up a lava source with a bucket. One bucket holds 1,000 mB.", "mB"],
  lithium: ["Lithium gas", "Process brine into liquid lithium in a Thermal Evaporation Plant, then use a Rotary Condensentrator to make gas.", "mB"],
  logic_processor: ["Logic Processor", "Process a gold circuit with printed silicon and redstone in an AE2 Inscriber."],
  mindful_trance_blend: ["Mindful Trance Blend", "Gather Hexerei belladonna flowers, berries and sage for the Pestle and Mortar."],
  nether_wart: ["Nether Wart", "Harvest wart from a Nether fortress or your own soul sand farm."],
  netherrack: ["Netherrack", "Mine exposed terrain in the Nether."],
  oak_sapling: ["Oak Sapling", "Collect one when oak leaves decay."],
  philosophers_stone: ["Philosopher’s Stone", "Collect Unholy Blood from an Apostle for the stone’s Magic ritual."],
  pink_slime: ["Pink Slime fluid", "Collect the fluid from Industrial Foregoing’s Mob Slaughter Factory.", "mB"],
  pink_slime_ingot: ["Pink Slime Ingot", "Use the Dissolution Chamber with Pink Slime fluid from a Mob Slaughter Factory, iron and gold."],
  precision_mechanism: ["Precision Mechanism", "Use Create’s sequenced assembly line starting with a Golden Sheet."],
  prudentium_block: ["Prudentium Block", "Refine Inferium into Prudentium Essence and compress nine essence into a block."],
  prudentium_ingot: ["Prudentium Ingot", "A Goblin Lord Gilded Plate and four Inferium Essence yield four Prudentium Essence for upgrading a Prosperity Ingot."],
  raw_gold: ["Raw Gold", "Mine Overworld gold ore with an iron pickaxe or better. Keep it unsmelted."],
  redstone: ["Redstone Dust", "Mine redstone ore deep in the Overworld."],
  shard_of_compressed_mana: ["Shard of Compressed Mana", "Upgrade a Fading Shard with the pack’s mana-line recipe. JEI lists both magic and tech routes."],
  signalum_ingot: ["Signalum Ingot", "Alloy copper, silver and redstone through Thermal’s Signalum recipes."],
  sky_ingot: ["Ingot of the Skies", "Offer Infused Iron with a Spirit of Calling at Nature’s Aura’s Offering Table."],
  source_gem: ["Source Gem", "Imbue lapis lazuli or amethyst shards in an Ars Nouveau Imbuement Chamber."],
  source_gem_block: ["Source Gem Block", "Stockpile Source Gems from an Imbuement Chamber and compress them into blocks."],
  spent_nuclear_waste: ["Spent Nuclear Waste", "Collect the waste from making polonium or plutonium pellets in a Pressurized Reaction Chamber.", "mB"],
  steel_cable: ["Steel Cable", "Use Ad Astra’s cable recipe with copper ingots and steel plates."],
  stone: ["Stone", "Smelt cobblestone or mine stone with Silk Touch."],
  sulfuric_acid: ["Sulfuric Acid", "Combine sulfur trioxide and water vapor in a Mekanism Chemical Infuser.", "mB"],
  sunflower: ["Sunflower", "Pick one in a sunflower plains biome."],
  supremium_ingot: ["Supremium Ingot", "Refine Inferium up to Supremium Essence and use it to upgrade a Prosperity Ingot."],
  tertium_ingot: ["Tertium Ingot", "Refine Inferium up to Tertium Essence and use it to upgrade a Prosperity Ingot."],
  utherium_crystal: ["Utherium Crystal", "Mine Utherium ore in the Undergarden."],
  water: ["Water", "Draw water from a source block with a bucket or pump.", "mB"],
};

const routeStations = {
  inferium: "Inferium Ingot · Crafting table",
  "ad_astra:nasa_workbench": "Ad Astra · NASA Workbench",
  "ae2:inscriber": "AE2 · Inscriber",
  "ars_nouveau:enchanting_apparatus": "Ars Nouveau · Enchanting Apparatus",
  "ars_nouveau:imbuement": "Ars Nouveau · Imbuement Chamber",
  "bloodmagic:alchemytable": "Blood Magic · Alchemy Table",
  "bloodmagic:altar": "Blood Magic · Blood Altar",
  "bloodmagic:soulforge": "Blood Magic · Hellfire Forge",
  "create:mechanical_crafting": "Create · Mechanical Crafters",
  "create:mixing": "Create · Mechanical Mixer",
  "evolvedmekanism:alloying": "Evolved Mekanism · Alloyer",
  "evolvedmekanism:apt": "Evolved Mekanism · APT",
  "evolvedmekanism:chemixing": "Evolved Mekanism · Chemixer",
  "goety:brazier": "Goety · Necrotic Brazier",
  "goety:ritual": "Goety · Dark Altar",
  "hexerei:mixingcauldron": "Hexerei · Mixing Cauldron",
  "immersiveengineering:alloy": "Immersive Engineering · Alloy Kiln",
  "immersiveengineering:arc_furnace": "Immersive Engineering · Arc Furnace",
  "industrialforegoing:dissolution_chamber": "Industrial Foregoing · Dissolution Chamber",
  "mekanism:combining": "Mekanism · Combiner",
  "mekanism:nucleosynthesizing": "Mekanism · Antiprotonic Nucleosynthesizer",
  "mekanism:reaction": "Mekanism · Pressurized Reaction Chamber",
  "mysticalagriculture:infusion": "Mystical Agriculture · Infusion Altar",
  "naturesaura:tree_ritual": "Nature’s Aura · Ritual of the Forest",
  "thermal:smelter": "Thermal · Induction Smelter",
};

function route(id, inputs, note = "") {
  const materials = Object.entries(inputs).map(([item, count]) => {
    const [name, source, unit = "×"] = routeSupplies[item];
    return [count.toLocaleString("en-US") + " " + unit + " " + name, source];
  });
  return { id, label: routeStations[id], note, materials };
}

// IDs correspond to the installed pack’s recipe types, scoped to one boss.
const alternateSummons = {
  "goblin-lord": [
    route("inferium", {gold_ingot: 4, colossal_iron_ingot: 1, inferium_ingot: 1}),
    route("ars_nouveau:enchanting_apparatus", {colossal_iron_ingot: 1, gold_ingot: 4, source_gem: 2}, "Supply 2,000 Source from nearby Source Jars."),
    route("bloodmagic:alchemytable", {colossal_iron_ingot: 1, gold_ingot: 4, blankrune: 1}, "Supply 1,500 LP through a bound Blood Orb of tier 1 or higher."),
    route("create:mechanical_crafting", {gold_ingot: 4, precision_mechanism: 1, colossal_iron_ingot: 1}),
    route("immersiveengineering:alloy", {colossal_iron_ingot: 1, ingot_steel: 4}),
  ],
  "arion": [
    route("create:mixing", {raw_gold: 1, emerald: 4, electric_motor: 1}, "Fuel a Blaze Burner under the basin. Before the Nether opens, you can make the burner with an empty burner, three magma blocks and a coal block. Look underwater for magma."),
    route("goety:ritual", {emerald: 4, cursed_cage: 1, raw_gold: 1}, "Magic ritual. Supply 5 Soul Energy per second for 30 seconds."),
    route("mysticalagriculture:infusion", {emerald: 4, prudentium_ingot: 1, raw_gold: 1}),
    route("naturesaura:tree_ritual", {raw_gold: 1, emerald: 4, gold_leaf: 2, oak_sapling: 1}),
    route("thermal:smelter", {raw_gold: 1, emerald: 4, signalum_ingot: 1}, "Supply 20,000 FE."),
  ],
  "eldorath": [
    route("ae2:inscriber", {logic_processor: 1, emerald: 1, calculation_processor: 1}),
    route("ars_nouveau:imbuement", {emerald: 1, lapis_lazuli: 1, redstone: 1, gold_ingot: 1, iron_ingot: 1}, "The chamber uses the emerald and 3,000 Source. The four pedestal items stay in place. Nearby Source Jars speed up passive charging."),
    route("hexerei:mixingcauldron", {stone: 2, lapis_lazuli: 1, iron_ingot: 1, emerald: 1, redstone: 1, gold_ingot: 1, mindful_trance_blend: 1, water: 500}),
    route("immersiveengineering:arc_furnace", {emerald: 1, stone: 3, lapis_lazuli: 1, redstone: 1, gold_ingot: 1}, "Supply 102,400 FE."),
    route("mysticalagriculture:infusion", {stone: 3, lapis_lazuli: 1, iron_ingot: 1, redstone: 1, gold_ingot: 1, prudentium_block: 1, emerald: 1}),
  ],
  "zoranth-forgotten": [
    route("bloodmagic:soulforge", {utherium_crystal: 1, diamond: 1, nether_wart: 1, defaultcrystal: 1}, "Bring at least 400 Demon Will in a Tartaric Gem. The forge spends 100."),
    route("goety:brazier", {utherium_crystal: 1, diamond: 1, nether_wart: 1}, "Supply 3,000 Soul Energy to the brazier."),
    route("industrialforegoing:dissolution_chamber", {utherium_crystal: 3, netherrack: 2, nether_wart: 1, diamond: 1, pink_slime_ingot: 1, lava: 1000}),
    route("mekanism:reaction", {utherium_crystal: 3, sulfuric_acid: 100, lava: 1000}, "Allow 2,000 J of extra energy beyond the chamber’s operating cost."),
    route("mysticalagriculture:infusion", {utherium_crystal: 3, netherrack: 2, nether_wart: 1, tertium_ingot: 1, diamond: 1}),
  ],
  "elvenite-paladin": [
    route("ars_nouveau:enchanting_apparatus", {ancient_blueprint: 1, khyros_tear: 4, gilded_plate: 3, shard_of_compressed_mana: 1}, "Supply 6,000 Source from nearby Source Jars."),
    route("bloodmagic:alchemytable", {ancient_blueprint: 1, khyros_tear: 4, gilded_plate: 1}, "Supply 20,000 LP through a bound Blood Orb of tier 2 or higher."),
    route("industrialforegoing:dissolution_chamber", {khyros_tear: 4, gilded_plate: 3, ancient_blueprint: 1, pink_slime: 1000}),
    route("mekanism:combining", {khyros_tear: 4, ancient_blueprint: 1}),
    route("mysticalagriculture:infusion", {khyros_tear: 4, gilded_plate: 3, imperium_ingot: 1, ancient_blueprint: 1}),
  ],
  "vaedric": [
    route("ad_astra:nasa_workbench", {elvenite_ingot: 2, end_stone: 4, desh_plate: 2, ender_pearl: 4, steel_cable: 2}),
    route("goety:ritual", {ender_pearl: 4, end_stone: 2, philosophers_stone: 1, elvenite_ingot: 1}, "End ritual. Supply 20 Soul Energy per second for 30 seconds."),
    route("mekanism:combining", {ender_pearl: 4, elvenite_ingot: 1}),
    route("mysticalagriculture:infusion", {ender_pearl: 4, end_stone: 3, supremium_ingot: 1, elvenite_ingot: 1}),
    route("naturesaura:tree_ritual", {elvenite_ingot: 1, ender_pearl: 4, end_stone: 2, sky_ingot: 1, ancient_sapling: 1}),
  ],
  "sanghor": [
    route("bloodmagic:altar", {calamitous_core: 1}, "Keep a tier 4 Blood Altar or higher supplied with LP. The full infusion takes 50,000 LP."),
    route("evolvedmekanism:alloying", {calamitous_core: 1, egg: 1, nether_wart: 1}),
    route("evolvedmekanism:apt", {calamitous_core: 1, spent_nuclear_waste: 900}, "Requires the Antimatter Protomolecular Transmutator multiblock."),
    route("goety:ritual", {egg: 1, nether_wart: 1, broken_halo: 1, calamitous_core: 1}, "Expert Nether ritual. Supply 40 Soul Energy per second for 30 seconds."),
    route("mysticalagriculture:infusion", {egg: 1, nether_wart: 1, awakened_supremium_ingot: 1, calamitous_core: 1}),
  ],
  "zoranth-newborn": [
    route("ars_nouveau:enchanting_apparatus", {sunflower: 1, bloody_ingot: 4, source_gem_block: 2}, "Supply 15,000 Source from nearby Source Jars."),
    route("bloodmagic:soulforge", {sunflower: 1, bloody_ingot: 2, crystallized_demon_will_block: 1}, "Bring at least 2,000 Demon Will in a Tartaric Gem. The forge spends 500."),
    route("evolvedmekanism:chemixing", {lithium: 900, sunflower: 1, bloody_ingot: 4}),
    route("mekanism:nucleosynthesizing", {bloody_ingot: 4, antimatter: 100}),
    route("mysticalagriculture:infusion", {bloody_ingot: 4, awakened_supremium_block: 1, sunflower: 1}),
  ],
};

function summonRoutesFor(boss) {
  const base = {
    id: boss.souls ? "boss-soul" : "standard",
    label: boss.souls ? "Boss Soul · Crafting table" : boss.summon,
    materials: boss.materials,
    note: boss.sourceNote || "",
  };
  return [base, ...(alternateSummons[boss.id] || [])];
}

if (typeof module !== "undefined") module.exports = { summonRoutesFor };
