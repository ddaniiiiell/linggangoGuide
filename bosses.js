// Act order and gear gates follow the installed Linggango 6.6.9 pack.
// Each material list is one complete default summon recipe or encounter drop.
const bosses = [
  {
    id: "iron-colossus", name: "Iron Colossus", tier: "Iron", act: "I", icon: "anvil",
    summon: "Iron Remote",
    sourceNote: "The Iron Remote needs no Boss Soul.",
    materials: [
      ["4 iron ingots", "Mine iron ore with a stone pickaxe or better. Smelt the raw iron."],
      ["1 small flower", "Pick a poppy, dandelion, or another single-block flower in the Overworld."],
    ],
    unlock: "Parrot Staff, Spinal Whip and Obsidian armor become usable. Goety’s Dark Altar opens for servant rituals.",
    staffAdvice: "Make the Parrot for flying enemies. Keep the Slime for grounded fights where it can keep landing hits.",
    staffs: [
      ["Parrot Staff vs. Slime Staff", "The Parrot has 13 base damage and a 35–69 tick cooldown. The Slime has 9.2 and 25–49 ticks. Their average damage per second is similar if every hit lands. Flight makes the Parrot worth taking to Swampjaw."],
    ],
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
      ["1 Inferium Ingot or 1 Boss Soul", "For the fight-free option, mine Prosperity and Inferium ore for the ingot. For a soul, use Fossil Bait to call Swampjaw and take your Parrot."],
    ],
    souls: {
      baseline: "All four have 12 base armor. With a Parrot, Swampjaw is the most forgiving fight. Use an Inferium Ingot if you’d prefer to skip it.",
      options: [
        ["Swampjaw", "450 HP. Your Parrot can follow it overhead. Dodge its dive, then whip-mark it during recovery."],
        ["Ferrous Wroughtnaut", "302 HP. The lowest-health option rewards a hit to its exposed back after the axe slam. Summons struggle to time that opening."],
        ["Overgrown Colossus", "450 HP. Its Mossy Golems give your minions extra targets. Bring a whip to keep them on the boss."],
        ["Skeletosaurus", "450 HP. Its nest is in the Nether, which opens after Eldorath on the normal route."],
      ],
    },
    unlock: "Gold opens the Conductive Staff and Gnome Hat on a Stick. The hat drops from Gob, King of Gnomes.",
    staffAdvice: "Use the Copper Golem for grounded bosses. If you already have the Gnome Hat, its fast hits are competitive. Keep the Parrot for airborne targets.",
    staffs: [
      ["Conductive Staff", "The Copper Golem hits for 6.5 every 20 ticks within 2.5 blocks. On a target it can reach continuously, it outpaces the Slime’s slower attacks."],
      ["Gnome Hat on a Stick", "5.7 damage every 12–23 ticks. Its average output with continuous contact is close to the Golem’s. The faster hits suit effects triggered by minion attacks."],
    ],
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
      ["1 Boss Soul", "Defeat the Dune Sentinel in a desert Ruined Pyramid. It stays in place for your Copper Golem while you dodge its bombs."],
    ],
    souls: {
      baseline: "All four have 550 base HP and 15 armor. With a Gold-tier melee summon, the Dune Sentinel gives you the most predictable target.",
      options: [
        ["Dune Sentinel", "A stationary cannon. Send the Golem or Gnome into melee and keep moving clear of the blasts. Its projectile immunity makes ranged shots a poor choice."],
        ["Frostbitten Golem", "A good second choice if you find a Frostbitten Temple first. Circle its ice attacks and keep your distance to avoid being frozen."],
        ["Bellringer", "It flies and changes position, costing ground minions attack time. A Parrot makes this route more practical."],
        ["Sandworm", "Its time underground interrupts minion attacks. Reapply the whip mark when it surfaces."],
      ],
    },
    unlock: "Spider armor adds two spiders with the full set. The Amethyst Whip also unlocks. If Quest Locks is enabled, the AE2 and Mekanism quest chapters open here.",
    staffAdvice: "Switch to the Spider for sustained melee against slow targets. Take the Turret when the boss will stay in its line of fire.",
    staffs: [
      ["Spider Staff", "5.6 damage every 14 ticks, with poison against susceptible enemies. It attacks faster than the Copper Golem but needs to get within 1.35 blocks."],
      ["Turret Remote", "4 damage every 10 ticks. It can match the Spider’s base output from a fixed position. Keep a mobile summon for bosses that leave its firing lane."],
    ],
    gear: [
      ["Conductive Staff", "its Copper Golem can connect from 2.5 blocks away. Mark Arion again when a charge carries him past it."],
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
      ["1 Boss Soul", "Find the Ancient Guardian in an Ancient Stronghold in the Overworld. Let your Spider or Turret work while you sidestep its anchor."],
    ],
    souls: {
      baseline: "All four have 750 base HP and 18 armor. The Ancient Guardian gives Emerald-tier minions the most consistent ground target.",
      options: [
        ["Ancient Guardian", "The anchor slam has a visible windup. Move outside its reach and keep your whip mark on the boss when silverfish appear."],
        ["Cumulonimbus, the Cloud Golem", "Charges and flying slams interrupt melee contact. If you know the fight, bring a Spider in for the recovery after its lightning beam."],
        ["Rosalyne, Blade of Dusk", "Her spirits interrupt damage to the boss. You have to redirect summons to the spirits before returning to Rosalyne."],
        ["Umvuthi the Sunbird", "He stays put, but his followers can heal and shield him. Whip-mark the supporting cranes as they arrive."],
      ],
    },
    unlock: "The Diamond tier adds four summons. The Nether opens for the next token’s materials.",
    staffAdvice: "Switch to the Crystal Scepter for mobile ranged damage. Try the Magic Mirror on a single marked boss if you can spare two slots.",
    staffs: [
      ["Crystal Scepter", "The flying Wisp shoots for 10 damage every 20 ticks. It hits harder than the Turret and can travel with you."],
      ["Cherry Blossom Staff", "The Petal Swarm swoops for 9 damage every 18 ticks. Its base rate matches the Wisp’s when both connect. Pick it when enemies cluster in its path."],
      ["Magic Mirror", "10 base damage for a two-slot pair. The beam hits as it travels between mirrors, so the boss’s position affects the hit rate. Use two Wisps if you need them to chase separate targets."],
      ["Copper Controller", "The drone has 0 base staff damage. Each gives +2 armor or +10% movement speed with a summon weapon held. Use it when surviving or dodging is the bottleneck."],
    ],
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
      ["1 Boss Soul", "Find Frostmaw asleep in a snowy Overworld biome. Ready your summons before waking it and move sideways out of its ice breath."],
    ],
    souls: {
      baseline: "Each route totals 1,000 base HP with 22 armor. Frostmaw lets you set up a full Diamond-tier squad before the fight starts.",
      options: [
        ["Frostmaw", "A single large target for your Wisp or mirrors. Circle its breath and keep clear of the swipes."],
        ["Dame Fortuna", "Her card and shuffle phases give minions fewer openings. Pick her if you’re comfortable reading the card patterns."],
        ["The Dead King", "His spells and reinforcements demand more dodging and target switching."],
        ["Old Champion’s Remains", "Defeat the 600-HP champion, then the 400-HP Frenzied Shade for the soul. The Shade is weak to Arcane, giving your Puppeteer and its minions a 12% attunement bonus in that phase."],
      ],
    },
    unlock: "Virentium Summoner armor and four new summon items become usable.",
    staffAdvice: "Upgrade the Crystal Wisp to a Shulkling for ranged boss damage. Use a support summon when dodging, healing or projectile pressure costs you attacks.",
    staffs: [
      ["Shulkling Staff", "21.6 damage every 36 ticks with homing shots, up from the Wisp’s 10 every 20. The slower hits still give a higher base rate and can follow moving targets."],
      ["Fairy Staff", "Two slots buy three fairies with regeneration, speed and jump boost. Choose them when dodging or healing costs you more time than losing two attackers."],
      ["Psy Fly", "Intercepts up to four projectiles in ten seconds. Bring it against volleys. A Shulkling contributes more against a melee boss."],
      ["Prismatic Lantern", "Verdant heals and grants +20% minion attack speed when minion hits charge its pulse. Cinder handles groups, Soul seeks targets, and Witch slows and pulls."],
    ],
    gear: [
      ["Crystal Scepter", "summon a flying Crystal Wisp that can keep firing at range."],
      ["Magic Mirror", "optional if you can spare two slots for one target. Otherwise keep the Crystal Wisps."],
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
      ["1 Boss Soul", "Fight the Netherite Monstrosity at a Soul Blacksmith in the Nether. Keep it away from lava that it can absorb."],
    ],
    souls: {
      baseline: "All four have 1,300 base HP and 28 armor. The Monstrosity is the easiest target to keep in a Shulkling’s sights if you can control the lava.",
      options: [
        ["Netherite Monstrosity", "Large and slow. Kite along solid ground within its configured 18-block damage limit and move when it winds up a slam."],
        ["Returning Knight", "Its projectile defenses make a Shulkling less dependable. Bring contact minions and step clear of its area slams."],
        ["Echo of Tyros, First Flamebearer", "His fire spells make positioning harder. Take this route if you already have fire protection and know the casting patterns."],
        ["Night Lich", "It flies and summons phantoms. Homing shots can follow it, but you’ll spend more time keeping the right target marked."],
      ],
    },
    unlock: "The Paladin’s bag supplies Elvenite Ingots for Vaedric’s summon.",
    staffAdvice: "Keep the Shulkling for Vaedric’s teleports. Switch to the Sculk Mite for a grounded boss that stays inside its short reach.",
    staffs: [
      ["Sculk Mite Staff vs. Shulkling Staff", "The Mite hits for 9.8 every 14 ticks within 1.35 blocks. It has the higher base rate in uninterrupted melee, but chasing wastes that advantage. The Shulkling fires homing shots for 21.6 every 36 ticks."],
    ],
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
      ["1 Boss Soul", "Fight the Ender Guardian in a Ruined Citadel in the End. Send Sculk Mites into melee and sidestep its slams."],
    ],
    souls: {
      baseline: "All four have 1,700 base HP and 34 armor. Pick the Ender Guardian for contact minions, or the Harbinger if you prefer to fight from farther away.",
      options: [
        ["Ender Guardian", "A land fight in the same dimension as the shard’s other materials. Its 12-block damage cutoff and projectile defenses favor contact summons."],
        ["The Harbinger", "Its 35-block damage cutoff gives more room to dodge missiles. Keep a contact summon for its projectile-resistant phase."],
        ["The Leviathan", "The underwater arena complicates movement and pet positioning. Consider it if you already have an aquatic loadout."],
        ["Fallen Icon", "Fast attacks and a phase change make it harder to maintain contact or safely refresh your whip mark."],
      ],
    },
    unlock: "Magma Whip triggers an explosion on a minion hit. Hemorrhage turns sustained minion hits into healing.",
    staffAdvice: "Add the Imp Staff for hard-hitting fire support. Keep the Shulkling for mobile targets and the Mite for sustained melee.",
    staffs: [
      ["Imp Staff vs. Shulkling Staff", "The Imp has 34 base damage every 30–50 ticks against the Shulkling’s 21.6 every 36. Favor the Imp when its shots connect and the enemy is vulnerable to fire, especially Sanghor."],
    ],
    gear: [
      ["Shulkling Staff", "homing shots can follow Vaedric after a teleport. The Sculk Mite loses attacks while it chases."],
      ["Prismatic Lantern", "use its Verdant flame for healing support through Void Flame damage."],
      ["Virentium Summoner armor", "keep the set’s orb alongside your staff minions."],
    ],
  },
  {
    id: "calamities", name: "The Calamities", tier: "Calamitous", act: "VIII", icon: "orbits",
    summon: "Sigil of Calamity",
    sourceNote: "The Bringer of Doom’s treasure bag supplies the Sigil. Gather these materials for its Key of Doom. Neither step needs a Boss Soul.",
    materials: [
      ["1 redstone block", "Mine redstone ore for nine dust, or collect a ready-made block."],
      ["1 Voiderite Ingot", "Open Vaedric’s Treasure Bag."],
      ["1 iron nugget", "Break down an iron ingot from smelted raw iron."],
    ],
    unlock: "The Calamitous Core from the treasure bag opens the route to Sanghor and his Stardust Dragon Staff tier. The bag has a 25% chance to contain cores.",
    staffAdvice: "This act opens no new Summonity staff. Bring your Imp to Sanghor for its fire attacks and keep a support summon if you need healing.",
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
      ["1 Boss Soul", "Defeat the Obsidilith on the outer End islands. Bring a pickaxe for the runes that shield it."],
    ],
    souls: {
      baseline: "All four have 2,400 base HP and 40 armor. The Obsidilith stays in place, so your ranged summons can resume hitting it as soon as you break its shield.",
      options: [
        ["Obsidilith", "Use a Shulkling and break the runes on its pillars yourself. Its fire resistance makes this a good fight to put the Imp away."],
        ["Nether Gauntlet", "Its exposed eye is the damage window. Minions have a harder time hitting it consistently as it turns and punches."],
        ["Ancient Remnant", "Charges and stomps make close range dangerous. Its 14-block damage cutoff limits how far back you can fight."],
        ["Monarch of Chaos", "Projectile barrages and decaying ground make it harder for you and your ground minions to hold position."],
      ],
    },
    unlock: "Blood tier opens the Stardust Dragon Staff. Hunt the Ultra Sniffer for the drop.",
    staffAdvice: "Switch to the Stardust Dragon for a single boss if you can invest several slots. Keep a support summon when you need sustain.",
    staffs: [
      ["Stardust Dragon Staff", "106.7 base damage with a 10% bonus per segment. Each extra cast invests another slot in the same dragon. It deals damage on fly-throughs, so a large target that stays in its path is ideal."],
    ],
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
      ["1 Boss Soul", "Follow a Void Lily’s pollen to the Void Blossom’s underground cavern in the Overworld. Mark the Blossom, then clear its healing flowers."],
    ],
    souls: {
      baseline: "All five have 3,200 base HP and 45 armor. The rooted Void Blossom is the easiest target for a segmented dragon while you handle the arena.",
      options: [
        ["Void Blossom", "The boss stays marked in one place. Circle the arena and break each wave of healing flowers while the dragon attacks."],
        ["Maledictus", "A mobile opponent with a 12-block damage cutoff. Your Puppeteer has less room to dodge than in the Blossom cavern."],
        ["Ignis", "Shield timings, fire resistance and a 15-block cutoff make it a demanding matchup for an Imp or ranged squad."],
        ["Decaying King", "Fire resistance and sweeping attacks punish an Imp or a group of melee summons clustered at its feet."],
        ["Scylla", "Its 10-block damage cutoff leaves little safe distance for directing summons."],
      ],
    },
    unlock: "Soul Whip, Constellation, Sniffer armor and four summon weapons unlock. The full armor set adds an Ultra Sniffer.",
    staffAdvice: "Keep the segmented Dragon for Nyxaris. The new staffs offer faster hits, more attackers or homing fire. Nyxaris resists fire.",
    staffs: [
      ["Sanguine Staff", "The Bat has 4 base damage and a 4-tick cooldown. Pick it to trigger minion-hit effects frequently, particularly if Hemorrhage is keeping you alive."],
      ["Tarot Deck", "Four slots summon eight cards with 20 base damage. Try it for repeated minion hits if you can spare four dragon segments. Cards can miss on a pass."],
      ["Warriors Arsenal", "Five slots summon nine swords with 14 base damage. They dash at targets in sequence. Choose it for repeated-hit effects if you can spare the slots. Only one Arsenal can be active."],
      ["Miniature Sun", "33 base damage with a 35-tick starting cooldown. Extra slots add homing flares and increase fire rate. Save it for targets that take fire damage readily."],
    ],
    gear: [
      ["Stardust Dragon Staff", "invest extra slots in dragon segments for one strong summon."],
      ["Hemorrhage", "sustain yourself through minion hits while circling the lightning strikes."],
      ["Virentium Summoner armor", "add its orb to the fight alongside the dragon."],
    ],
  },
  {
    id: "nyxaris", name: "Nyxaris", title: "The Veil of Oblivion", tier: "Shadow", act: "XI", icon: "eclipse",
    summon: "The Corrupted Tear",
    sourceNote: "The Corrupted Tear needs a Dragon tear. There’s no interchangeable Boss Soul in this recipe.",
    materials: [
      ["1 Helionite Ingot", "Open Zoranth Newborn’s Treasure Bag."],
      ["3 coal", "Mine coal ore in the Overworld."],
      ["1 Khyros’s Goldened Tear", "Open an Ender Dragon Treasure Bag."],
    ],
    unlock: "Nyxaris awards the final class-growth milestone and Shadow Fragments. The pack places its last Summonity equipment gate at Zoranth Newborn.",
    staffAdvice: "No further staff unlocks here. Keep the Dragon for single bosses or the Sanguine Bat for frequent whip effects when revisiting earlier fights.",
    gear: [
      ["Sniffer armor", "its full-set Ultra Sniffer fights alongside your own summons."],
      ["Soul Whip", "land repeated whip hits to build Resistance during long exchanges."],
      ["Stardust Dragon Staff", "focus a segmented dragon on Nyxaris. Carry milk to clear Amaterasu."],
    ],
  },
];

if (typeof module !== "undefined") module.exports = bosses;
