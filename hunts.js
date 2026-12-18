"use strict";

// The journal stage is a suggested time to scout the hunt. Each reward's own
// gear plan controls when its acquisition or crafting checks become available.
const optionalHunts = [
  {
    id: "trial-guardian", name: "Trial Guardian", mod: "Terramity", scoutAfter: "arion",
    payoff: "Whipping Gloves give your whip autoswing and 20% more attack speed.",
    when: "Scout the spire once you rely on repeated whip hits. Come back with a mobile squad and Terramity combat gear if the Guardian outlasts you.",
    find: "Search the ocean for a Trial Spire. Look for a Spire Key inside, then use it in the basement lock.",
    collect: "Terramity’s Guardian’s Hand has a 1-in-5 base roll. The pack also drops Brutality’s Trial Guardian’s Hands on a separate 75% roll. Four of the latter make one Guardian’s Hand.",
    rewards: ["Whipping Gloves"],
  },
  {
    id: "gob", name: "Gob, King of Gnomes", mod: "Terramity", scoutAfter: "goblin-lord",
    payoff: "Gnome Hat on a Stick gives you a fast-hitting summon for effects that trigger on minion hits.",
    when: "The staff opens after Goblin Lord. Keep your Copper Golem while hunting for the drop.",
    find: "Find a Court of Gnomes in a dark forest or swamp. Barter a diamond with a red-hatted gnome for its hat. Use the red hat on the court’s gold gnome statue.",
    collect: "Summonity adds a 25% staff drop to Gob’s loot. Gob and the Goblin Lord are separate encounters.",
    rewards: ["Gnome Hat on a Stick"],
  },
  {
    id: "super-sniffer", name: "Super Sniffer", mod: "Terramity", scoutAfter: "eldorath",
    payoff: "Its hoof leads to the Papyrus Scarab, a charm that gives a minion slot and 10% minion damage.",
    when: "Take this detour when you have a Necromantic Scroll and want to keep its slot bonus while adding damage.",
    find: "Hatch a sniffer from an egg and bring it to an open arena. Use the Lightning Staff beside the sniffer to trigger the transformation. Obsidian cover helps against the beam.",
    collect: "The Giant Sniffer’s Hoof has a 1-in-3 base roll. Combine the hoof and a Steel Shell for the Hercules Beetle that goes into the Scarab. You can finish this hunt in the Super form.",
    rewards: ["Papyrus Scarab"],
  },
  {
    id: "goety-crypt", name: "Goety Crypt", mod: "Goety", scoutAfter: "goblin-lord",
    payoff: "Forbidden research lets an undead Puppeteer upgrade the Necro Crown and Cape for daylight fights.",
    when: "Start saving pieces if you use undead outdoors. Goblin Lord opens the gear tier. Natural Goety mobs start spawning after Arion.",
    find: "Search underground for a Goety Crypt. A Cryptic Eye points to one if you have an Eye of Ender and four Shadow Essences from Wights.",
    collect: "Look for Forbidden Pieces in Crypt chests and Fragments in tomb loot. Nine Pieces make a Fragment and nine Fragments make the Forbidden Scroll. Read it once and save two extra Pieces per upgrade.",
    rewards: ["Nameless Crown", "Nameless Cape"],
  },
  {
    id: "ultra-sniffer", name: "Ultra Sniffer", mod: "Terramity", scoutAfter: "sanghor",
    payoff: "The Stardust Dragon Staff lets you invest several summon slots in one dragon for large targets.",
    when: "The staff opens after Sanghor. Prepare endgame armor, mobility and durable cover before attempting this version.",
    find: "Start the Super Sniffer fight. In its second phase, bring it below 10% health, then strike it with lightning again. Move your minions off target before they finish it.",
    collect: "Defeat the Ultra Sniffer for Summonity’s 25% staff roll. Finishing the Super Sniffer instead rolls a different loot table.",
    rewards: ["Stardust Dragon Staff"],
  },
];

if (typeof module !== "undefined") module.exports = optionalHunts;
