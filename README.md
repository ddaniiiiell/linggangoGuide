# Linggango Field Guide

[Open the live boss journal](https://ddaniiiiell.github.io/linggangoGuide/). Select any of the eleven bosses in The Path to see a summon’s materials, where to get them, Puppeteer upgrades, and a short pre-fight loadout. Each entry has a shareable link. The class handbook and theme selector are available from every page.

## Run locally

Open `index.html` in a browser or run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and visit `http://127.0.0.1:8000`. There is no build step.

## Run progress

All eleven entries are readable from the start. Only the next boss in act order can be marked defeated. The most recent defeat can be undone. The journal reuses confirmed Iron Colossus and Goblin Lord kills from the original eight-step checklist on the same browser and origin.

The local storage key `linggango.puppeteer.6.6.9.defeated-bosses.v1` holds the ordered array of defeated boss IDs. Future mod guides can use those IDs as unlock requirements. Blocked storage falls back to progress for the current visit.

## Content references

The journal targets [Linggango 6.6.9](https://www.curseforge.com/minecraft/modpacks/linggango/files/10085608) for Minecraft 1.20.1 on Forge. Paths below are relative to the instance’s Minecraft directory.

| Content | Pack reference |
| --- | --- |
| Acts I–XI and Keeper tiers | `kubejs/assets/customtextures/textures/act_*_title.png`, `config/armageddon_mod_keeper_config.toml` |
| Puppeteer bonuses and milestone scaling | `config/class_enhancement/classes/puppeteer.json`, `config/class_enhancement-common.toml` |
| Summon materials and soul eligibility | `kubejs/data/armageddon_mod/recipes/`, `kubejs/data/linggango_tweaks/soul_bosses/`, Armageddon 3.3.0b recipe data |
| Bag drops and encounter tactics | `config/armageddon_jei/treasurebags/`, `kubejs/data/linggango/death_tips/armageddon/` |
| Summonity unlock tiers, gear effects and cross-mod interactions | `kubejs/server_scripts/progression_lock/tags.js`, `config/summonity-common.toml`, Summonity 0.1.7.1 item data, `config/linggango/changelog.md` |

Each entry gives one complete ingredient set and one eligible soul source where relevant. JEI contains alternative recipes. The Ender Dragon supplies tears for Act VI, and the Bringer of Doom supplies the Sigil for Act VIII. Gear picks prioritize equipment from tiers available before the selected act, with separate farming needed for rare drops. The class damage figure is the base +25% Minion Damage bonus scaled by the configured 6% growth per Keeper.

The [pack boss-location reference](https://wiki.vonix.network/quest-linggango-bosses/) and the [Frosted Prison entry](https://lendercataclysm.wiki.gg/wiki/Frosted_Prison) provide additional location details.

## Editing and testing

Update boss entries in `bosses.js` and keep their IDs stable for saved progress. Class handbook content lives in `guide-data.js`. Run `node --test tests/progress.test.cjs` to check the order, undo, and migration.
