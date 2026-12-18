"use strict";

const storageKey = "linggango.puppeteer.6.6.9.opening.v1";
const steps = chapters.flatMap(chapter => chapter.steps);
const ids = steps.map(step => step.id);
const byId = id => document.getElementById(id);
const rows = [];
const acts = [];
let storageAvailable = true;

function readProgress() {
  let saved = null;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw !== null) {
      try { saved = JSON.parse(raw); } catch { /* Discard a damaged record. */ }
    }
  } catch {
    storageAvailable = false;
  }
  return new JourneyProgress(ids, saved);
}

let progress = readProgress();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function makeRoutes() {
  const details = element("details", "routes");
  details.append(element("summary", "", "Compare coin recipes"));
  const list = element("dl");
  for (const [name, recipe] of coinRoutes) {
    list.append(element("dt", "", name), element("dd", "", recipe));
  }
  details.append(list);
  return details;
}

function buildChapters() {
  for (const chapter of chapters) {
    const panel = element("details", "chapter");
    const summary = element("summary", "chapter-title");
    const mark = element("span", "chapter-mark", chapter.mark);
    mark.setAttribute("aria-hidden", "true");
    const heading = element("span", "chapter-heading");
    const name = element("strong", "", chapter.name);
    heading.append(element("span", "eyebrow", chapter.act), name);
    const status = element("span", "chapter-status");
    const arrow = element("span", "chevron");
    arrow.setAttribute("aria-hidden", "true");
    summary.append(mark, heading, status, arrow);
    panel.append(summary);
    const start = rows.length;
    for (const step of chapter.steps) {
      const row = element("div", "step");
      const box = element("input");
      box.type = "checkbox";
      box.id = step.id;
      const copy = element("div", "step-copy");
      const label = element("label", "", step.name);
      label.htmlFor = step.id;
      const state = element("span", "step-state");
      state.id = step.id + "-state";
      const detail = element("p", "", step.detail);
      detail.id = step.id + "-detail";
      box.setAttribute("aria-describedby", state.id + " " + detail.id);
      box.addEventListener("change", () => changeStep(step.id, box.checked));
      copy.append(label, state, detail);
      if (step.routes) copy.append(makeRoutes());
      copy.append(element("span", "mod-label", step.mod));
      row.append(box, copy);
      panel.append(row);
      rows.push({ row, box, state });
    }
    acts.push({ panel, status, start, end: rows.length });
    byId("chapters").append(panel);
  }
}

function buildNotes() {
  for (const note of notes) {
    const card = element("article", "note-card");
    card.append(element("p", "eyebrow", note.label), element("h3", "", note.name), element("p", "", note.text));
    byId("notes").append(card);
  }
}

function currentAct() {
  return acts.find(act => progress.count < act.end) || acts[acts.length - 1];
}

function render() {
  const n = progress.count;
  const total = steps.length;
  rows.forEach(({ row, box, state }, i) => {
    box.checked = i < n;
    box.disabled = i > n || i < n - 1;
    row.dataset.status = i < n ? "done" : i === n ? "next" : "locked";
    if (i < n - 1) state.textContent = "Complete · undo later steps first";
    else if (i < n) state.textContent = "Complete · can undo";
    else if (i === n) state.textContent = "Up next";
    else state.textContent = "After “" + steps[i - 1].name + "”";
  });
  for (const act of acts) {
    const done = Math.max(0, Math.min(n, act.end) - act.start);
    act.panel.dataset.status = n >= act.end ? "done" : n < act.start ? "locked" : "next";
    act.status.textContent = (n >= act.end ? "Complete" : n < act.start ? "Locked" : "In progress") + " · " + done + "/" + (act.end - act.start);
  }
  const keepers = steps.slice(0, n).filter(step => step.boss).length;
  byId("keeper-count").textContent = keepers + " of 2 Keepers";
  byId("step-count").textContent = n + " / " + total + " STEPS";
  byId("mini-count").textContent = n + " of " + total + " steps";
  byId("percent").textContent = Math.round(n / total * 100) + "%";
  [...byId("bar").children].forEach((segment, i) => segment.classList.toggle("filled", i < n));
  byId("finished").hidden = n < total;
  byId("next-action").firstChild.textContent = n === total ? "Review checklist " : "Go to next step ";
}

function changeStep(id, checked) {
  if (storageAvailable) progress = readProgress();
  const changed = progress.setChecked(id, checked);
  if (changed && storageAvailable) {
    try { localStorage.setItem(storageKey, JSON.stringify(progress.snapshot())); }
    catch { storageAvailable = false; }
  }
  render();
  currentAct().panel.open = true;
  let message = progress.count === steps.length ? "Opening stretch complete." : "Up next — " + steps[progress.count].name + ".";
  if (!storageAvailable) message += " Changes will last for this page session only.";
  byId("notice").textContent = message;
}

function showPage() {
  const handbook = location.hash === "#handbook";
  byId("journey-view").hidden = handbook;
  byId("handbook-view").hidden = !handbook;
  byId("class-link").hidden = handbook;
  byId("nav-journey").setAttribute("aria-current", handbook ? "false" : "page");
  byId("nav-handbook").setAttribute("aria-current", handbook ? "page" : "false");
  byId("hero-label").textContent = handbook ? "Puppeteer handbook" : "Puppeteer journey";
  byId("hero-title").textContent = handbook ? "Pulling the strings" : "The opening stretch";
  byId("hero-description").textContent = handbook
    ? "Build around your minions, direct their attacks, and turn Keeper rewards into new summons."
    : "Guide your first summons from sticks and stones to the fall of the first two Keepers.";
  document.title = (handbook ? "Class handbook" : "The Puppeteer’s journey") + " · Linggango Field Guide";
}

buildChapters();
buildNotes();
for (const step of steps) byId("bar").append(element("i"));
render();
currentAct().panel.open = true;
showPage();
if (!storageAvailable) byId("notice").textContent = "Browser storage is unavailable. Progress will last for this page session only.";
window.addEventListener("hashchange", showPage);
window.addEventListener("storage", event => {
  if (event.key !== storageKey && event.key !== null) return;
  progress = readProgress();
  render();
  currentAct().panel.open = true;
});
byId("next-action").addEventListener("click", () => {
  if (location.hash !== "#journey") location.hash = "journey";
  showPage();
  const target = rows[Math.min(progress.count, steps.length - 1)].box;
  currentAct().panel.open = true;
  target.focus({ preventScroll: true });
  target.closest(".step").scrollIntoView({ block: "center" });
});
