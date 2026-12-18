"use strict";

// Each list is one craft or one complete armor set. Quantities are inputs in
// the installed 6.6.9 recipes. Ritual and smithing setups are reusable.
const gearPlans = [

  // Starting equipment
  { id: "summonity:slime_staff", name: "Slime Staff", after: null, startingKit: true, needs: ["2 × Slimeball", "3 × Stick"] },
  { id: "summonity:leather_whip", name: "Leather Whip", after: null, startingKit: true, needs: ["2 × Animal Leather", "1 × Iron Ingot"] },
  { id: "minecraft:leather_armor_set", name: "Leather armor", after: null, needs: ["24 × Animal Leather"] },

  // After Iron Colossus
  { id: "summonity:parrot_staff", name: "Parrot Staff", after: "iron-colossus", needs: ["2 × Feather", "3 × Stick"] },
  { id: "summonity:spinal_whip", name: "Spinal Whip", after: "iron-colossus", needs: ["4 × String", "3 × Bone"] },
  { id: "summonity:obsidian_armor_set", name: "Obsidian armor", after: "iron-colossus", needs: ["11 × Obsidian", "4 × String", "10 × Animal Leather"] },

  // After Goblin Lord
  { id: "summonity:conductive_staff", name: "Conductive Staff", after: "goblin-lord", needs: ["1 × Block of Copper", "2 × Copper Ingot"] },
  { id: "summonity:gnome_staff", name: "Gnome Hat on a Stick", after: "goblin-lord", hunt: "Hunt Gob, King of Gnomes for this drop.", needs: [] },

  // After Arion
  { id: "summonity:spider_staff", name: "Spider Staff", after: "arion", needs: ["2 × Accursed Soul", "1 × Spider Eye", "2 × Cobweb", "2 × Stick"] },
  { id: "summonity:turret_remote", name: "Turret Remote", after: "arion", needs: ["4 × Block of Iron", "4 × Electronic Scrap", "1 × Circuit Board"] },
  { id: "summonity:amethyst_whip", name: "Amethyst Whip", after: "arion", needs: ["2 × Amethyst Shard", "1 × Iron Ingot"] },
  { id: "summonity:spider_armor_set", name: "Spider armor", after: "arion", needs: ["13 × Accursed Soul", "4 × String", "8 × Cobweb"] },

  // After Eldorath
  { id: "summonity:crystal_scepter", name: "Crystal Scepter", after: "eldorath", needs: ["1 × Amethyst Shard", "1 × Tinted Glass", "1 × Stick"] },
  { id: "summonity:cherry_blossom_staff", name: "Cherry Blossom Staff", after: "eldorath", needs: ["3 × Pink Petals", "1 × Lost Soul", "1 × Stick"] },
  { id: "summonity:magic_mirror", name: "Magic Mirror", after: "eldorath", needs: ["4 × Iron Ingot", "4 × Lost Soul", "1 × Daemonium Glass"] },
  { id: "summonity:copper_controller", name: "Copper Controller", after: "eldorath", needs: ["4 × Block of Copper", "4 × Copper Ingot", "1 × Lost Soul"] },

  // After Zoranth Forgotten
  { id: "summonity:shulkling_staff", name: "Shulkling Staff", after: "zoranth-forgotten", needs: ["2 × Lost Soul", "2 × Shulker Shell", "1 × End Rod"] },
  { id: "summonity:fairy_staff", name: "Fairy Staff", after: "zoranth-forgotten", needs: ["3 × Fairy Bottle", "2 × Blaze Rod"] },
  { id: "summonity:psy_fly", name: "Psy Fly", after: "zoranth-forgotten", needs: ["4 × Accursed Soul", "4 × Spectral Soul", "1 × Fairy Bottle"] },
  { id: "summonity:prismatic_lantern", name: "Prismatic Lantern", after: "zoranth-forgotten", needs: ["4 × Iridium Ingot", "4 × Prismatic Jewel", "1 × Lantern"] },
  { id: "summonity:virentium_summoner_armor_set", name: "Virentium Summoner armor", after: "zoranth-forgotten", needs: ["4 × Virentium Upgrade Smithing Template", "1 × Diamond Helmet", "4 × Virentium Alloy Ingot", "1 × Diamond Chestplate", "1 × Diamond Leggings", "1 × Diamond Boots", "Smithing Table available"] },

  // After Elvenite Paladin
  { id: "summonity:sculk_mite_staff", name: "Sculk Mite Staff", after: "elvenite-paladin", needs: ["2 × Sculk", "1 × Sculk Sensor", "1 × Onyx", "1 × Echo Shard"] },

  // After Vaedric
  { id: "summonity:imp_staff", name: "Imp Staff", after: "vaedric", needs: ["3 × Fire Charge", "1 × Blaze Rod", "1 × Fireball Sceptre"] },
  { id: "summonity:magma_whip", name: "Magma Whip", after: "vaedric", needs: ["2 × Spiteful Soul", "1 × Fire Charge", "1 × Blaze Rod", "1 × Iron Ingot"] },
  { id: "summonity:hemorrhage", name: "Hemorrhage", after: "vaedric", needs: ["1 × Stygian Blood Bucket", "1 × Chthonian Void", "1 × Chthonic Crystal"] },

  // After Sanghor
  { id: "summonity:stardust_dragon_staff", name: "Stardust Dragon Staff", after: "sanghor", hunt: "Hunt the Ultra Sniffer for this drop.", needs: [] },

  // After Zoranth Newborn
  { id: "summonity:sanguine_staff", name: "Sanguine Staff", after: "zoranth-newborn", needs: ["1 × Stygian Blood Bucket", "2 × Chthonian Void", "1 × Chthonic Cursemark", "1 × Chthonic Crystal"] },
  { id: "summonity:tarot_deck", name: "Tarot Deck", after: "zoranth-newborn", needs: ["4 × Antiprism", "4 × Daemonium", "1 × Paper"] },
  { id: "summonity:warriors_arsenal", name: "Warriors Arsenal", after: "zoranth-newborn", needs: ["1 × Exodium Sword", "1 × Reverium Sword", "1 × Hellspec Sword", "1 × Conductite Sword", "1 × Dimlite Sword", "1 × Virentium Sword", "1 × Cosmilite Sword", "1 × Iridium Sword", "1 × Void Sword"] },
  { id: "summonity:miniature_sun", name: "Miniature Sun", after: "zoranth-newborn", needs: ["4 × Profanum Ingot", "4 × Cracked Microcosm", "1 × Neutron Star"] },
  { id: "summonity:soul_whip", name: "Soul Whip", after: "zoranth-newborn", needs: ["1 × Echo Shard", "1 × Warden Soul", "1 × Iridium Ingot"] },
  { id: "summonity:constellation_whip", name: "Constellation", after: "zoranth-newborn", needs: ["1 × Neutron Star", "1 × Cracked Microcosm", "1 × Reverium Ingot"] },
  { id: "summonity:sniffer_armor_set", name: "Sniffer armor", after: "zoranth-newborn", needs: ["21 × Black Matter", "4 × Ultra Sniffer Fur"] },

  // Ranked accessories use the milestones in accessories.js.
  { id: "summonity:whipping_gloves", slot: "hands", name: "Whipping Gloves", needs: ["1 × Guardian’s Hand", "1 × Leather Whip", "2 × Leather", "2 × Chain", "1 × String"] },
  { id: "armageddon_mod:anhk_aegis", slot: "accessory", name: "Ankh Aegis", needs: ["4 × Elvenite Ingot", "2 × Calamitous Core", "1 × Voidcall Ward", "1 × Khyros’s Goldened Tear", "1 × Ankh Tablet"] },
  { id: "armageddon_mod:thorned_requital", slot: "accessory", name: "Thorned Requital", needs: ["2 × Vitalis Pearl", "1 × Zenithian’s Skull", "2 × Rose Bush", "1 × Rose Shield", "1 × Calamitous Core", "1 × Ankh Aegis", "1 × Helionite Ingot"] },
  { id: "armageddon_mod:life_necklace", slot: "accessory", name: "Life Necklace", needs: ["3 × String", "2 × Bloody Ingot", "1 × Hemalith Catalyst"] },
  { id: "armageddon_mod:the_heart", slot: "accessory", name: "The Heart", needs: ["4 × Ghast Tear", "1 × Heart Of The Automaton", "2 × Hemalith Catalyst", "1 × Arion’s Heart", "1 × Heart Of The Abyss"] },
  { id: "summonity:beastmasters_necklace", slot: "necklace", name: "Beastmaster’s Necklace", needs: ["4 × Iridium Ingot", "3 × Spectral Soul", "1 × Pygmy Necklace", "1 × Polychromic Necklace"] },
  { id: "summonity:ring_of_summoning_plus", slot: "ring", name: "Ring of Summoning Plus", needs: ["1 × Cracked Microcosm", "3 × Nyxium Ingot", "1 × Ring of Summoning"] },
  { id: "summonity:pygmy_necklace", slot: "necklace", name: "Pygmy Necklace", needs: ["4 × Moss Block", "1 × Ruby", "1 × Sapphire", "1 × Topaz"] },
  { id: "summonity:ring_of_summoning", slot: "ring", name: "Ring of Summoning", needs: ["1 × Onyx", "3 × Amethyst Shard", "1 × Empty Ring"] },
  { id: "summonity:papyrus_scarab", slot: "charm", name: "Papyrus Scarab", needs: ["1 × Hercules Beetle", "1 × Necromantic Scroll"] },
  { id: "summonity:necromantic_scroll", slot: "charm", name: "Necromantic Scroll", needs: ["4 × Paper", "4 × Accursed Soul", "1 × Wither Skeleton Skull"] },
  { id: "goety:necro_crown", slot: "head", name: "Necro Crown", needs: ["1 × Concentrated Emerald", "2 × Occult Fabric", "1 × Spirit Fabric", "2 × Bone", "2 × Ectoplasm", "Necroturgy ritual setup", "10 Soul Energy"] },
  { id: "goety:necro_cape", slot: "cape", name: "Necro Cape", needs: ["1 × Magic Fabric", "3 × Occult Fabric", "2 × Spirit Fabric", "1 × Ectoplasm", "1 × Bone", "Necroturgy ritual setup", "10 Soul Energy"] },
  { id: "goety:totem_of_roots", slot: "charm", name: "Totem of Roots", needs: ["4 × Stick", "2 × Lapis Lazuli", "1 × Ectoplasm"] },
  { id: "goety:totem_of_souls", slot: "charm", name: "Totem of Souls", needs: ["4 × Gold Ingot", "2 × Lapis Lazuli", "2 × Awakened Emerald", "1 × Soul Lantern"] },
  { id: "summonity:ember_locket", slot: "necklace", name: "Ember Locket", needs: ["4 × Gold Ingot", "1 × Leather", "1 × Fire Charge"] },
  { id: "goety:nameless_crown", slot: "head", name: "Nameless Crown", needs: ["1 × Necro Crown", "3 × Iron Ingot", "1 × Concentrated Emerald", "2 × Forbidden Piece", "Read the Forbidden Scroll", "Necroturgy ritual setup", "10 Soul Energy"] },
  { id: "goety:nameless_cape", slot: "cape", name: "Nameless Cape", needs: ["1 × Necro Cape", "1 × Illusive Robe", "1 × Concentrated Emerald", "2 × Ectoplasm", "2 × Forbidden Piece", "1 × Bone", "Read the Forbidden Scroll", "Necroturgy ritual setup", "10 Soul Energy"] },
  { id: "goety:focus_bag", slot: "belt", name: "Focus Bag", needs: ["4 × Leather", "1 × Gold Ingot", "1 × Empty Focus"] },
  { id: "armageddon_mod:voidcall_ward", slot: "accessory", name: "Voidcall Ward", needs: ["8 × Voiderite Ingot", "1 × Colossal Ward"] },
  { id: "summonity:arc_reactor_core", slot: "charm", name: "Arc Reactor Core", needs: ["4 × Iridium Ingot", "2 × Antiprism", "1 × Fuel Rod", "1 × Nether Star", "1 × Conductive Battery"] },
  { id: "summonity:metronome", slot: "charm", name: "Minion Metronome", needs: ["3 × Stick", "1 × Redstone Dust", "3 × Any Planks"] },
  { id: "armageddon_mod:brain_of_discord", slot: "accessory", name: "Brain of Discord", needs: ["5 × Spirit of Despair", "1 × Rotten Flesh", "1 × Calamitous Core"] },
  { id: "goety:wayfarers_belt", slot: "belt", name: "Wayfarer’s Belt", needs: ["1 × Gold Ingot", "1 × Rabbit’s Foot", "1 × Gale Fabric", "1 × Pufferfish", "1 × Leather", "Sky ritual setup", "10 Soul Energy"] },
  { id: "armageddon_mod:olympian_strides", slot: "accessory", name: "Olympian Strides", needs: ["2 × Gilded Plate", "1 × Pegasus Boots", "1 × Diamond", "1 × Lucky Beetle"] },
  { id: "armageddon_mod:the_zenith_walkers", slot: "accessory", name: "The Zenith Walkers", needs: ["4 × Vitalis Pearl", "2 × Voiderite Ingot", "1 × Neptune’s Gifted Boots", "1 × Dragonborn Empyreans", "1 × Vulcan’s Forged Striders"] },
  { id: "armageddon_mod:dragonborn_empyreans", slot: "accessory", name: "Dragonborn Empyreans", needs: ["4 × Khyros’s Goldened Tear", "2 × Ender Dragon Bone", "1 × Olympian Strides", "1 × Dragon’s Breath", "1 × Frog Leg"] },
  { id: "goety:void_crown", slot: "head", name: "Void Crown", needs: ["1 × Concentrated Emerald", "2 × Occult Fabric", "1 × Void Block", "2 × Ectoplasm", "2 × Eye of Ender", "End ritual setup", "10 Soul Energy"] },
  { id: "armageddon_mod:colossal_ward", slot: "accessory", name: "Colossal Ward", needs: ["8 × Diamond", "1 × Colossal Shield"] },
  { id: "goety:soul_healer", slot: "charm", name: "Soul Healer", needs: ["4 × Pale Steel Ingot", "1 × Soul Heal Focus"] },
  { id: "armageddon_mod:colossal_shield", slot: "accessory", name: "Colossal Shield", needs: ["6 × Colossal Iron Ingot"] },
  { id: "armageddon_mod:spelunker_talisman", slot: "accessory", name: "Spelunker Talisman", needs: ["4 × Deepslate", "1 × String", "1 × Pocket Compass", "1 × Khyros’s Goldened Tear", "1 × Fossilized Claw", "1 × Ancient Builder’s Charm"] },
  { id: "goety:abyss_crown", slot: "head", name: "Abyss Crown", needs: ["1 × Wild Crown", "4 × Prismarine Shard", "4 × Prismarine Crystals", "Deep ritual setup", "10 Soul Energy"] },
  { id: "goety:storm_crown", slot: "head", name: "Storm Crown", needs: ["1 × Wind Crown", "3 × Gold Ingot", "1 × Lightning Rod", "1 × Block of Redstone", "Storm ritual setup", "10 Soul Energy"] },
  { id: "summonity:copper_battery", slot: "charm", name: "Copper Battery", needs: ["5 × Copper Ingot", "2 × Redstone Dust"] },
  { id: "summonity:conductive_battery", slot: "charm", name: "Conductive Battery", needs: ["4 × Redstone Dust", "1 × Circuit Board", "3 × Copper Ingot", "1 × Copper Battery"] },
  { id: "summonity:polychromic_necklace", slot: "necklace", name: "Polychromic Necklace", needs: ["1 × Gold Necklace", "1 × Ruby", "1 × Sapphire", "1 × Topaz", "1 × Amethyst Shard", "1 × Emerald"] },
  { id: "summonity:war_whistle", slot: "charm", exclusive: "whistle", name: "War Whistle", needs: ["4 × Netherite Scrap", "2 × Gold Ingot", "2 × Redstone Dust", "1 × Copper Whistle"] },
  { id: "armageddon_mod:shield_of_the_resilients", slot: "accessory", name: "Shield of the Resilients", needs: ["4 × Gilded Plate", "2 × Khyros’s Goldened Tear", "2 × Elvenite Ingot", "1 × Colossal Shield"] },
  { id: "armageddon_mod:shield_of_the_devourers", slot: "accessory", name: "Shield of the Devourers", needs: ["4 × Spirit of Dread", "2 × Helionite Ingot", "2 × Calamitous Core", "1 × Shield Of The Resilients"] },
  { id: "armageddon_mod:ankh_tablet", slot: "accessory", name: "Ankh Tablet", needs: ["4 × Doom Powder", "1 × Protector’s Core", "1 × Vagabond’s Hood", "1 × Calamitous Core", "1 × Necrotoxic Shell", "1 × Eye of The Darkness"] },
  { id: "armageddon_mod:bone_effigy", slot: "accessory", name: "Bone Effigy", needs: ["2 × Bone Meal", "2 × Bone", "1 × Bone Block"] },
  { id: "armageddon_mod:famines_treat", slot: "accessory", name: "Famine’s Treat", needs: ["5 × Spirit of Dread", "1 × Bone", "1 × Calamitous Core"] },
  { id: "armageddon_mod:elvenite_burst_ball", slot: "accessory", name: "Elvenite Burst Ball", needs: ["1 × Tinkerer’s Accesory Template", "1 × Burst Ball", "1 × Elvenite Bell", "Smithing Table available"] },
  { id: "armageddon_mod:burst_ball", slot: "accessory", name: "Burst Ball", needs: ["4 × Colossal Iron Ingot", "1 × Block of Iron"] },
  { id: "goety:wild_crown", slot: "head", name: "Wild Crown", needs: ["1 × Concentrated Emerald", "3 × Occult Fabric", "2 × Ectoplasm", "2 × Any Log", "Overgrown ritual setup", "10 Soul Energy"] },
  { id: "armageddon_mod:ring_of_the_conqueror", slot: "accessory", name: "Ring of the Conqueror", needs: ["2 × Ender Dragon Bone", "2 × Dragon’s Breath", "1 × Ring Of Bravery"] },
  { id: "armageddon_mod:star_necklace", slot: "accessory", name: "Star Necklace", needs: ["3 × String", "2 × Cosmos Shard", "1 × Glowstone Dust"] },
  { id: "armageddon_mod:the_eclypse", slot: "accessory", name: "The Eclypse", needs: ["2 × Eclipsium Alloy", "1 × Moon Charm", "1 × Shadow Fragment", "1 × Pocket Sun"] },
  { id: "armageddon_mod:pendant_of_convergence", slot: "accessory", name: "Pendant of Convergence", needs: ["4 × Eclipsium Alloy", "1 × Antique Pendant"] },
  { id: "summonity:soloists_seal", slot: "charm", name: "Soloist’s Seal", needs: ["1 × Ender Pearl", "2 × Diamond", "1 × Ghast Tear", "1 × Blaze Powder"] },
  { id: "summonity:lead_bell", slot: "charm", name: "Lead Bell", needs: ["1 × Lead", "3 × Iron Ingot", "1 × Iron Nugget"] },
  { id: "summonity:copper_whistle", slot: "charm", exclusive: "whistle", name: "Copper Whistle", needs: ["4 × Copper Ingot", "1 × Block of Copper"] },
  { id: "armageddon_mod:hand_of_the_weaks", slot: "accessory", name: "Hand of the Weaks", needs: ["2 × Khyros’s Goldened Tear", "1 × Fermented Spider Eye", "2 × Colossal Iron Ingot", "1 × Block of Iron", "1 × Bone"] },
  { id: "armageddon_mod:anathema_gauntlet", slot: "accessory", name: "Anathema Gauntlet", needs: ["2 × Khyros’s Goldened Tear", "1 × Zoranth’s Hand", "2 × Ender Dragon Bone", "1 × Poisonous Hand", "1 × Calamitous Core", "1 × Cinder Hand", "1 × Hand Of The Storms"] },
  { id: "armageddon_mod:vexs_wing", slot: "accessory", name: "Vex’s Wing", needs: ["2 × Iron Ingot", "2 × Gemwoven Fragment", "1 × Allays Wing"] },
  { id: "armageddon_mod:antique_pendant", slot: "accessory", name: "Antique Pendant", needs: ["3 × Elvenite Ingot", "1 × String", "1 × Nether Quartz"] },
  { id: "goety:ring_of_want", slot: "ring", name: "Ring of Want", needs: ["3 × Gold Ingot", "2 × Lapis Lazuli", "1 × Concentrated Emerald", "Geoturgy ritual setup", "10 Soul Energy"] },
  { id: "armageddon_mod:ring_of_bravery", slot: "accessory", name: "Ring of Bravery", needs: ["1 × Iron Ingot", "1 × Gilded Plate", "1 × Feather", "1 × Colossal Iron Ingot", "1 × Gold Ingot"] },
  { id: "armageddon_mod:blood_flask", slot: "accessory", name: "Blood Flask", needs: ["2 × Spirit of Chaos", "1 × Doom Powder", "3 × Hemalith Catalyst", "1 × Glass Bottle", "2 × Khyros’s Goldened Tear"] },
  { id: "armageddon_mod:contract_ofthe_cosmos", slot: "accessory", name: "Contract of the Cosmos", needs: ["1 × Ink Sac", "2 × Cosmos Shard", "1 × Paper"] },
  { id: "armageddon_mod:gilded_shackles", slot: "accessory", name: "Gilded Shackles", needs: ["4 × Gilded Plate", "1 × Gilded Nugget"] },
  { id: "armageddon_mod:glowbug_lantern", slot: "accessory", name: "Glowbug Lantern", needs: ["1 × Moss Block", "2 × Colossal Iron Ingot", "1 × Lantern", "1 × Glow Berries"] },
];

if (typeof module !== "undefined") module.exports = gearPlans;
