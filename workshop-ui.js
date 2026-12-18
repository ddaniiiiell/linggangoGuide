"use strict";

const followPrefix = "linggango.guide.follow.";
const futureCraftsKey = "linggango.guide.materials.include-future";

function followControl(mod) {
  const label = element("label", "accessory-check follow-control");
  const input = element("input");
  input.type = "checkbox";
  input.dataset.follow = mod.id;
  input.checked = gearJournal.readCheck(followPrefix + mod.id);
  input.setAttribute("aria-label", "Follow " + mod.name + " on the prep card");
  label.append(input, "Follow on prep card");
  return label;
}

function renderFollowedMods() {
  const classic = byId("mod-rules").value === "classic";
  const following = modGuides.filter(mod => gearJournal.readCheck(followPrefix + mod.id));
  const feed = byId("followed-feed");
  feed.replaceChildren();
  if (!following.length) {
    feed.append(element("p", "field-note", "Follow a guide to see what your latest victory opened and which upgrade comes next."));
    return;
  }
  for (const mod of following) {
    const { latest, available, next, upcoming } = followedMilestones(mod, ids, progress.count, classic);
    const entry = element("div", "followed-mod");
    entry.append(guideLink(mod.short + " →", "#mod/" + mod.id));
    const stage = latest === 0 ? "Starting milestones" : (latest === progress.count ? "Just opened after " : "Available since ") + bosses[latest - 1].name;
    const reached = element("p");
    reached.append(element("strong", "", stage + ". "), available.map(step => step.title).join(" · "));
    entry.append(reached);
    if (upcoming.length) {
      const preview = element("p", "field-note");
      preview.append(element("strong", "", "Next after " + bosses[next - 1].name + ". "), upcoming.map(step => step.title).join(" · "));
      entry.append(preview);
    }
    feed.append(entry);
  }
}

function renderSharedMaterials() {
  const include = gearJournal.readCheck(futureCraftsKey);
  byId("include-future").checked = include;
  const { rows, setups, active, future } = sharedMaterials(gearJournal, progress.count, include);
  const count = active + (include ? future : 0);
  byId("shared-count").textContent = count ? count + (count === 1 ? " craft" : " crafts") : "";
  const list = byId("shared-list");
  const expanded = new Set([...list.querySelectorAll("details[open]")].map(el => el.dataset.material));
  const focused = list.contains(document.activeElement) ? document.activeElement.dataset.stock : null;
  const fragment = document.createDocumentFragment();
  if (future) fragment.append(element("p", "field-note", future + (future === 1 ? " tracked craft opens" : " tracked crafts open") + " after a future boss. Supplies can be set aside once a craft unlocks."));
  if (!rows.length) {
    fragment.append(element("p", "field-note", future ? "Choose Include future crafts to preview their materials." : "Track an unowned accessory to start a materials list."));
  }
  const groupNames = [...new Set(rows.map(row => row.group))].sort();
  for (const group of groupNames) {
    const section = element("section", "supply-group");
    section.append(element("h4", "", group));
    for (const row of rows.filter(row => row.group === group)) {
      const line = element("div", "supply-row");
      const details = element("details");
      details.dataset.material = row.key;
      details.open = expanded.has(row.key);
      const summary = element("summary");
      const balance = element("span", "supply-balance");
      summary.append(element("strong", "", row.name), balance);
      const uses = element("ul");
      details.append(summary, element("p", "field-note", row.source), uses);
      if (row.recipe?.after) details.append(guideLink("View the ingredient’s checklist →", "#boss/" + row.recipe.after + "/accessories"));
      const label = element("label", "stock-label", "Set aside");
      const input = element("input");
      input.type = "number";
      input.min = "0";
      input.max = String(row.editable);
      input.step = "1";
      input.inputMode = "numeric";
      input.dataset.stock = row.key;
      input.disabled = row.editable === 0;
      input.setAttribute("aria-label", row.name + " set aside for unlocked crafts");
      if (row.editable < row.total) input.title = "Up to " + row.editable + " for unlocked crafts";
      function updateAmounts() {
        row.have = 0;
        uses.replaceChildren(...row.crafts.map(craft => {
          craft.reserved = craft.unlocked ? gearJournal.reserved(craft.plan, craft.field) : 0;
          row.have += craft.reserved;
          const gate = craft.unlocked ? "" : " · after " + bosses[craft.plan.required - 1].name;
          return element("li", "", craft.plan.name + " · " + craft.reserved + "/" + craft.quantity + " set aside" + gate);
        }));
        input.value = String(row.have);
        balance.textContent = row.have === row.total ? "Gathered" : (row.total - row.have) + " to gather";
      }
      updateAmounts();
      input.addEventListener("change", () => {
        const value = input.value === "" ? 0 : input.valueAsNumber;
        if (!Number.isInteger(value) || value < 0 || value > row.editable) {
          byId("notice").textContent = "Enter a whole number from 0 to " + row.editable + " for " + row.name + ".";
          input.value = String(row.have);
          return;
        }
        if (!reserveSharedMaterial(gearJournal, row, value, progress.count)) {
          byId("notice").textContent = "Material quantities are saved for this visit only.";
        }
        refreshGearChecks();
        updateAmounts();
      });
      label.append(input, element("span", "stock-total", "/ " + row.total));
      line.append(details, label);
      section.append(line);
    }
    fragment.append(section);
  }
  if (setups.length) {
    const note = element("p", "field-note");
    note.append(element("strong", "", "Reusable setups. "), setups.join(" · "));
    fragment.append(note);
  }
  list.replaceChildren(fragment);
  if (focused) [...list.querySelectorAll("[data-stock]")].find(input => input.dataset.stock === focused)?.focus({ preventScroll: true });
}

function modProjects(mod) {
  const section = element("section", "mod-projects");
  if (mod.crossbow) {
    const build = element("details", "workshop-project");
    build.append(element("summary", "", "Mining crossbow · build and inscription"),
      element("p", "field-note", "Available after Arion on both world rulesets. You can preview the whole build here."));
    const list = element("ol");
    for (const [title, tip] of mod.crossbow) {
      const li = element("li");
      li.append(element("strong", "", title + ". "), tip);
      list.append(li);
    }
    build.append(list);
    section.append(build);
  }
  if (mod.tools) {
    const tools = element("details", "workshop-project");
    tools.append(element("summary", "", "Mining multitools · when to upgrade"));
    const list = element("dl");
    fillDescriptions(list, mod.tools);
    tools.append(list);
    section.append(tools);
  }
  const tips = element("details", "workshop-project");
  const list = element("dl");
  fillDescriptions(list, mod.tips);
  tips.append(element("summary", "", "Tips and tricks"), list);
  section.append(tips);
  return section;
}
