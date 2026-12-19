"use strict";

const saveKey = "linggango.puppeteer.6.6.9.defeated-bosses.v1";
const openingKey = "linggango.puppeteer.6.6.9.opening.v1";
const rulesKey = "linggango.guide.world-rules";
const routeKeyPrefix = "linggango.puppeteer.6.6.9.summon-route.v1.";
const routeChoices = new Map();
const ids = bosses.map(boss => boss.id);
const gearJournal = new GearJournal(gearPlans, accessoryCrafts, ids, () => localStorage);
const byId = id => document.getElementById(id);
const cards = new Map();
let selectedBoss;
let selectedMod;
let accessoryStage;
let storageAvailable = true;
let progress = new JourneyProgress(ids);

function parseSave(raw) {
  try { return JSON.parse(raw); }
  catch { return null; }
}

function restore() {
  try {
    const current = localStorage.getItem(saveKey);
    if (current !== null) {
      progress = new JourneyProgress(ids, parseSave(current));
      return;
    }
    const oldSave = localStorage.getItem(openingKey);
    progress = JourneyProgress.fromOpeningChecklist(ids, parseSave(oldSave));
    if (oldSave !== null) localStorage.setItem(saveKey, JSON.stringify(progress.snapshot()));
  } catch {
    storageAvailable = false;
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const emblems = {
  anvil: "M3 9h7V6h12v3h7l-6 6h-4l-2 6 5 2v2H8v-2l5-2-2-6H8z M10 10h12",
  coin: "M16 2 27 7v11l-4 7-7 5-7-5-4-7V7z M9 11l4 3 3-6 3 6 4-3-2 9H11z",
  gem: "M10 4h12l6 9-12 16L4 13z M4 13h24 M10 4l3 9 3 16 3-16 3-9",
  tower: "M6 27h20 M8 26l1-13-3-2V5h4v3h4V5h4v3h4V5h4v6l-3 2 1 13 M13 26v-7a3 3 0 0 1 6 0v7",
  skull: "M10 9 4 3l1 9 3 4v5l5 2v4h6v-4l5-2v-5l3-4 1-9-6 6q-6-4-12 0z M11 15l3 2-3 1z M21 15l-3 2 3 1z",
  helmet: "M5 17Q6 5 16 3q10 2 11 14l-4 9-5 3V17l7-4-9 2-9-2 7 4v12l-5-3z",
  shard: "M6 22 15 3l8 4 3 9-13 13z M15 3l-2 15L6 22m7-4 10-11m-10 11v11l13-13",
  orbits: "M16 3l4 5-4 6-4-6z M7 16l4 5-4 6-4-6z M25 16l4 5-4 6-4-6z M8 13l3-4m10 0 3 4M13 25h6",
  drop: "M16 2c-2 7-10 13-10 18a10 10 0 0 0 20 0C26 15 18 9 16 2z M11 20q0 5 5 5",
  sun: "M16 7a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M16 1v3m0 24v3M1 16h3m24 0h3M5 5l3 3m16 16 3 3M27 5l-3 3M8 24l-3 3",
  eclipse: "M22 4a12 12 0 1 0 6 19A14 14 0 0 1 22 4z M25 7l1.3 3.7L30 12l-3.7 1.3L25 17l-1.3-3.7L20 12l3.7-1.3z",
};

function stamp(boss) {
  const node = element("span", "boss-stamp");
  node.dataset.icon = boss.icon;
  node.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 32 32");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", emblems[boss.icon]);
  svg.append(path);
  node.append(svg);
  return node;
}

function bossUrl(boss) {
  return "#boss/" + boss.id;
}

function guideLink(label, hash, className = "guide-link") {
  const link = element("a", className, label);
  link.href = hash;
  return link;
}

function gearCheck(field, label) {
  const row = element("label", "gear-check");
  const input = element("input");
  input.type = "checkbox";
  input.dataset.field = field;
  row.append(input, label);
  return row;
}

function gearTracker(name, { title, tip = "", stage = "", linkHunt = true } = {}) {
  const plan = gearJournal.plans.get(name);
  const details = element("details", "gear-tracker");
  details.dataset.gear = name;
  const summary = element("summary");
  const label = element("span", "gear-label", title ?? (plan.hunt ? "Acquisition checklist" : "Crafting checklist"));
  if (stage) label.append(element("small", "tracked-stage", stage));
  summary.append(label, element("span", "gear-status"));
  const body = element("div", "gear-checks");
  body.setAttribute("role", "group");
  body.setAttribute("aria-label", name);
  if (stage && plan.accessory) body.append(slotPeersNote(name));
  if (tip) body.append(element("p", "gear-tip", tip[0].toUpperCase() + tip.slice(1)));
  if (plan.hunt) body.append(element("p", "gear-tip", plan.hunt));
  const hunt = linkHunt && optionalHunts.find(entry => entry.rewards.includes(name));
  if (hunt) body.append(guideLink("Hunt guide · " + hunt.name + " →", "#hunt/" + hunt.id));
  if (plan.after) body.append(element("p", "gear-gate", "Opens after " + bosses[plan.required - 1].name + "."));
  if (plan.needs.length) {
    body.append(element("p", "gear-instruction", plan.startingKit
      ? "Your Puppeteer starts with this item. Mark it owned if you have it. These supplies are for a replacement."
      : "Check the supplies you have for this craft."));
    for (const need of plan.needs) body.append(gearCheck(need, need));
  }
  body.append(gearCheck("owned", plan.hunt ? "Obtained" : "Crafted or already owned"));
  details.append(summary, body);
  updateGearTracker(details);
  return details;
}

function updateGearTracker(details) {
  const plan = gearJournal.plans.get(details.dataset.gear);
  const status = gearJournal.status(plan, progress.count);
  const locked = status === "Locked";
  details.dataset.status = status;
  details.querySelector(".gear-status").textContent = status;
  const summary = details.querySelector("summary");
  const title = summary.querySelector(".gear-label").firstChild.textContent;
  summary.setAttribute("aria-label", (title === plan.name ? title : title + " · " + plan.name) + " · " + status);
  const gate = details.querySelector(".gear-gate");
  if (gate) gate.hidden = !locked;
  for (const input of details.querySelectorAll("input")) {
    input.disabled = locked;
    input.checked = !locked && gearJournal.has(plan, input.dataset.field);
    const amount = locked || input.checked || input.dataset.field === "owned" ? 0 : gearJournal.reserved(plan, input.dataset.field);
    input.indeterminate = amount > 0;
    input.title = amount ? amount + " set aside" : "";
    input.parentElement.dataset.partial = input.title;
  }
}

function updatePrepCount() {
  const boss = bosses[progress.count];
  if (!boss || byId("journey-view").hidden) return;
  const owned = boss.gear.filter(([name]) => gearJournal.has(gearJournal.plans.get(name), "owned")).length;
  byId("prep-owned").textContent = owned + " / " + boss.gear.length + " owned";
}

function refreshGearChecks() {
  document.querySelectorAll(".gear-tracker").forEach(updateGearTracker);
  updatePrepCount();
}

function renderPrepRoute(boss) {
  const route = chosenRoute(boss);
  byId("prep-summon").textContent = boss.summon;
  byId("prep-route").textContent = boss.prerequisite ? route.note : route.label;
  byId("prep-route").hidden = !boss.prerequisite && route.id === "standard";
  byId("prep-materials-label").textContent = boss.prerequisite ? "Materials for the " + boss.prerequisite : "Materials to gather";
  byId("prep-route-note").textContent = route.note;
  byId("prep-route-note").hidden = !route.note || Boolean(boss.prerequisite);
  fillDescriptions(byId("prep-materials"), route.materials);
}

function accessoryCheck(name, text, stage = "") {
  const label = element("label", "accessory-check");
  const input = element("input");
  input.type = "checkbox";
  input.dataset.trackAccessory = name;
  input.setAttribute("aria-label", "Track " + name + " on prep card");
  input.checked = gearJournal.has(gearJournal.plans.get(name), "tracked");
  input.addEventListener("change", () => setAccessoryTracking(name, input.checked));
  const caption = element("span", "", text);
  if (stage) caption.append(element("small", "tracked-stage", stage), slotPeersNote(name));
  label.append(input, caption);
  return label;
}

function renderAccessoryChoices() {
  const unfinished = gearJournal.unfinishedBossAccessories(progress.count);
  const stage = accessoryStage ?? (progress.count ? "unfinished" : "start");
  byId("unfinished-count").textContent = progress.count ? unfinished.length + " unfinished from defeated bosses" : "";
  byId("accessory-stage").value = stage;
  const choices = byId("accessory-choices");
  const rows = stage === "unfinished" ? unfinished : accessoryCrafts.filter(([after]) => (after ?? "start") === stage);
  const contents = [stage, ...rows.map(([, name]) => name)].join("|");
  if (choices.dataset.contents === contents) return;
  choices.dataset.contents = contents;
  const focused = document.activeElement?.dataset.trackAccessory;
  const restoreFocus = choices.contains(document.activeElement);
  choices.replaceChildren(...rows.map(([after, name]) => accessoryCheck(name, name,
    [stage === "unfinished" ? "After " + bosses[ids.indexOf(after)].name : "", accessorySlotLabel(gearJournal.plans.get(name))].filter(Boolean).join(" · "))));
  if (!rows.length) choices.append(element("p", "field-note", "No unfinished crafts from defeated bosses."));
  if (restoreFocus) ([...choices.querySelectorAll("input")].find(input => input.dataset.trackAccessory === focused) || byId("accessory-stage")).focus();
}

function renderTrackedAccessories() {
  const list = byId("prep-accessory");
  const { visible, hiddenCount } = gearJournal.prepAccessories();
  const visibleNames = new Set(visible.map(([, name]) => name));
  const existing = new Map();
  for (const row of [...list.children]) {
    const name = row.dataset.accessory;
    if (visibleNames.has(name)) {
      existing.set(name, row);
    } else {
      if (row.contains(document.activeElement)) {
        const hidden = gearJournal.has(gearJournal.plans.get(name), "tracked");
        (hidden ? byId("hide-owned") : byId("accessory-picker").querySelector("summary")).focus();
      }
      row.remove();
    }
  }
  for (const [index, [after, name, tip]] of visible.entries()) {
    let row = existing.get(name);
    if (row) {
      updateGearTracker(row.querySelector(".gear-tracker"));
    } else {
      const stage = after ? "After " + bosses[ids.indexOf(after)].name : "Starting gear";
      row = element("div", "tracked-item");
      row.dataset.accessory = name;
      const remove = element("button", "untrack-accessory", "Remove");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove " + name + " from prep card");
      remove.addEventListener("click", () => setAccessoryTracking(name, false));
      row.append(gearTracker(name, { title: name, tip, stage: stage + " · " + accessorySlotLabel(gearJournal.plans.get(name)) }), remove);
    }
    if (list.children[index] !== row) list.insertBefore(row, list.children[index] || null);
  }
  const empty = byId("tracked-empty");
  empty.hidden = visible.length > 0;
  empty.textContent = hiddenCount ? "All your tracked accessories are owned. Turn off Hide owned accessories to show them."
    : "Choose accessories to keep their crafting checklists here.";
}

function refreshAccessorySelections() {
  byId("hide-owned").checked = gearJournal.hideOwned;
  for (const input of document.querySelectorAll("input[data-track-accessory]")) {
    input.checked = gearJournal.has(gearJournal.plans.get(input.dataset.trackAccessory), "tracked");
  }
  if (!byId("journey-view").hidden) {
    renderAccessoryChoices();
    renderTrackedAccessories();
    renderSharedMaterials();
    renderSlotFit(byId("prep-slot-fit"));
  }
  if (selectedBoss && !byId("boss-accessories-panel").hidden) renderSlotFit(byId("boss-slot-fit"));
  updateSlotPeers();
}

function slotPeersNote(name) {
  const note = element("small", "slot-peers");
  note.dataset.slotPeers = name;
  note.hidden = true;
  return note;
}

function updateSlotPeers() {
  const tracked = trackedAccessoryPlans().filter(plan => !alternatePlacements[plan.id]);
  for (const note of document.querySelectorAll("[data-slot-peers]")) {
    const plan = gearJournal.plans.get(note.dataset.slotPeers);
    const peers = tracked.filter(other => other.slot === plan.slot && other !== plan);
    note.hidden = !peers.length;
    if (peers.length) {
      const exclusivePeer = plan.exclusive && peers.find(other => other.exclusive === plan.exclusive);
      if (exclusivePeer) {
        note.textContent = "Choose one " + plan.exclusive + " · " + exclusivePeer.name + " is also tracked.";
        continue;
      }
      const names = peers.slice(0, 2).map(other => other.name).join(", ");
      const more = peers.length > 2 ? " and " + (peers.length - 2) + " more" : "";
      note.textContent = "Also tracked for " + accessorySlots[plan.slot].label + " · " + names + more;
    }
  }
}

function trackedAccessoryPlans() {
  return accessoryCrafts.map(([, name]) => gearJournal.plans.get(name)).filter(plan => gearJournal.has(plan, "tracked"));
}

function renderSlotFit(panel) {
  const tracked = trackedAccessoryPlans();
  const selection = tracked.map(plan => plan.id).join("|");
  if (selection === panel.dataset.selection) return;
  panel.dataset.selection = selection;
  const summaryStatus = panel.querySelector("summary span");
  const body = panel.querySelector(":scope > div");
  if (!tracked.length) {
    summaryStatus.textContent = "· 0 tracked";
    const capacities = element("ul", "slot-capacities");
    for (const key of Object.keys(accessorySlots)) capacities.append(element("li", "", slotCapacityLabel(key)));
    capacities.append(element("li", "", "Shared Curio · 1 slot"));
    body.replaceChildren(element("p", "field-note", "Track an accessory to see which slots it uses and which picks fit together."), capacities);
    return;
  }
  const { rows, alternatives, conflicts, overflow, swaps } = compareAccessorySlots(tracked);
  const status = swaps ? "Swap " + swaps + (swaps === 1 ? " pick" : " picks") :
    overflow ? "Use the shared Curio slot" : "Fits in base slots";
  summaryStatus.textContent = "· " + status;
  const list = element("dl");
  for (const [family, names] of conflicts) {
    const group = element("div", "slot-overflow");
    group.append(element("dt", "", "Choose one " + family), element("dd", "", names.join(" or ")));
    list.append(group);
  }
  for (const { label, names, spaces, count, overflow: extra } of rows) {
    const group = element("div", extra ? "slot-overflow" : "");
    const usage = spaces + " / " + count + (extra ? " · " + extra + " over" : "");
    group.append(element("dt", "", label + " · " + usage), element("dd", "", names.join(", ")));
    list.append(group);
  }
  for (const { name, placement } of alternatives) {
    const group = element("div");
    group.append(element("dt", "", placement === "hotbar" ? "Hotbar" : "Bound illager"), element("dd", "", name));
    list.append(group);
  }
  const explanation = overflow ? "One item from any overfilled group can use the shared Curio slot." :
    "The shared Curio slot is free for one more wearable.";
  body.replaceChildren(element("p", "field-note",
    "Counts one of each tracked pick, including future and hidden owned gear. Assumes the pack’s base slots are free."), list,
    element("p", "field-note", explanation));
}

function setAccessoryTracking(name, checked) {
  const saved = gearJournal.set(gearJournal.plans.get(name), "tracked", checked, progress.count);
  if (saved === false) byId("notice").textContent = "Accessory selections are saved for this visit only.";
  refreshAccessorySelections();
}

function refreshOwnership() {
  refreshAccessorySelections();
  if (selectedBoss && byId("accessory-scope").value === "past") renderAccessories();
}

function renderNextBoss() {
  const boss = bosses[progress.count];
  const body = byId("prep-body");
  const link = byId("next-action");
  body.hidden = !boss;
  const previous = bosses[progress.count - 1];
  byId("prep-stamp").replaceChildren(stamp(boss || previous));
  byId("prep-title").textContent = boss ? boss.name : "All eleven bosses defeated";
  byId("prep-act").textContent = boss ? "Before the next boss · Act " + boss.act : "Journey complete";
  link.href = boss ? bossUrl(boss) : "#boss-grid";
  link.textContent = boss ? "Open boss guide →" : "Review defeated bosses ↓";
  refreshAccessorySelections();
  if (!boss) {
    delete body.dataset.boss;
    return;
  }
  if (body.dataset.boss !== boss.id) {
    body.dataset.boss = boss.id;
    body.querySelector(".prep-materials").open = false;
    byId("prep-gear").replaceChildren(...boss.gear.map(([name, tip]) => gearTracker(name, { title: name, tip })));
  } else {
    byId("prep-gear").querySelectorAll(".gear-tracker").forEach(updateGearTracker);
  }
  renderPrepRoute(boss);
  byId("prep-unlock").textContent = boss.unlock;
  updatePrepCount();
}

function renderAccessories() {
  const actIndex = ids.indexOf(selectedBoss.id);
  const scope = byId("accessory-scope").value;
  const rows = scope === "past" ? gearJournal.unfinishedBossAccessories(Math.min(actIndex, progress.count)) :
    accessoryCrafts.filter(([after]) => scope === "all" ? ids.indexOf(after) <= actIndex : after === selectedBoss.id);
  const list = byId("accessory-list");
  const restoreFocus = list.contains(document.activeElement);
  const focusedField = document.activeElement?.dataset.field;
  const focusedItem = document.activeElement?.closest("li")?.dataset.accessory;
  const open = new Set([...list.querySelectorAll("details[open]")].map(details => details.dataset.gear));
  list.replaceChildren(...rows.map(([after, name, reason], index) => {
    const item = element("li");
    item.dataset.accessory = name;
    const head = element("div", "craft-head");
    const title = element("h3");
    title.append(element("span", "craft-rank", (index + 1) + "."), name);
    const toggle = accessoryCheck(name, "Track on prep card");
    toggle.classList.add("track-toggle");
    head.append(title, toggle);
    item.append(head);
    item.append(element("small", "craft-slot", accessorySlotLabel(gearJournal.plans.get(name))), slotPeersNote(name));
    if (scope !== "act") item.append(element("small", "craft-stage", after ? "After " + bosses[ids.indexOf(after)].name : "Starting gear"));
    const checklist = gearTracker(name, { title: "Crafting checklist" });
    checklist.open = open.has(name);
    item.append(element("p", "", reason), checklist);
    return item;
  }));
  byId("craft-empty").hidden = rows.length > 0;
  updateSlotPeers();
  if (restoreFocus) {
    const row = [...list.children].find(item => item.dataset.accessory === focusedItem);
    const inputs = row ? [...row.querySelectorAll("input")] : [];
    (inputs.find(input => input.dataset.field === focusedField) || byId("accessory-scope")).focus();
  }
}

function servantFoci(foci) {
  const details = element("details", "comparison servant-foci");
  const list = element("dl");
  fillDescriptions(list, foci);
  details.append(element("summary", "", "Servant foci at this tier"), list,
    element("p", "comparison-note", "These foci pass their Keeper requirement here. Check the Black Book and JEI for each ritual’s setup and ingredients."));
  return details;
}

function renderBossMods(boss) {
  const classic = byId("mod-rules").value === "classic";
  const groups = [];
  for (const mod of modGuides) {
    const steps = mod.steps.filter(step => stageAfter(step, classic) === boss.id);
    if (!steps.length) continue;
    const details = element("details", "comparison");
    details.append(element("summary", "", mod.short));
    const list = element("dl");
    fillDescriptions(list, steps.map(step => [step.title, step.tip]));
    details.append(list);
    for (const step of steps) {
      if (step.foci) details.append(servantFoci(step.foci));
    }
    details.append(guideLink("Open " + mod.short + " guide →", "#mod/" + mod.id));
    groups.push(details);
  }
  byId("boss-mods").replaceChildren(...groups);
  if (!groups.length) byId("boss-mods").append(element("p", "field-note", "No new mod milestones at this act."));
}

function renderModPages() {
  const classic = byId("mod-rules").value === "classic";
  const mod = selectedMod;
  byId("mods-back").hidden = !mod;
  byId("mods-kicker").textContent = mod ? "Pack 6.6.9 · Mod " + mod.version : "The workshop";
  byId("mods-title").textContent = mod ? mod.name : "Mod guides";
  byId("mods-intro").textContent = mod ? mod.intro : "Follow a mod from its first useful craft to the upgrades your boss victories open.";
  byId("mod-run-progress").textContent = byId("boss-count").textContent + " · Matches the victories in your boss journal.";
  const content = byId("mod-content");
  const openProjects = new Set(content.dataset.guide === mod?.id
    ? [...content.querySelectorAll(".workshop-project[open] > summary")].map(summary => summary.textContent) : []);
  content.dataset.guide = mod?.id || "";
  content.replaceChildren();
  if (!mod) {
    const grid = element("div", "mod-grid");
    for (const guide of modGuides) {
      const card = element("article", "mod-card");
      const link = guideLink("", "#mod/" + guide.id, "mod-open");
      const available = guide.steps.filter(step => ids.indexOf(stageAfter(step, classic)) < progress.count).length;
      link.append(element("span", "eyebrow", available + " of " + guide.steps.length + " milestones available"),
        element("h2", "", guide.name), element("p", "", guide.intro), element("span", "guide-link", "Open guide →"));
      card.append(link, followControl(guide));
      grid.append(card);
    }
    content.append(grid);
    return;
  }
  content.append(followControl(mod), modProjects(mod), element("h2", "timeline-heading", "Progression"));
  for (const project of content.querySelectorAll(".workshop-project")) {
    project.open = openProjects.has(project.querySelector("summary").textContent);
  }
  const timeline = element("ol", "mod-timeline");
  const ordered = [...mod.steps].sort((a, b) => ids.indexOf(stageAfter(a, classic)) - ids.indexOf(stageAfter(b, classic)));
  for (const step of ordered) {
    const after = stageAfter(step, classic);
    const boss = bosses[ids.indexOf(after)];
    const available = !boss || ids.indexOf(after) < progress.count;
    const row = element("li", available ? "milestone" : "milestone locked");
    const status = boss ? (available ? "Available after " : "Opens after ") + boss.name : "Available from the start";
    row.append(element("span", "eyebrow", step.kind ? step.kind + " · " + status : status), element("h2", "", step.title));
    if (available) {
      row.append(element("p", "", step.tip));
      if (step.foci) row.append(servantFoci(step.foci));
    }
    if (boss) row.append(guideLink((available ? "View " : "Scout ") + boss.name + " →", bossUrl(boss)));
    timeline.append(row);
  }
  content.append(timeline, guideLink(mod.source[0] + " ↗", mod.source[1]));
}

function buildJournal() {
  byId("accessory-stage").append(new Option("Starting gear", "start"));
  for (const boss of bosses) {
    byId("accessory-stage").append(new Option("Act " + boss.act + " · " + boss.name, boss.id));
    const link = element("a", "boss-tile");
    link.href = bossUrl(boss);
    const copy = element("div", "tile-copy");
    const state = element("span", "tile-status");
    copy.append(element("span", "eyebrow", "Act " + boss.act), element("strong", "", boss.name), state);
    const arrow = element("span", "tile-arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    link.append(stamp(boss), copy, arrow);
    const check = element("input");
    check.type = "checkbox";
    check.setAttribute("aria-label", boss.name + " defeated");
    check.addEventListener("change", () => changeDefeat(boss, check.checked));
    const label = element("label", "tile-check");
    label.append(check, "Defeated");
    const card = element("div", "boss-card");
    card.append(link, label);
    cards.set(boss.id, { link, state, check });
    byId("boss-grid").append(card);
  }
  for (const note of notes) {
    const card = element("article", "note-card");
    card.append(element("p", "eyebrow", note.label), element("h2", "", note.name), element("p", "", note.text));
    byId("notes").append(card);
  }
}

function renderProgress() {
  const count = progress.count;
  byId("boss-count").textContent = count + " of " + bosses.length + " defeated";
  byId("boss-progress").value = count;
  if (!byId("journey-view").hidden) {
    renderNextBoss();
    renderFollowedMods();
  }
  bosses.forEach((boss, index) => {
    const { link, state, check } = cards.get(boss.id);
    link.dataset.status = index < count ? "done" : index === count ? "next" : "upcoming";
    state.textContent = index < count ? "Complete" : index === count ? "Up next" : "Upcoming";
    check.checked = index < count;
    check.disabled = index > count || index < count - 1;
  });
  if (!byId("mods-view").hidden) renderModPages();
  if (!byId("hunts-view").hidden) refreshGearChecks();
  if (!selectedBoss) return;
  if (!byId("boss-accessories-panel").hidden) renderSlotFit(byId("boss-slot-fit"));
  if (!byId("boss-accessories-panel").hidden && byId("accessory-scope").value === "past") renderAccessories();
  refreshGearChecks();
  const index = ids.indexOf(selectedBoss.id);
  const ruleLabel = byId("mod-rules").value === "classic" ? "Classic Locks" : "Standard rules";
  byId("boss-mod-status").textContent = (index < count ? "Reached in your journal" : "Preview after victory") + " · " + ruleLabel;
  const action = byId("defeat-action");
  action.disabled = cards.get(selectedBoss.id).check.disabled;
  action.dataset.action = index >= count ? "record" : "undo";
  action.textContent = index >= count ? "Mark defeated" : index === count - 1 ? "Undo defeat" : "✓ Defeated";
  byId("defeat-hint").textContent = index > count
    ? "Record " + bosses[index - 1].name + " first."
    : index < count - 1 ? "Undo later victories first to change this one." : "";
}

function fillDescriptions(list, rows) {
  list.replaceChildren(...rows.map(([name, description]) => {
    const pair = element("div");
    pair.append(element("dt", "", name), element("dd", "", description));
    return pair;
  }));
}

function renderSummonRoute(boss, route) {
  byId("summon-route").value = route.id;
  byId("summon-note").textContent = route.note;
  byId("summon-note").hidden = !route.note;
  fillDescriptions(byId("materials"), route.materials);
  const souls = byId("soul-comparison");
  souls.hidden = route.id !== "boss-soul";
  souls.open = false;
  if (!souls.hidden) {
    byId("soul-baseline").textContent = boss.souls.baseline;
    fillDescriptions(byId("soul-options"), boss.souls.options);
  }
}

function chosenRoute(boss, routes = summonRoutesFor(boss)) {
  let choice = routeChoices.get(boss.id);
  if (choice === undefined && routes.length > 1) {
    try { choice = localStorage.getItem(routeKeyPrefix + boss.id); }
    catch { /* Keep using the default until the player chooses a route. */ }
  }
  return routes.find(route => route.id === choice) || routes[0];
}

function showSummonPicker(boss) {
  const routes = summonRoutesFor(boss);
  const picker = byId("summon-route");
  byId("route-field").hidden = routes.length === 1;
  picker.replaceChildren(...routes.map(route => new Option(route.label, route.id)));
  renderSummonRoute(boss, chosenRoute(boss, routes));
}

function showBoss(boss, accessoryView, sameBoss) {
  const index = ids.indexOf(boss.id);
  const previous = bosses[index - 1];
  const next = bosses[index + 1];
  const section = accessoryView ? "/accessories" : "";
  const back = byId("prev-boss");
  back.hidden = !previous;
  back.textContent = previous ? "← Previous · " + previous.name : "";
  back.href = previous ? bossUrl(previous) + section : "#boss-grid";
  byId("next-boss").textContent = next ? "Scout " + next.name + " →" : "Back to all bosses →";
  byId("next-boss").href = next ? bossUrl(next) + section : "#boss-grid";
  byId("boss-guide-link").setAttribute("aria-current", accessoryView ? "false" : "page");
  byId("boss-accessories-link").setAttribute("aria-current", accessoryView ? "page" : "false");
  byId("boss-guide-panel").hidden = accessoryView;
  byId("boss-accessories-panel").hidden = !accessoryView;
  if (sameBoss) return;

  byId("entry-stamp").replaceChildren(stamp(boss));
  byId("entry-act").textContent = "Act " + boss.act + " · " + boss.tier;
  byId("entry-name").textContent = boss.name;
  byId("entry-subtitle").textContent = boss.title || "";
  byId("entry-subtitle").hidden = !boss.title;
  const url = bossUrl(boss);
  byId("boss-guide-link").href = url;
  byId("boss-accessories-link").href = url + "/accessories";
  byId("accessory-scope").value = "act";
  byId("materials-label").textContent = boss.prerequisite ? "First summon" : "Summoning materials";
  byId("summon-name").textContent = boss.prerequisite || boss.summon;
  showSummonPicker(boss);
  byId("unlocks").textContent = boss.unlock;
  byId("staff-verdict").textContent = boss.staffAdvice;
  byId("staff-comparison").hidden = !boss.staffs;
  byId("staff-comparison").open = false;
  fillDescriptions(byId("staff-options"), boss.staffs || []);
  // Each listed Keeper adds 6% of the class's base +25% bonus.
  const damage = 25 + (index + 1) * 1.5;
  byId("class-growth").textContent = "Your class grants +" + damage + "% Minion Damage after this act.";
  byId("gear").replaceChildren(...boss.gear.map(([name, tip]) => {
    const item = element("li");
    item.append(element("strong", "", name), " — " + tip, gearTracker(name));
    return item;
  }));
  const upgrades = gearPlans.filter(plan => plan.after === boss.id);
  byId("gear-upgrades").hidden = !upgrades.length;
  byId("gear-upgrades").open = false;
  byId("upgrade-trackers").replaceChildren(...upgrades.map(({ name }) => gearTracker(name, { title: name })));
  renderAccessories();
  renderBossMods(boss);
  const hunts = optionalHunts.filter(hunt => hunt.scoutAfter === boss.id);
  byId("boss-hunts").hidden = !hunts.length;
  byId("boss-hunts").querySelector("div").replaceChildren(...hunts.map(hunt => {
    const row = element("div");
    row.append(guideLink(hunt.name + " →", "#hunt/" + hunt.id), element("p", "", hunt.payoff));
    return row;
  }));
}

function showHunts(hunt) {
  const title = hunt?.name || "Optional hunts";
  byId("hunts-title").textContent = title;
  byId("hunts-intro").textContent = hunt ? hunt.payoff : "Choose a side trip for a specific drop. Scout the encounter and track its reward.";
  byId("hunts-back").hidden = !hunt;
  const list = byId("hunt-list");
  list.className = hunt ? "hunt-detail" : "hunt-grid";
  if (!hunt) {
    list.replaceChildren(...optionalHunts.map(entry => {
      const card = element("article", "mod-card");
      const link = guideLink("", "#hunt/" + entry.id, "mod-open");
      link.append(element("span", "eyebrow", entry.mod), element("h2", "", entry.name),
        element("p", "", entry.payoff), element("span", "guide-link", "Scout hunt →"));
      card.append(link);
      return card;
    }));
    return;
  }
  const notes = element("dl", "hunt-notes");
  fillDescriptions(notes, [["When it’s worth the trip", hunt.when], ["Where to go", hunt.find], ["What to collect", hunt.collect]]);
  const rewards = element("section", "hunt-rewards");
  rewards.append(element("h2", "", "Hunt rewards"));
  for (const name of hunt.rewards) {
    const plan = gearJournal.plans.get(name);
    const item = element("div", "hunt-reward");
    item.append(element("h3", "", name));
    if (plan.accessory) item.append(element("small", "craft-slot", accessorySlotLabel(plan)), accessoryCheck(name, "Track on prep card"));
    item.append(gearTracker(name, { linkHunt: false }));
    rewards.append(item);
  }
  list.replaceChildren(notes, rewards);
}

function showPage(moveFocus = false) {
  const handbook = location.hash === "#handbook";
  const hunt = optionalHunts.find(entry => location.hash === "#hunt/" + entry.id);
  const hunts = Boolean(hunt) || location.hash === "#hunts";
  const bossRoute = /^#boss\/([\w-]+)(\/accessories)?$/.exec(location.hash);
  const previousBoss = selectedBoss;
  selectedBoss = bosses.find(boss => boss.id === bossRoute?.[1]);
  const sameBoss = Boolean(selectedBoss && selectedBoss === previousBoss);
  const accessoryView = Boolean(selectedBoss && bossRoute[2]);
  selectedMod = modGuides.find(mod => location.hash === "#mod/" + mod.id);
  const mods = Boolean(selectedMod) || location.hash === "#mods";
  const overview = !handbook && !selectedBoss && !mods && !hunts;
  byId("journal-hero").hidden = !overview;
  byId("journey-view").hidden = !overview;
  byId("handbook-view").hidden = !handbook;
  byId("boss-view").hidden = !selectedBoss;
  byId("mods-view").hidden = !mods;
  byId("hunts-view").hidden = !hunts;
  byId("nav-hunts").setAttribute("aria-current", hunts ? "page" : "false");
  byId("nav-mods").setAttribute("aria-current", mods ? "page" : "false");
  byId("nav-journey").setAttribute("aria-current", overview || selectedBoss ? "page" : "false");
  byId("nav-handbook").setAttribute("aria-current", handbook ? "page" : "false");
  if (selectedBoss) showBoss(selectedBoss, accessoryView, sameBoss);
  if (hunts) showHunts(hunt);
  document.title = (selectedBoss?.name || selectedMod?.name || hunt?.name || (hunts ? "Optional hunts" : mods ? "Mod guides" : handbook ? "Class handbook" : "Boss journal"))
    + (accessoryView ? " · Accessories" : "") + " · Linggango Field Guide";
  byId("notice").textContent = storageAvailable ? "" : "Progress is available for this visit only.";
  renderProgress();
  if (location.hash === "#slot-check") {
    openPrepSlotCheck();
  } else if (location.hash === "#boss-grid") {
    const heading = byId("journey-title");
    heading.focus({ preventScroll: true });
    heading.scrollIntoView();
  } else if (moveFocus && sameBoss) {
    byId(accessoryView ? "boss-accessories-link" : "boss-guide-link").focus();
  } else if (moveFocus) {
    const heading = byId(selectedBoss ? "entry-name" : hunts ? "hunts-title" : mods ? "mods-title" : handbook ? "handbook-title" : "hero-title");
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function openPrepSlotCheck() {
  const panel = byId("prep-slot-fit");
  panel.open = true;
  panel.querySelector("summary").focus({ preventScroll: true });
  panel.scrollIntoView({ block: "start" });
}

restore();
function loadWorldRules() {
  try { byId("mod-rules").value = localStorage.getItem(rulesKey) === "classic" ? "classic" : "standard"; }
  catch { /* The selector still works during this visit. */ }
}
loadWorldRules();
buildJournal();
showPage();
byId("slot-check-link").addEventListener("click", event => {
  if (location.hash === "#slot-check" && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    openPrepSlotCheck();
  }
});
byId("choose-slot-picks").addEventListener("click", () => {
  byId("accessory-picker").open = true;
  byId("accessory-stage").focus();
});
byId("choose-boss-picks").addEventListener("click", () => {
  (byId("accessory-list").querySelector("input[data-track-accessory]") || byId("accessory-scope")).focus();
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  byId("main").focus();
});
window.addEventListener("hashchange", () => showPage(true));
window.addEventListener("storage", event => {
  if (event.key?.startsWith(followPrefix) || event.key === futureCraftsKey) {
    gearJournal.invalidate(event.key);
    for (const input of document.querySelectorAll("input[data-follow]")) {
      input.checked = gearJournal.readCheck(followPrefix + input.dataset.follow);
    }
    if (!byId("journey-view").hidden) {
      if (event.key === futureCraftsKey) renderSharedMaterials();
      else renderFollowedMods();
    }
    return;
  }
  if (event.key === null || event.key.startsWith(gearKeyPrefix)) {
    gearJournal.invalidate(event.key);
    if (event.key === null || event.key === hideOwnedKey || event.key.endsWith("/tracked")) {
      refreshAccessorySelections();
      if (event.key !== null) return;
    }
    if (event.key !== null) {
      if (event.key.endsWith("/owned")) refreshOwnership();
      else if (!byId("journey-view").hidden) renderSharedMaterials();
      refreshGearChecks();
      return;
    }
  }
  if (event.key === null) {
    routeChoices.clear();
    if (selectedBoss) showSummonPicker(selectedBoss);
  } else if (event.key.startsWith(routeKeyPrefix)) {
    const id = event.key.slice(routeKeyPrefix.length);
    routeChoices.delete(id);
    if (selectedBoss?.id === id) showSummonPicker(selectedBoss);
    const next = bosses[progress.count];
    if (!byId("journey-view").hidden && next?.id === id) renderPrepRoute(next);
    return;
  }
  if (event.key === rulesKey || event.key === null) {
    loadWorldRules();
    if (selectedBoss) renderBossMods(selectedBoss);
  }
  if (event.key === rulesKey) { renderProgress(); return; }
  if (event.key !== saveKey && event.key !== null) return;
  restore();
  renderProgress();
});
byId("main").addEventListener("change", event => {
  const input = event.target;
  if (input.dataset.follow) {
    const saved = gearJournal.writeCheck(followPrefix + input.dataset.follow, input.checked);
    byId("notice").textContent = saved ? "" : "Followed mods are saved for this visit only.";
    return;
  }
  const details = input.closest(".gear-tracker");
  if (!details || !input.matches("input[data-field]")) return;
  const plan = gearJournal.plans.get(details.dataset.gear);
  const saved = gearJournal.set(plan, input.dataset.field, input.checked, progress.count);
  if (saved === false) byId("notice").textContent = "Gear checks are saved for this visit only.";
  if (plan.accessory && input.dataset.field === "owned") refreshOwnership();
  else if (plan.accessory && !byId("journey-view").hidden) renderSharedMaterials();
  refreshGearChecks();
});
byId("include-future").addEventListener("change", event => {
  if (!gearJournal.writeCheck(futureCraftsKey, event.target.checked)) byId("notice").textContent = "This preference is saved for this visit only.";
  renderSharedMaterials();
});
byId("hide-owned").addEventListener("change", event => {
  if (!gearJournal.setHideOwned(event.target.checked)) {
    byId("notice").textContent = "This preference is saved for this visit only.";
  }
  renderTrackedAccessories();
  updateSlotPeers();
});
byId("summon-route").addEventListener("change", event => {
  if (!selectedBoss) return;
  const route = summonRoutesFor(selectedBoss).find(option => option.id === event.target.value);
  if (!route) return;
  routeChoices.set(selectedBoss.id, route.id);
  try { localStorage.setItem(routeKeyPrefix + selectedBoss.id, route.id); }
  catch { byId("notice").textContent = "Your summon route is saved for this visit only."; }
  renderSummonRoute(selectedBoss, route);
});
byId("accessory-scope").addEventListener("change", renderAccessories);
byId("accessory-stage").addEventListener("change", event => {
  accessoryStage = event.target.value;
  renderAccessoryChoices();
  updateSlotPeers();
});
byId("mod-rules").addEventListener("change", () => {
  try { localStorage.setItem(rulesKey, byId("mod-rules").value); }
  catch { /* Keep the selection for this visit. */ }
  renderProgress();
});
byId("defeat-action").addEventListener("click", () => {
  if (selectedBoss) changeDefeat(selectedBoss, byId("defeat-action").dataset.action === "record");
});

function changeDefeat(boss, marking) {
  if (storageAvailable) restore();
  if (progress.setChecked(boss.id, marking)) {
    if (storageAvailable) {
      try { localStorage.setItem(saveKey, JSON.stringify(progress.snapshot())); }
      catch { storageAvailable = false; }
    }
    byId("notice").textContent = boss.name + (marking ? " marked defeated." : " defeat undone.")
      + (storageAvailable ? "" : " Progress is available for this visit only.");
  }
  renderProgress();
}
