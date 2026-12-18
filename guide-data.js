// Linggango 6.6.9. See README.md for the corresponding pack files.
const chapters = [
  {
    act: "Act 0", name: "Sticks and stones", mark: "✦",
    steps: [
      { id: "puppeteer", name: "Choose the Puppeteer class", detail: "Select Puppeteer during character setup. Your Slime Staff calls your first minion and your Leather Whip directs its target. You also start with eight string.", mod: "Summonity" },
      { id: "flint-axe", name: "Craft your first flint axe", detail: "Get sticks from twigs or leaves and flint from loose rocks or gravel. Craft a knife from flint and a stick, then cut grass for straw. In your 2×2 grid, put two flint above a stick and a piece of straw.", mod: "Composite Material" },
      { id: "stone-tools", name: "Set up a crafting table and stone pickaxe", detail: "Fell a tree with the axe. Craft each log with the axe for two planks. Use four planks for a table. Gather loose rocks (four per cobblestone), then craft a stone pickaxe from three cobblestone and two sticks.", mod: "Early tools" },
    ],
  },
  {
    act: "Act I", name: "The Iron Colossus", mark: "Ⅰ",
    steps: [
      { id: "iron-remote", name: "Craft the Iron Remote", detail: "Smelt or collect four iron ingots and pick one small flower. In a crafting table, put the flower in the center and one ingot on each of its four sides. You can gather iron before unlocking iron equipment.", mod: "Armageddon" },
      { id: "iron-colossus", name: "Defeat the Iron Colossus", detail: "Use the Iron Remote to enter the Keeper encounter. Send your slime in with the whip. When the Colossus stops moving, give it room. Dash sideways past thrown blocks and get clear of the falling anvils. Check this after your kill.", mod: "Iron Keeper", boss: true },
    ],
  },
  {
    act: "Act II", name: "The Goblin Lord", mark: "Ⅱ",
    steps: [
      { id: "colossal-ingot", name: "Collect a Colossal Iron Ingot", detail: "Open the Iron Colossus Treasure Bag. Its loot table gives 6–9 Colossal Iron Ingots. Save one for the Strange Coin. Iron equipment, Create’s brass age, Immersive Engineering and Goety are now open.", mod: "Armageddon" },
      { id: "strange-coin", name: "Make the Strange Coin", detail: "Choose one of the recipes below. Each produces the same summoning item, so completing one route is enough. Use JEI for the crafting layout of your chosen recipe.", mod: "Summon recipes", routes: true },
      { id: "goblin-lord", name: "Defeat the Goblin Lord", detail: "Use the Strange Coin to enter the encounter. Whip the little mage goblins first to direct your minions onto them. The mages resist Arcane and are weak to Pierce and Fire. Move clear when the Lord pauses for its six-block stomp.", mod: "Gold Keeper", boss: true },
    ],
  },
];

const coinRoutes = [
  ["Crafting table", "Put a Colossal Iron Ingot in the center with four gold ingots in a cross around it. In the upper left, use one Inferium Ingot or one Boss Soul from Swampjaw, Ferrous Wroughtnaut, Overgrown Colossus, or Skeletosaurus."],
  ["Immersive Engineering", "Craft a spare Colossal Iron Ingot with coal or charcoal to get four steel ingots. Alloy the four steel with a second Colossal Iron Ingot in an Alloy Kiln to make the coin."],
  ["Create", "Set six Mechanical Crafters in a 3×2 rectangle. Put a Precision Mechanism above a Colossal Iron Ingot in the middle column. Fill the outside columns with four gold ingots."],
  ["Ars Nouveau", "Use a Colossal Iron Ingot as the Enchanting Apparatus reagent. Put four gold ingots and two Source Gems on pedestals, and supply 2,000 Source."],
  ["Blood Magic", "Combine a Colossal Iron Ingot, four gold ingots and a Blank Rune at an Alchemy Table with 1,500 LP."],
];

const notes = [
  { label: "Starting kit", name: "Summonity", text: "Summon a slime with your Slime Staff. Strike a target with your Leather Whip to focus your minions. Free Hands lets them keep their damage when you swap to a tool, food, or another weapon." },
  { label: "Active skill", name: "Marionette", text: "For 10 seconds, your minions gain 100% damage and 100% attack speed. The cooldown is three minutes. Trigger it once your summons have reached the target." },
  { label: "Defense", name: "Tether", text: "Keep a healthy minion within eight blocks. Your nearest minion can absorb 20% of incoming damage while it has more than half its health." },
  { label: "After the Iron Colossus", name: "Goety & Soul Harvest", text: "Soul Harvest awards two Goety souls when your minions kill. Once Goety opens, its servants benefit from Minion Damage and can follow your whip’s target. Look for servant rituals in the Goety quest chapter." },
  { label: "Spell summons", name: "Iron’s Spells ’n Spellbooks", text: "The class adds 25% to the mod’s summon-damage attribute. The pack also applies minion damage and Marionette to spell summons. Direct spells start with a 30% spell-power penalty." },
  { label: "After the Goblin Lord", name: "Gold equipment & Gilded Plates", text: "Gold-tier gear opens. A Gilded Plate and four Inferium Essence craft into four Prudentium Essence in Mystical Agriculture. Check your new gear and seed recipes in JEI." },
];
