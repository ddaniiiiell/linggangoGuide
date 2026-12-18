// "after" records a boss milestone on the normal route. "classicAfter" overrides it
// only for the optional Classic Locks modifier. Material and quest milestones are labelled.
const modGuides = [
  {
    id: "ae2", name: "Applied Energistics 2", short: "AE2", version: "15.4.12",
    intro: "Build searchable storage and automate restocking. Standard rules leave the storage and autocrafting tiers open from the start. Classic Locks adds boss requirements to the larger cells and machines.",
    source: ["AE2 autocrafting guide", "https://guide.appliedenergistics.org/1.20.1/ae2-mechanics/autocrafting/"],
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
    source: ["Goety ritual reference", "https://goety.wiki.gg/wiki/Rituals"],
    steps: [
      { after: null, title: "Start collecting souls", tip: "Soul Harvest gives a Puppeteer two Goety souls per minion kill. Look for the Black Book and a soul-storage totem. A Dark Wand can be used before the first Keeper. The Dark Altar has its own gate." },
      { after: "iron-colossus", title: "Raise zombies or skeletons", tip: "Set up a Dark Altar, pedestals and a powered Cursed Cage. Follow the Black Book’s Necroturgy setup for a Rotting Focus (zombies) or Osseous Focus (skeletons). Your Minion Damage and whip targeting also work with servants.",
        foci: [
          ["Undead", "Rotting calls zombies, Osseous calls skeletons, Vanguard calls vanguards, Blackguard calls blackguards and Skull calls haunted skulls."],
          ["Flying servants", "Phantasm calls phantoms, Spooky calls wraiths, Reaping calls reapers, Blazing calls blazes and Vexing calls allied vexes."],
          ["Other summons", "Frostborn raises an ice golem. Slimy calls slimes, Carrion calls carrion flies and Whispering calls whisperers."],
          ["Goety Cataclysm", "Cursed Grave, Cursed Cairn and Cursed Tomb call regular, elite and royal draugr respectively."],
        ] },
      { after: "goblin-lord", title: "Keep and command your servants", tip: "The Necro Cape, Soul Jar, Soul Healer and Order and Troop Foci open. Use Order to direct a saved group and Troop to recall one servant type. A Soul Healer lets a bound illager heal itself and share souls. A Magic ritual also offers an Emerald Totem route." },
      { after: "goblin-lord", kind: "Servant mechanics", title: "Build a permanent roster", tip: "Bound illagers start with a cap of two. Each Keeper adds one up to eight, so this victory brings the cap to four. For cross-mod reanimation rituals, defeat the original creature yourself before attempting to raise its servant.",
        foci: [["Goety Awaken", "Creeper calls a creeper servant, Killer calls killer rabbits, Infestation hatches silverfish servants and Torment calls a tormentor."]] },
      { after: "arion", title: "Specialize your staff and fight Goety mobs", tip: "The Necro Staff, several elemental staffs, Transfer Gem and Command Horn open. Natural Goety mob spawns begin here. Build around one servant school before spending souls on several staffs.",
        foci: [["Aquatic servants", "Guardian calls a guardian. Goety Cataclysm’s Kakoúrgos calls Urchinkin, Kyría calls Cindaria and Polemistís calls mounted Symbioctos."], ["Deeplings", "Sunken Current calls brutes. Sunken Tribune calls priests or warlocks."]] },
      { after: "eldorath", title: "Build the Necro Brazier", tip: "The Brazier and Nether Staff open alongside the Ghastly Focus for temporary Mini-Ghasts. The pack’s Brazier recipe uses Utherium, a diamond, Nether Wart and 3,000 souls for Zoranth’s Fiery Wither Skull.",
        foci: [["Flying support", "Ghastly calls Mini-Ghasts. Crouch-cast to dismiss them."], ["Goety Awaken", "Deepdark Vermin calls sculk centipedes and leeches. Shattered calls shattered servants."]] },
      { after: "zoranth-forgotten", title: "Upgrade the Necro Staff", tip: "The Nameless Staff, Heart of the Night and Wither Skull Focus open. The staff takes a Necro Staff, Heart of the Night and Forbidden Pieces. Lichdom and Revelation have quest chapters here if Quest Locks is enabled." },
      { after: "elvenite-paladin", title: "Summon End servants", tip: "The Void Staff and Philosopher’s Stone open. Pair the staff with a Void Crown to keep void summons around. The stone is an ingredient in the End ritual for Vaedric’s shard.",
        foci: [["Void servants", "Watching calls watchlings, Snaring calls snarelings and Blasting calls blastlings."], ["Goety Awaken", "Stare calls an Enderman servant."]] },
      { after: "vaedric", title: "Use the Philosopher’s Mace", tip: "The mace opens for mining and collecting gold nuggets from mobs. Keep a servant staff or whip for boss combat." },
      { after: "calamities", title: "Use Revelation’s Broken Halo", tip: "The Broken Halo and Bow of Revelation open. If you obtain the halo, an Expert Nether ritual can use it with a Calamitous Core, an egg and Nether Wart for Sanghor’s Cocoon of Blood." },
    ],
  },
];

function stageAfter(step, classic) {
  return classic && step.classicAfter ? step.classicAfter : step.after;
}

if (typeof module !== "undefined") module.exports = { modGuides, stageAfter };
