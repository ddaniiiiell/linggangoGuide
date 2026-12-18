// Act order and gear gates follow the installed Linggango 6.6.9 pack.
// Each material list is one complete default summon recipe or encounter drop.
const bosses = [
  {
    id: "iron-colossus", name: "Iron Colossus", tier: "Iron", act: "I", icon: "anvil",
    summon: "Iron Remote",
    materials: [
      ["4 iron ingots", "Mine iron ore with a stone pickaxe or better. Smelt the raw iron."],
      ["1 small flower", "Pick a poppy, dandelion, or another single-block flower in the Overworld."],
    ],
    unlock: "Parrot Staff, Spinal Whip, and Obsidian armor become usable. Goety also opens. Its servants benefit from Minion Damage and follow whip targets.",
    gear: [
      ["Slime Staff", "your starting summon. Fill your available slots before entering."],
      ["Leather Whip", "mark the Colossus so your slimes stay on target."],
      ["Leather armor", "an early defensive set for the Puppeteer’s smaller health pool."],
    ],
  },
  {
    id: "goblin-lord", name: "Goblin Lord", tier: "Gold", act: "II", icon: "coin",
    summon: "Strange Coin",
    materials: [
      ["4 gold ingots", "Smelt raw gold from Overworld gold ore. A badlands biome has extra deposits."],
      ["1 Colossal Iron Ingot", "Open the Iron Colossus Treasure Bag."],
      ["1 Boss Soul", "Lure Swampjaw with Fossil Bait and defeat it for its soul."],
    ],
    unlock: "The gold tier opens the Conductive Staff for a Copper Golem minion and Gnome Hat on a Stick for a Gnome. The hat drops from Gob, King of Gnomes.",
    gear: [
      ["Parrot Staff", "a flying summon for chasing the Goblin Lord’s mage reinforcements."],
      ["Spinal Whip", "focus the little mages before turning your minions back on the boss."],
      ["Obsidian armor", "its full set adds 50% whip range and 50% attack speed."],
    ],
  },
  {
    id: "arion", name: "Arion", title: "Tyrant of the Emerald Wrath", tier: "Emerald", act: "III", icon: "gem",
    summon: "Emerald Totem",
    materials: [
      ["4 emeralds", "Trade with villagers or mine emerald ore in mountain biomes."],
      ["1 raw gold", "Mine gold ore with an iron pickaxe. Keep one piece unsmelted."],
      ["1 Boss Soul", "Defeat the Frostbitten Golem in a Frostbitten Temple in the Overworld."],
    ],
    unlock: "Spider armor adds two Spider minions with the full set. The Spider Staff, Turret Remote, and Amethyst Whip unlock. Mekanism and Applied Energistics 2 also open.",
    gear: [
      ["Conductive Staff", "use the Copper Golem as your main gold-tier summon."],
      ["Spinal Whip", "keep your target marked while dodging Arion’s charges."],
      ["Obsidian armor", "the set’s whip reach helps you command from the edge of the fight."],
    ],
  },
  {
    id: "eldorath", name: "Eldorath", title: "The Ancient Builder", tier: "Diamond", act: "IV", icon: "tower",
    summon: "Builder Stone",
    materials: [
      ["3 stone", "Mine ordinary stone with Silk Touch or smelt cobblestone."],
      ["1 lapis lazuli", "Mine lapis ore underground in the Overworld."],
      ["1 iron ingot", "Mine and smelt raw iron."],
      ["1 emerald", "Trade with a villager."],
      ["1 redstone dust", "Mine redstone ore deep in the Overworld."],
      ["1 gold ingot", "Mine and smelt raw gold."],
      ["1 Boss Soul", "Defeat the Ancient Guardian in an Overworld spruce biome."],
    ],
    unlock: "The Crystal Scepter, Cherry Blossom Staff, Copper Controller, and Magic Mirror enter your equipment tier. The Nether opens for the next summon’s materials.",
    gear: [
      ["Spider armor", "the full set brings two extra spiders to the fight."],
      ["Turret Remote", "a sentry option that can keep dealing damage while you reposition."],
      ["Amethyst Whip", "repeated minion hits on the marked enemy trigger Crystal Burst."],
    ],
  },
  {
    id: "zoranth-forgotten", name: "Zoranth the Forgotten", tier: "Netherite", act: "V", icon: "skull",
    summon: "Fiery Wither Skull",
    materials: [
      ["3 Utherium Crystals", "Mine Utherium ore in the Undergarden."],
      ["1 lava bucket", "Collect a lava source with an empty bucket."],
      ["2 netherrack", "Mine the exposed terrain in the Nether."],
      ["1 Nether Wart", "Harvest wart growing on soul sand in a Nether fortress."],
      ["1 diamond", "Mine diamond ore in the deepslate layers of the Overworld."],
      ["1 Boss Soul", "Defeat Frostmaw in a snowy Overworld biome."],
    ],
    unlock: "Virentium Summoner armor, Psy Fly, Fairy Staff, Shulkling Staff, and Prismatic Lantern become usable. Psy Fly can intercept projectiles and the fairies grant movement and regeneration buffs.",
    gear: [
      ["Crystal Scepter", "summon a flying Crystal Wisp that can keep firing at range."],
      ["Magic Mirror", "spend two slots on mirrors that repeatedly beam a single target."],
      ["Spider armor", "keep its extra minions active while you dodge the scythe."],
    ],
  },
  {
    id: "elvenite-paladin", name: "Elvenite Paladin", tier: "Elvenite", act: "VI", icon: "helmet",
    summon: "Titan’s Insigna",
    materials: [
      ["3 Khyros’s Goldened Tears", "Defeat the Ender Dragon and open its treasure bag. This detour also starts Hardmode."],
      ["4 Gilded Plates", "Open Goblin Lord Treasure Bags."],
      ["1 Ancient Blueprint", "Search End City chests on the outer End islands."],
      ["1 Boss Soul", "Defeat the Netherite Monstrosity in a Soul Blacksmith in the Nether."],
    ],
    unlock: "The Sculk Mite Staff becomes usable. The Paladin’s treasure bag supplies Elvenite Ingots for Vaedric’s summon.",
    gear: [
      ["Virentium Summoner armor", "the complete set summons an orb above you."],
      ["Shulkling Staff", "its homing shots keep pressure on the Paladin while you avoid stuns."],
      ["Fairy Staff", "three fairies grant Regeneration I, Speed II, and Jump Boost II."],
    ],
  },
  {
    id: "vaedric", name: "Vaedric", title: "The Fallen Wanderer", tier: "Voiderite", act: "VII", icon: "shard",
    summon: "Wanderer’s Fallen Shard",
    materials: [
      ["3 end stone", "Mine the ground on any End island."],
      ["4 ender pearls", "Hunt Endermen on the End islands."],
      ["1 Elvenite Ingot", "Open an Elvenite Paladin Treasure Bag."],
      ["1 Boss Soul", "Defeat the Ender Guardian in a Ruined Citadel in the End."],
    ],
    unlock: "The Imp Staff, Magma Whip, and Hemorrhage unlock. Magma Whip detonates a minion hit on the marked target. Hemorrhage rewards sustained minion hits with healing.",
    gear: [
      ["Sculk Mite Staff", "your newest tier of offensive summon."],
      ["Prismatic Lantern", "use its Verdant flame for healing support through Void Flame damage."],
      ["Virentium Summoner armor", "keep the set’s orb alongside your staff minions."],
    ],
  },
  {
    id: "calamities", name: "The Calamities", tier: "Calamitous", act: "VIII", icon: "orbits",
    summon: "Sigil of Calamity",
    sourceNote: "The Bringer of Doom drops the Sigil in its treasure bag. Gather these materials for its Key of Doom first.",
    materials: [
      ["1 redstone block", "Mine redstone ore for nine dust, or collect a ready-made block."],
      ["1 Voiderite Ingot", "Open Vaedric’s Treasure Bag."],
      ["1 iron nugget", "Break down an iron ingot from smelted raw iron."],
    ],
    unlock: "The Calamitous Core from the treasure bag opens the route to Sanghor and his Stardust Dragon Staff tier. The bag has a 25% chance to contain cores.",
    gear: [
      ["Magma Whip", "trigger splash damage with minion hits when the three bosses cluster."],
      ["Hemorrhage", "switch to this whip for sustain when your minions can keep attacking."],
      ["Prismatic Lantern", "use Verdant for support and direct the rest of your summons onto Chaos first."],
    ],
  },
  {
    id: "sanghor", name: "Sanghor", title: "Lord of Blood", tier: "Blood", act: "IX", icon: "drop",
    summon: "Cocoon of Blood",
    materials: [
      ["1 egg", "Pick up an egg laid by a chicken."],
      ["1 Calamitous Core", "Open Calamities Treasure Bags. Repeat the encounter if the core doesn’t drop."],
      ["1 Nether Wart", "Harvest fortress wart or regrow it on soul sand."],
      ["1 Boss Soul", "Defeat the Obsidilith in its structure on the outer End islands."],
    ],
    unlock: "The Stardust Dragon Staff opens at blood tier. Hunt the Ultra Sniffer for the staff. Repeated summons add segments to the same dragon.",
    gear: [
      ["Magma Whip", "its mark gives your minions an explosive follow-up against Sanghor’s summons."],
      ["Imp Staff", "bring fire support against a boss with a Fire weakness."],
      ["Fairy Staff", "regeneration and speed help you steer clear of the rooting Blood Orbs."],
    ],
  },
  {
    id: "zoranth-newborn", name: "Zoranth Newborn", title: "Of the Zenith", tier: "Helionite", act: "X", icon: "sun",
    summon: "The Sun Emblem",
    materials: [
      ["4 Bloody Ingots", "Open Sanghor’s Treasure Bag."],
      ["1 sunflower", "Pick one in a sunflower plains biome."],
      ["1 Boss Soul", "Defeat Maledictus in a Frosted Prison in the snowy Overworld."],
    ],
    unlock: "Helionite opens the Miniature Sun, Soul Whip, Constellation, Tarot Deck, and Sniffer armor. The full Sniffer set supplies an Ultra Sniffer companion.",
    gear: [
      ["Stardust Dragon Staff", "invest extra slots in dragon segments for one strong summon."],
      ["Hemorrhage", "sustain yourself through minion hits while circling the lightning strikes."],
      ["Virentium Summoner armor", "add its orb to the fight alongside the dragon."],
    ],
  },
  {
    id: "nyxaris", name: "Nyxaris", title: "The Veil of Oblivion", tier: "Shadow", act: "XI", icon: "eclipse",
    summon: "The Corrupted Tear",
    materials: [
      ["1 Helionite Ingot", "Open Zoranth Newborn’s Treasure Bag."],
      ["3 coal", "Mine coal ore in the Overworld."],
      ["1 Khyros’s Goldened Tear", "Open an Ender Dragon Treasure Bag."],
    ],
    unlock: "Nyxaris awards the final class-growth milestone and Shadow Fragments. The pack places its last Summonity equipment gate at Zoranth Newborn.",
    gear: [
      ["Sniffer armor", "its full-set Ultra Sniffer fights alongside your own summons."],
      ["Soul Whip", "land repeated whip hits to build Resistance during long exchanges."],
      ["Stardust Dragon Staff", "focus a segmented dragon on Nyxaris. Carry milk to clear Amaterasu."],
    ],
  },
];

if (typeof module !== "undefined") module.exports = bosses;
