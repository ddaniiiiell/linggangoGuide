# Linggango Field Guide

A browser checklist for the Puppeteer’s opening run in Linggango 6.6.9, from the Slime Staff to the Iron Colossus and Goblin Lord. The handbook covers class abilities, summon interactions and uses for Keeper drops.

## Open the guide

Open `index.html` in a browser. The site has no build step or runtime dependencies. For a stable local web address, run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and visit `http://127.0.0.1:8000`.

## Checklist behavior

The eight milestones describe one guided route. Opening setup steps are recommendations for a fresh Puppeteer run. Each check unlocks the next step. Only the most recent check can be undone, keeping the earlier prerequisites intact. You can expand future acts and inspect their recipes at any time. Any one of the listed Strange Coin recipes satisfies the coin step.

Progress saves in the current browser under a pack-version-specific key. The guide tracks what you check manually. Switching browser, profile, or site address starts a separate checklist. If storage is blocked, the checklist works for the current page session.

## Pack references

Content follows [the 6.6.9 release](https://www.curseforge.com/minecraft/modpacks/linggango/files/10085608) for Minecraft 1.20.1 and Forge 47.4.20. The following paths are relative to the installed instance’s Minecraft directory.

| Topic | Source |
| --- | --- |
| Puppeteer kit, stats, Marionette, Tether and Soul Harvest | `config/class_enhancement/classes/puppeteer.json` |
| First two Keepers and their equipment tiers | `config/armageddon_mod_keeper_config.toml` |
| Opening tools, tech unlocks and summon integrations | `config/linggango/changelog.md` and `kubejs/data/composite_material/recipes/flint_axe.json` |
| Encounter tactics and weaknesses | `kubejs/data/linggango/death_tips/armageddon/iron_colossus.json` and `goblin_lord.json` |
| Iron Remote recipe | Armageddon 3.3.0b JAR, `data/armageddon_mod/recipes/iron_remote_recipe.json` |
| Boss bag ingredients | `config/armageddon_jei/treasurebags/iron_colossus_treasurebag.json` and `goblin_lord_treasurebag.json` |
| Strange Coin crafting layout | `kubejs/data/armageddon_mod/recipes/strange_coin_recipe.json` |
| Alternate machines and Keeper drop recipes | `kubejs/data/linggango_integration/recipes/38_summon_routes/` and `36_boss_spoils/` |

The public [Iron Colossus](https://linggango.wiki.gg/wiki/Iron_Colossus) and [Goblin Lord](https://linggango.wiki.gg/wiki/Goblin_Lord) pages also identify the two summoning items. The guide uses the installed pack’s recipes.

## Check changes

Run `node --test tests/progress.test.cjs` to check ordering, undo, and saved-state recovery. Edit milestones, routes and handbook entries in `guide-data.js`. Keep milestone IDs stable so existing browser saves can be restored.
