"use strict";

const gearKeyPrefix = "linggango.puppeteer.6.6.9.gear.v1.";

// One key per check lets two tabs update different supplies independently.
class GearJournal {
  constructor(plans, accessories, bossIds, getStorage) {
    const accessoryGates = new Map(accessories.map(([after, name]) => [name, after]));
    this.plans = new Map(plans.map(plan => {
      const after = "after" in plan ? plan.after : accessoryGates.get(plan.name);
      const required = after === null ? 0 : bossIds.indexOf(after) + 1;
      if (after !== null && !required) throw new Error("Unknown gear milestone for " + plan.name);
      return [plan.name, { ...plan, after, required, accessory: accessoryGates.has(plan.name) }];
    }));
    this.getStorage = getStorage;
    this.marks = new Map();
  }

  has(plan, field) {
    const key = gearKeyPrefix + plan.id + "/" + field;
    if (!this.marks.has(key)) {
      let marked = false;
      try { marked = this.getStorage().getItem(key) === "1"; }
      catch { /* Use in-memory checks for this visit. */ }
      this.marks.set(key, marked);
    }
    return this.marks.get(key);
  }

  set(plan, field, checked, defeatedCount) {
    if (field === "tracked") {
      if (!plan.accessory) return;
    } else if (defeatedCount < plan.required || (field !== "owned" && !plan.needs.includes(field))) return;
    const key = gearKeyPrefix + plan.id + "/" + field;
    this.marks.set(key, checked);
    try {
      if (checked) this.getStorage().setItem(key, "1");
      else this.getStorage().removeItem(key);
      return true;
    } catch { return false; }
  }

  status(plan, defeatedCount) {
    if (defeatedCount < plan.required) return "Locked";
    if (this.has(plan, "owned")) return "Owned";
    const gathered = plan.needs.filter(need => this.has(plan, need)).length;
    if (!gathered) return "Unlocked";
    return gathered === plan.needs.length ? "Ready to craft" : "Gathering " + gathered + "/" + plan.needs.length;
  }

  invalidate(key) {
    if (key === null) this.marks.clear();
    else this.marks.delete(key);
  }
}

if (typeof module !== "undefined") module.exports = GearJournal;
