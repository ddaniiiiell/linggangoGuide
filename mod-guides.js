// "after" records a boss milestone on the normal route. "classicAfter" overrides it
// only for the optional Classic Locks modifier. Material and quest milestones are labelled.
const modGuides = [
  {
    id: "ae2", name: "Applied Energistics 2", short: "AE2", version: "15.4.12",
    intro: "Build searchable storage, then automate restocking. Under Standard rules you can build any AE2 storage or autocrafting tier as soon as you have its materials. Classic Locks also requires boss victories for the larger cells and machines.",
    source: ["AE2 autocrafting guide", "https://guide.appliedenergistics.org/1.20.1/ae2-mechanics/autocrafting/"],
    tips: [
      ["A cell filled up early", "Check its item-type count in the tooltip. Differently tagged dungeon gear can each take another type. Put an ME Storage Bus against your gear chest and connect it to a powered ME cable. The terminal can now find gear still stored in that chest."],
      ["Save a meteorite trip", "Mark the meteorite and leave the Flawless Budding Certus Quartz in place. Harvest fully grown clusters there while you make processors at home."],
      ["Make Fluix before the Nether", "If you find a quartz block or pillar, a Mekanism Enrichment Chamber turns it into four Nether Quartz. Drop one Nether Quartz, one redstone dust and one charged Certus Quartz Crystal together in water for two Fluix Crystals."],
      ["Test a processing pattern", "Request one item before queuing a stack. If the job stays active after the machine finishes, check that its output reaches the ME network."],
    ],
    steps: [
      { after: null, title: "Make your first processors", tip: "Find a meteorite for the Inscriber presses and budding Certus. Power a Charger and an Inscriber. Keep some crystals growing while you make logic, calculation and engineering processors." },
      { after: null, title: "Put your loot on a small network", tip: "Power an Energy Acceptor and connect an ME Drive and Terminal with Fluix cable. Start with 1k or 4k item cells. A standard cell holds up to 63 item types, so store unstackable dungeon gear elsewhere." },
      { after: null, classicAfter: "eldorath", title: "Add autocrafting and 16k storage", tip: "Connect a crafting CPU, Pattern Provider and Molecular Assembler. Encode a small recipe first. For Mekanism machines, use a processing pattern and return the finished item to the network. Add a Controller when the eight-channel starter network fills up." },
      { after: null, classicAfter: "zoranth-forgotten", title: "Move bulk items onto 64k cells", tip: "Partition a cell for materials you collect in volume. Several small cells help more than one large cell when item types are the limit. Quantum bridge parts also open at this Classic Locks tier." },
      { after: null, classicAfter: "elvenite-paladin", title: "Scale to 256k cells", tip: "Reserve the largest cells for bulk storage or long crafting jobs. AE2 Things disks have separate pack recipes requiring netherite, a Nether Star and quantum materials. Check JEI before investing in a disk housing." },
      { after: "arion", kind: "Boss preparation", title: "Use the Inscriber for Eldorath", tip: "The pack has a Builder Stone route using a Logic Processor, an emerald and a Calculation Processor. It skips the Boss Soul. The AE2 quest chapter is assigned to Arion when Quest Locks is enabled." },
    ],
  },
  {
    id: "mekanism", name: "Mekanism", short: "Mekanism", version: "10.4.16.80",
    intro: "Start with power and ore processing. Expand into factories, then decide whether your base needs fission, a Digital Miner or antimatter.",
    source: ["Mekanism ore processing guide", "https://wiki.aidancbrady.com/wiki/Ore_Processing"],
    tips: [
      ["Stretch your redstone", "Run redstone through the Enrichment Chamber before feeding it to the Metallurgic Infuser. Enriched Redstone supplies more infusion material per dust."],
      ["Find a stalled transfer", "Check the sending machine’s item output side and auto-eject, then the receiving machine’s input side. Gas, fluid and item connections each have their own settings."],
      ["Keep infusion types separate", "Give redstone and carbon their own Infusers once you automate. Leftover infusion material in a machine can hold up the next recipe."],
      ["Choose how to process iron", "An Enrichment Chamber turns three raw iron into four dust, or one intact iron ore block into two dust. If it stalls on the last one or two raw iron, add enough for a batch of three. Smelt each dust for one ingot."],
    ],
    steps: [
      { after: null, title: "Power the first machines", tip: "Start with a Heat Generator, Metallurgic Infuser and Enrichment Chamber. Use redstone in the Infuser for circuits and enriched alloys. Feed the Chamber’s dust output to a furnace. Stock osmium and iron before expanding." },
      { after: null, classicAfter: "eldorath", title: "Automate the processing line", tip: "Add a Purification Chamber, Crusher and Enrichment Chamber in sequence. Supply oxygen from an Electrolytic Separator. Set each machine’s input and output sides before connecting transporters or an AE2 Pattern Provider." },
      { after: "arion", kind: "Quest chapter", title: "Follow the machinery, gear and storage chapters", tip: "If you turned on Quest Locks, these chapters open here. Standard rules let you start your machines earlier. Keep your power supply ahead of factory upgrades." },
      { after: "eldorath", kind: "Boss preparation", title: "Make Zoranth’s token in the reaction chamber", tip: "Mine three Utherium Crystals in the Undergarden. The Pressurized Reaction Chamber also needs 1,000 mB of lava and 100 mB of sulfuric acid for one Fiery Wither Skull." },
      { after: "zoranth-forgotten", title: "Build Elite factories or start fission", tip: "Elite factories, the Chemical Injection Chamber and fission reactor parts open. Prepare cooling and waste storage before supplying fuel. You can stockpile turbine rotors and blades here. The Pressure Dispersers needed to finish the turbine open after the Elvenite Paladin." },
      { after: "elvenite-paladin", title: "Finish the turbine and slurry line", tip: "Pressure Dispersers unlock for your Industrial Turbine. The Digital Miner, Ultimate factories, Chemical Washer and Crystallizer also open. Send slurry from the Dissolution Chamber through the Washer and Crystallizer. For Vaedric’s shard, feed the Combiner one Elvenite Ingot and four ender pearls." },
      { after: "vaedric", title: "Choose fusion, antimatter or QIO", tip: "Fusion hardware, the SPS, the Antiprotonic Nucleosynthesizer and the QIO Drive Array open. Make polonium for the SPS and plan for sustained power. The pack’s QIO components require Evolved Mekanism Overclocked Control Circuits." },
      { after: "calamities", title: "Expand QIO or build Quantum factories", tip: "The portable QIO Dashboard and larger QIO drives open alongside Evolved Mekanism’s Quantum equipment. If you already store items in AE2, upgrade your factories first." },
      { after: "sanghor", title: "Use Dense factories and make the Sun Emblem", tip: "Evolved Mekanism’s Dense machines and Chemixer open. If your SPS line is running, four Bloody Ingots and 100 mB of antimatter make the Sun Emblem in the Nucleosynthesizer." },
      { after: "zoranth-newborn", title: "Outfit the MekaSuit", tip: "MekaSuit armor, the Meka-Tool and late modules are usable. Start with energy capacity and mobility. The pack also offers a Module Base route using Helionite. Keep the pieces charged before entering Nyxaris’s arena." },
    ],
  },
  {
    id: "goety", name: "Goety", short: "Goety", version: "2.5.60.2",
    intro: "Turn minion kills into Soul Energy, raise servants and build a ritual setup that can make several of your boss tokens.",
    source: ["Necroturgy in Goety’s Black Book", "https://github.com/Polarice3/Goety-2/blob/1.20/src/main/resources/assets/goety/patchouli_books/black_book/en_us/entries/rituals/necroturgy_ritual.json"],
    tips: [
      ["Bank souls between bosses", "Keep a Totem of Roots in your hotbar or charm slot while your Puppeteer minions clear mobs. Put the charged totem in the Cursed Cage directly below your Dark Altar when you need to power a ritual."],
      ["Prepare your first undead ritual", "Work at night. Near the altar, place 16 non-wooden slabs, eight planted flower pots and 16 Grave Soil or sculk blocks. Look for Grave Soil in Goety graveyards. Bring spare soil because a completed ritual can turn it into Dark Dirt."],
      ["Budget the whole ritual", "Multiply the souls per second in JEI by the duration. A 30-second ritual at 5 souls per second needs 150 Soul Energy. Load the pedestals first and place the central item on the altar last."],
      ["Keep your servants on the boss", "Use a whip hit to redirect your servants after adds appear. Reapply the mark when you switch targets."],
      ["Choose a daytime undead set", "After Goblin Lord, the Nameless Crown and Cape can replace the Necro pieces if you have read the Forbidden Scroll. Save two extra Forbidden Pieces for each upgrade. For nighttime fights, you can keep the cheaper Necro set."],
    ],
    steps: [
      { after: null, title: "Start collecting souls", tip: "Soul Harvest gives a Puppeteer two Goety souls per minion kill. Start with a Totem of Roots. Find its Ectoplasm in Goety graveyard treasure or Crypt urns. You can already use a Dark Wand. The belt-slot Focus Bag holds ten foci. Upgrade to a Focus Pack if you need twenty." },
      { after: "iron-colossus", title: "Raise zombies or skeletons", tip: "Set up a Dark Altar above a charged Cursed Cage. Use the nighttime Necroturgy setup for a Rotting Focus (zombies) or Osseous Focus (skeletons). Your Minion Damage and whip targeting work with servants. A full Totem of Souls in your hotbar also gives you a way to survive a fatal hit.",
        foci: [
          ["Undead", "Rotting calls zombies, Osseous calls skeletons, Vanguard calls vanguards, Blackguard calls blackguards and Skull calls haunted skulls."],
          ["Flying servants", "Phantasm calls phantoms, Spooky calls wraiths, Reaping calls reapers, Blazing calls blazes and Vexing calls allied vexes."],
          ["Other summons", "Frostborn raises an ice golem. Slimy calls slimes, Carrion calls carrion flies and Whispering calls whisperers."],
          ["Goety Cataclysm", "Cursed Grave, Cursed Cairn and Cursed Tomb call regular, elite and royal draugr respectively."],
        ] },
      { after: "goblin-lord", title: "Keep and command your servants", tip: "Summon undead while wearing the Necro Cape so they can heal from your souls. Give a Soul Healer to a bound illager for self-healing. Order commands up to eight saved servants together. Troop recalls servants of one type. The Soul Jar and a Magic ritual for the Emerald Totem also open." },
      { after: "goblin-lord", kind: "Servant mechanics", title: "Build a permanent roster", tip: "Bound illagers start with a cap of two. Each Keeper adds one up to eight, so this victory brings the cap to four. For cross-mod reanimation rituals, defeat the original creature yourself before attempting to raise its servant.",
        foci: [["Goety Awaken", "Creeper calls a creeper servant, Killer calls killer rabbits, Infestation hatches silverfish servants and Torment calls a tormentor."]] },
      { after: "arion", title: "Specialize your staff and fight Goety mobs", tip: "The Necro Staff, several elemental staffs, Transfer Gem and Command Horn open. Natural Goety mob spawns begin here. Build around one servant school before spending souls on several staffs.",
        foci: [["Aquatic servants", "Guardian calls a guardian. Goety Cataclysm’s Kakoúrgos calls Urchinkin, Kyría calls Cindaria and Polemistís calls mounted Symbioctos."], ["Deeplings", "Sunken Current calls brutes. Sunken Tribune calls priests or warlocks."]] },
      { after: "eldorath", title: "Build the Necro Brazier", tip: "The Brazier and Nether Staff open alongside the Ghastly Focus for temporary Mini-Ghasts. The pack’s Brazier recipe uses Utherium, a diamond, Nether Wart and 3,000 souls for Zoranth’s Fiery Wither Skull.",
        foci: [["Flying support", "Ghastly calls Mini-Ghasts. Crouch-cast to dismiss them."], ["Goety Awaken", "Deepdark Vermin calls sculk centipedes and leeches. Shattered calls shattered servants."]] },
      { after: "zoranth-forgotten", title: "Upgrade the Necro Staff", tip: "The Nameless Staff, Heart of the Night and Wither Skull Focus open. Read the Forbidden Scroll before attempting the staff ritual. Save a Necro Staff, Heart of the Night and Forbidden Pieces for it. Lichdom and Revelation have quest chapters here if Quest Locks is enabled." },
      { after: "elvenite-paladin", title: "Summon End servants", tip: "The Void Staff and Philosopher’s Stone open. Pair the staff with a Void Crown to keep void summons around. The stone is an ingredient in the End ritual for Vaedric’s shard.",
        foci: [["Void servants", "Watching calls watchlings, Snaring calls snarelings and Blasting calls blastlings."], ["Goety Awaken", "Stare calls an Enderman servant."]] },
      { after: "vaedric", title: "Use the Philosopher’s Mace", tip: "The mace opens for mining and collecting gold nuggets from mobs. Keep a servant staff or whip for boss combat." },
      { after: "calamities", title: "Use Revelation’s Broken Halo", tip: "The Broken Halo and Bow of Revelation open. If you obtain the halo, an Expert Nether ritual can use it with a Calamitous Core, an egg and Nether Wart for Sanghor’s Cocoon of Blood." },
    ],
  },
  {
    id: "ars", name: "Ars Nouveau", short: "Ars Nouveau", version: "4.12.7",
    intro: "Start with a handheld mining spell, build a crossbow for distant blocks, then spend higher-tier glyphs on the jobs you do most.",
    source: ["Ars Nouveau crossbow reference", "https://ars.guide/book/spell_casting/spell_crossbow/"],
    tips: [
      ["Recover distant drops", "Put Item Pickup after Break. Aim at the stone face across a gap and collect the drops from the impact area."],
      ["Keep a narrow mining spell", "Save a single-block Break beside your tunnel spell. Use the precise version around machines, chests and exposed lava."],
      ["Make Source Gems while exploring", "Leave lapis or amethyst in an Imbuement Chamber. A nearby filled Source Jar speeds up the work."],
      ["Power the mining crossbow project", "Place an Agronomic Sourcelink beside growing crops and a Source Jar beside the link. Growth fills the jar. Put the jar near your Imbuement Chamber to supply the 2,000 Source for Manipulation Essence. Bring arrows and player mana when you take the finished crossbow mining."],
    ],
    crossbow: [
      ["Prepare the essence", "Put a Source Gem in an Imbuement Chamber with a stone button, redstone dust and a clock on nearby pedestals. The Manipulation Essence recipe lists 2,000 Source."],
      ["Make the crossbow", "Place an Enchanting Apparatus on an Arcane Core. Within three blocks, put one gold block, one Source Gem Block and one Manipulation Essence on separate Arcane Pedestals. Use a vanilla crossbow on the apparatus. This last craft costs zero Source."],
      ["Inscribe the mining spell", "Save a spell containing just Break in your spellbook and select its slot. Put the Enchanter’s Crossbow on a Scribe’s Table, then sneak-use the selected book on the table. Leave the casting form empty because the crossbow supplies Projectile."],
      ["Load and test", "Bring ordinary arrows and enough player mana. Load the crossbow, then fire at a stone face. Mana is charged when loading. To collect distant drops, rescribe it with Break → Item Pickup."],
      ["Widen it after Eldorath", "Learn AOE with the Mage’s Spell Book and inscribe Break → AOE → Item Pickup. Add Pierce immediately after AOE for depth. Keep the single-block spell saved for precise shots."],
    ],
    tools: [
      ["Starting out · Novice book or Stone Paxel", "Save Touch → Break for digging and Touch → Fell for trees once you learn Fell. A Mekanism Tools Stone Paxel combines the pick, axe and shovel jobs in one slot while mana recharges."],
      ["Iron Colossus · Iron Paxel and Amplify", "The Iron Paxel is a worthwhile first physical upgrade for iron-tier ores. Add Amplify after Break for harder blocks. Keep the iron tool for long stretches without mana."],
      ["Goblin Lord · optional Gilded Paxel", "Gold-tier tools open. Keep your Iron Paxel if it handles your current blocks. The Gilded Paxel uses three Gilded tools, so save those materials if you are close to Arion."],
      ["Arion · Enchanter’s Crossbow", "Keep the same hand tool. Build the crossbow when you regularly need to mine across gaps, reach high ceilings or bring drops back with Item Pickup."],
      ["Eldorath · Mage’s book and Diamond Paxel", "This is the big excavation upgrade. Save Touch → Break → AOE → Pierce for tunneling and Touch → Break → Extract for intact blocks. The Diamond Paxel is a useful backup for obsidian and becomes the base for the Netherite Paxel."],
      ["Zoranth the Forgotten · Netherite Paxel or Archmage book", "Upgrade the Diamond Paxel if it sees heavy use. Keep your Tier 2 mining spells. The expensive Archmage upgrade pays off when you want utility such as Self → Blink for movement."],
      ["Elvenite Paladin · optional Elvenite Paxel", "It takes an Elvenite pick, axe and shovel. Upgrade if you already use those tools and want the hotbar space. Otherwise keep the Netherite Paxel and spend your first Elvenite Ingot on boss progression."],
      ["Vaedric and the Calamities · powered or manual mining", "Vaedric opens the Atomic Disassembler and Voiderite Paxel. Choose the Disassembler if your base can recharge it between trips. Keep that choice through the Calamities."],
      ["Sanghor · optional Bloody Paxel", "A manual upgrade if you have spare Bloody Ingots. Save four ingots for the standard Sun Emblem route before spending them on a second mining tool."],
      ["Zoranth Newborn and Nyxaris · endgame", "Helionite Paxel and Mekanism’s configurable Meka-Tool are options after Newborn. Invest in the Meka-Tool for modules and powered mining. Through Nyxaris, a charged Disassembler or your existing paxel is still a reasonable backup to the mining crossbow."],
    ],
    steps: [
      { after: null, title: "Make a Novice Spell Book", tip: "Linggango’s recipe uses a book and four stone tools: pickaxe, axe, shovel and sword. Save Touch → Break for mining by hand. Both glyphs are already learned." },
      { after: null, classicAfter: "iron-colossus", title: "Set up the Enchanting Apparatus", tip: "Start an Imbuement Chamber for Source Gems. Add an Arcane Core, Enchanting Apparatus and three pedestals for the crossbow project. Classic Locks opens the Core and Apparatus after Iron Colossus." },
      { after: "iron-colossus", title: "Mine harder blocks with Amplify", tip: "At the Scribe’s Table, the pack’s Amplify glyph costs an iron pickaxe and 27 experience points. Learn the glyph and save Touch → Break → Amplify. Add Item Pickup when retrieving drops takes longer than mining." },
      { after: "iron-colossus", kind: "Boss preparation", title: "Use Source for the Goblin Lord’s Strange Coin", tip: "The Enchanting Apparatus route uses one Colossal Iron Ingot, four gold ingots, two Source Gems and 2,000 Source. Pick Ars Nouveau in the Goblin Lord’s summon menu to follow it." },
      { after: "goblin-lord", title: "Move Source around your base", tip: "Source Relays and the Ritual Brazier open. Put the relays between your source production and your workshop if moving jars by hand is slowing you down." },
      { after: "arion", title: "Build the mining crossbow", tip: "The Enchanter’s Crossbow opens. Inscribe Break for a single-block shot or Break → Item Pickup for ranged gathering. A Novice Spell Book is enough to inscribe it." },
      { after: "arion", title: "Equip the Focus of Summoning", tip: "Ars Nouveau’s Focus of Summoning opens at this tier. Use it when casting Ars summons to increase their duration and power. Keep a mining spell in another book slot for exploring." },
      { after: "eldorath", title: "Upgrade to the Mage’s Spell Book for tunnels", tip: "Upgrade the Novice book with one obsidian, three diamonds, two quartz blocks and two blaze rods. Tier 2 adds AOE and Pierce for excavation, Extract for Silk Touch and Luck for ore drops. Put Extract and Luck in separate spells." },
      { after: "zoranth-forgotten", title: "Choose whether to make the Archmage Spell Book", tip: "The upgrade takes your Mage’s book, a Nether Star, Wilden Tribute, Totem of Undying, two emeralds and three ender pearls. Tier 2 already covers tunnel mining. Upgrade for Tier 3 utility such as Blink for movement or Intangible for temporary passages." },
      { after: "zoranth-newborn", title: "Consider the Creative Spell Book", tip: "The Helionite gate opens. The pack recipe still requires ten Archmage books, a Linggangoonium Ingot and 100,000 Source. Keep the Mage’s or Archmage book for ordinary mining while collecting those materials." },
    ],
  },
];

function stageAfter(step, classic) {
  return classic && step.classicAfter ? step.classicAfter : step.after;
}

function followedMilestones(guide, bossIds, defeatedCount, classic) {
  const reached = new Map();
  const upcoming = new Map();
  for (const step of guide.steps) {
    const tier = bossIds.indexOf(stageAfter(step, classic)) + 1;
    const group = tier <= defeatedCount ? reached : upcoming;
    if (!group.has(tier)) group.set(tier, []);
    group.get(tier).push(step);
  }
  const history = [...reached.entries()].sort(([a], [b]) => b - a);
  const [latest, available] = history[0] || [-Infinity, []];
  const next = Math.min(...upcoming.keys());
  return { history, latest, available, next, upcoming: upcoming.get(next) || [] };
}

if (typeof module !== "undefined") module.exports = { modGuides, stageAfter, followedMilestones };
