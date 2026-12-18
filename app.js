"use strict";

const saveKey = "linggango.puppeteer.6.6.9.defeated-bosses.v1";
const openingKey = "linggango.puppeteer.6.6.9.opening.v1";
const ids = bosses.map(boss => boss.id);
const byId = id => document.getElementById(id);
const cards = new Map();
let selectedBoss;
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

function buildJournal() {
  for (const boss of bosses) {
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
  const next = bosses[count];
  byId("boss-count").textContent = count + " of " + bosses.length + " defeated";
  byId("boss-progress").value = count;
  const callToAction = byId("next-action");
  callToAction.href = next ? bossUrl(next) : "#boss-grid";
  callToAction.textContent = next ? "Prepare for " + next.name + " →" : "Review defeated bosses ↓";
  bosses.forEach((boss, index) => {
    const { link, state, check } = cards.get(boss.id);
    link.dataset.status = index < count ? "done" : index === count ? "next" : "upcoming";
    state.textContent = index < count ? "Complete" : index === count ? "Up next" : "Upcoming";
    check.checked = index < count;
    check.disabled = index > count || index < count - 1;
  });
  if (!selectedBoss) return;
  const index = ids.indexOf(selectedBoss.id);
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

function showBoss(boss) {
  const index = ids.indexOf(boss.id);
  byId("entry-stamp").replaceChildren(stamp(boss));
  byId("entry-act").textContent = "Act " + boss.act + " · " + boss.tier;
  byId("entry-name").textContent = boss.name;
  byId("entry-subtitle").textContent = boss.title || "";
  byId("entry-subtitle").hidden = !boss.title;
  byId("summon-name").textContent = boss.summon;
  byId("summon-note").textContent = boss.sourceNote || "Gather one set for a summon.";
  fillDescriptions(byId("materials"), boss.materials);
  const souls = byId("soul-comparison");
  souls.hidden = !boss.souls;
  souls.open = false;
  if (boss.souls) {
    byId("soul-baseline").textContent = boss.souls.baseline;
    fillDescriptions(byId("soul-options"), boss.souls.options);
  }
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
    item.append(element("strong", "", name), " — " + tip);
    return item;
  }));
  const next = bosses[index + 1];
  const previous = bosses[index - 1];
  const back = byId("prev-boss");
  back.hidden = !previous;
  back.textContent = previous ? "← Previous · " + previous.name : "";
  back.href = previous ? bossUrl(previous) : "#journey";
  byId("next-boss").textContent = next ? "Scout " + next.name + " →" : "Back to all bosses →";
  byId("next-boss").href = next ? bossUrl(next) : "#journey";
}

function showPage(moveFocus = false) {
  const handbook = location.hash === "#handbook";
  selectedBoss = bosses.find(boss => bossUrl(boss) === location.hash);
  const overview = !handbook && !selectedBoss;
  byId("journal-hero").hidden = !overview;
  byId("journey-view").hidden = !overview;
  byId("handbook-view").hidden = !handbook;
  byId("boss-view").hidden = !selectedBoss;
  byId("nav-journey").setAttribute("aria-current", handbook ? "false" : "page");
  byId("nav-handbook").setAttribute("aria-current", handbook ? "page" : "false");
  if (selectedBoss) showBoss(selectedBoss);
  document.title = (selectedBoss?.name || (handbook ? "Class handbook" : "Boss journal")) + " · Linggango Field Guide";
  byId("notice").textContent = storageAvailable ? "" : "Progress is available for this visit only.";
  renderProgress();
  if (moveFocus && location.hash !== "#boss-grid") {
    const heading = byId(selectedBoss ? "entry-name" : handbook ? "handbook-title" : "hero-title");
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

restore();
buildJournal();
showPage();
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  byId("main").focus();
});
window.addEventListener("hashchange", () => showPage(true));
window.addEventListener("storage", event => {
  if (event.key !== saveKey && event.key !== null) return;
  restore();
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
