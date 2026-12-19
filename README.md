# Linggango Field Guide

[Open the live boss journal](https://ddaniiiiell.github.io/linggangoGuide/). Select any of the eleven bosses in The Path to see a summon’s materials, where to get them, Puppeteer upgrades, and a short pre-fight loadout. Each entry has a shareable link. The class handbook and theme selector are available from every page.

## Run locally

Open `index.html` in a browser or run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and visit `http://127.0.0.1:8000`. There is no build step.

## Run progress

[**Accessory slot check**](https://ddaniiiiell.github.io/linggangoGuide/#slot-check) opens directly from the home page and is also available on each boss’s accessory page. With zero picks it shows the pack’s base slot counts and lets you choose accessories. Once you track a pick, it compares the full selection, including hidden owned items and future crafts. It uses the pack’s functional slot counts, reserves the one general Curio slot across all groups and shows suggested hotbar or servant placements. It assumes the base slots are empty when planning.

Open [Optional hunts](https://ddaniiiiell.github.io/linggangoGuide/#hunts) to find the encounter, drop and payoff for a detour. Reward checklists share the same ownership, tracking and material records as the boss journal. A suggested hunt stage is a scouting recommendation. The reward’s own gear tier controls its checklist.

All eleven entries are readable from the start. The journal cards and individual entries share the same defeat controls. Only the next boss in act order can be marked defeated, and the most recent defeat can be undone. Previous and Scout links let you browse freely. The journal reuses confirmed Iron Colossus and Goblin Lord kills from the original eight-step checklist on the same browser and origin.

The local storage key `linggango.puppeteer.6.6.9.defeated-bosses.v1` holds the ordered array of defeated boss IDs. The [mod guides](https://ddaniiiiell.github.io/linggangoGuide/#mods) use those same IDs to reveal milestones. Undoing a victory closes its milestones. The world-rules selector defaults to Standard and remembers Classic Locks separately from boss progress. Quest Locks is an independent in-game setting. Blocked storage falls back to progress for the current visit.

Each boss entry has an **Accessories & slot check** view beside **Boss guide**, with a shareable link such as [Iron Colossus accessories](https://ddaniiiiell.github.io/linggangoGuide/#boss/iron-colossus/accessories). Choose this boss’s unlocks, unfinished rewards from earlier defeated bosses, or every craft through this act. Rankings favor extra attackers, survivability and practical crafting cost. Some entries also need an optional drop or a trip to another dimension.

Eight tokens have a summon route picker. The Boss Soul route shows the eligible fights. Choosing a machine, ritual or the Strange Coin’s Inferium alternative shows that route’s quantities and acquisition tips. Each boss remembers its own selection in this browser. Iron Colossus, the Calamities and Nyxaris show their single material list directly.

The next-boss prep card follows your next undefeated Keeper and saved summon route. Under **Choose accessories**, the unfinished list includes every accessory from a recorded boss that you haven’t marked owned, even if you never tracked it. The stage selector also lets you scout starting gear and future bosses. Your tracked picks carry across acts and remain accessible after the final victory. **Remove** takes a pick off the card while preserving ownership and supply checks. Use **Hide owned accessories** to hide owned picks from the prep card. Turn it off to show them again with their checks intact.

Expand any tracked item to check off the quantities you have set aside for that craft. A complete checklist gives **Ready to craft**. Mark the item owned once you have it. Armor quantities cover the full set, and drop-only gear lists its hunt. Checks are manual, per item and saved in this browser. The same item shares its state on every page. Undoing a prerequisite victory locks that gear again and preserves its checks for when you reach the tier again.

**Shared materials** adds up the ingredients for tracked, unowned accessories. Enter the total you have set aside for those crafts. The journal allocates each unit to one recipe, starting with the highest-ranked craft, and keeps existing allocations when you add more. The individual checklists share those quantities. Future crafts can be previewed until their boss gate opens. Ritual setups are listed once.

Use **Follow on prep card** in any mod guide to see the latest milestones and next unlock. Open **Unlock history** on a followed mod to read every reached milestone, grouped by boss from newest to oldest, with starting milestones at the end. The history uses your recorded defeats and selected world rules. AE2, Mekanism, Goety and Ars Nouveau each have gameplay tips. The Ars guide includes a mining crossbow walkthrough and a boss-by-boss mining tool reference.

## Content references

The journal targets [Linggango 6.6.9](https://www.curseforge.com/minecraft/modpacks/linggango/files/10085608) for Minecraft 1.20.1 on Forge. Paths below are relative to the instance’s Minecraft directory.

| Content | Pack reference |
| --- | --- |
| Acts I–XI and Keeper tiers | `kubejs/assets/customtextures/textures/act_*_title.png`, `config/armageddon_mod_keeper_config.toml` |
| Puppeteer bonuses and milestone scaling | `config/class_enhancement/classes/puppeteer.json`, `config/class_enhancement-common.toml` |
| Summon materials and soul eligibility | `kubejs/data/armageddon_mod/recipes/`, `kubejs/data/linggango_tweaks/soul_bosses/`, Armageddon 3.3.0b recipe data |
| Boss resistances and ranged damage limits | `kubejs/data/linggango_tweaks/tags/entity_types/`, `config/cataclysm.toml` |
| Bag drops and encounter tactics | `config/armageddon_jei/treasurebags/`, `kubejs/data/linggango/death_tips/armageddon/` |
| Summonity unlock tiers, damage, slot costs and effects | `kubejs/server_scripts/progression_lock/tags.js`, `config/summonity-common.toml`, Summonity 0.1.7.1 item and entity classes and tooltips, `config/linggango/changelog.md` |
| Standard and Classic mod gates, optional quest chapters | `kubejs/data/linggango_tweaks/tags/items/gated/`, `gated_classic/` alongside it, and `config/linggango_tweaks-common.toml` |
| Ars spellbooks, glyphs, crossbow and mining tools | `kubejs/data/ars_nouveau/recipes/`, `config/ars_nouveau/`, installed Ars Nouveau 4.12.7 recipes, Worn Notebook and SpellCrossbow, Mekanism Tools and Armageddon paxel recipes and tool tags |
| Modded token routes, QIO and AE2 Things overrides | `kubejs/data/linggango_integration/recipes/38_summon_routes/` and `kubejs/server_scripts/mods/{mekanism,ae2}/recipes.js` |
| Accessory recipes, drops and effects | Installed Armageddon 3.3.0b, Summonity 0.1.7.1, Terramity 0.9.8 and Goety 2.5.60.2 recipe, item, biome and language data, pack recipe overrides and Armageddon treasure bag tables |

The eight tokens with a soul slot cover 33 eligible bosses. Each comparison favors a solo Puppeteer using the previous act’s gear. Base health and armor come from the installed pack. The recommendations weigh how often summons can reach a target, exposure to return attacks, shield phases, healing and travel gates. The Strange Coin also accepts a Mystical Agriculture Inferium Ingot. The Ender Dragon supplies tears for Act VI, and the Bringer of Doom supplies the Sigil for Act VIII.

Staff comparisons use the staff’s configured base damage and the minion’s attack cooldown. Summoning-item use cooldowns measure recasting. Armor, movement, attack animations, multiple projectiles, slot use and whip effects affect actual fight results. The rankings are estimates without in-game timing trials. The class damage figure is the base +25% Minion Damage bonus scaled by the configured 6% growth per Keeper.

Additional encounter references include the [pack boss locations](https://wiki.vonix.network/quest-linggango-bosses/), [soul rewards](https://wiki.vonix.network/wiki/linggango-boss-souls/), [Dune Sentinel](https://www.minecraft-guides.com/mod/legendary-monsters/wiki/dune-sentinel/), [Ancient Guardian](https://www.minecraft-guides.com/mod/legendary-monsters/wiki/ancient-guardian/), [Void Blossom](https://www.minecraft-guides.com/mod/bosses-of-mass-destruction/wiki/void-blossom/), and [Obsidilith](https://www.minecraft-guides.com/mod/bosses-of-mass-destruction/wiki/obsidilith/).

## Editing and testing

Update boss entries in `bosses.js` and keep their IDs stable for saved progress. Class handbook content lives in `guide-data.js`. The priority order in `accessories.js` applies to both accessory views. Edit `mod-guides.js` to update both a mod page and the matching boss dropdowns. Run `node --test tests/*.test.cjs` to check the guide data, order, undo and migration.

`summon-routes.js` holds the 39 integration recipes, their material sources, and the Strange Coin’s Inferium substitution. Keep route IDs stable within each boss for saved selections.

`gear-plans.js` lists the installed pack’s gear inputs, including Goety ritual requirements and smithing templates. Accessory gates come from `accessories.js`. The gear journal keys each ownership or supply check by item ID and field so that edits in separate tabs can coexist.
