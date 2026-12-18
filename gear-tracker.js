"use strict";

const gearKeyPrefix = "linggango.puppeteer.6.6.9.gear.v1.";
// Reuse the saved preference from the original "Remove when marked owned" toggle.
const hideOwnedKey = gearKeyPrefix + "auto-remove-owned";

// One key per check lets two tabs update different supplies independently.
class GearJournal {
  constructor(plans, accessories, bossIds, getStorage) {
    const accessoryGates = new Map(accessories.map(([after, name]) => [name, after]));
    this.accessories = accessories;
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
    return this.readCheck(gearKeyPrefix + plan.id + "/" + field);
  }

  get hideOwned() {
    return this.readCheck(hideOwnedKey);
  }

  setHideOwned(enabled) {
    return this.writeCheck(hideOwnedKey, enabled);
  }

  readCheck(key) {
    return this.readValue(key) === "1";
  }

  readValue(key) {
    if (!this.marks.has(key)) {
      let marked = null;
      try { marked = this.getStorage().getItem(key); }
      catch { /* Use in-memory checks for this visit. */ }
      this.marks.set(key, marked);
    }
    return this.marks.get(key);
  }

  set(plan, field, checked, defeatedCount) {
    if (field === "tracked") {
      if (!plan.accessory) return;
    } else if (defeatedCount < plan.required || (field !== "owned" && !plan.needs.includes(field))) return;
    return this.writeCheck(gearKeyPrefix + plan.id + "/" + field, checked);
  }

  writeCheck(key, checked) {
    return this.writeValue(key, checked ? "1" : null);
  }

  writeValue(key, value) {
    this.marks.set(key, value);
    try {
      if (value !== null) this.getStorage().setItem(key, value);
      else this.getStorage().removeItem(key);
      return true;
    } catch { return false; }
  }

  reserved(plan, field) {
    const limit = parseInt(field, 10) || 1;
    const value = this.readValue(gearKeyPrefix + plan.id + "/" + field);
    if (value === "1") return limit;
    const match = /^qty:(\d+)$/.exec(value);
    return match ? Math.min(Number(match[1]), limit - 1) : 0;
  }

  reserve(plan, field, amount, defeatedCount) {
    if (plan.required > defeatedCount || !plan.needs.includes(field)) return;
    const limit = parseInt(field, 10) || 1;
    if (!Number.isInteger(amount) || amount < 0 || amount > limit) return;
    if (amount === 0 || amount === limit) return this.set(plan, field, amount === limit, defeatedCount);
    return this.writeValue(gearKeyPrefix + plan.id + "/" + field, "qty:" + amount);
  }

  unfinishedBossAccessories(defeatedCount) {
    return this.accessories.filter(([after, name]) => {
      const plan = this.plans.get(name);
      return after !== null && plan.required <= defeatedCount && !this.has(plan, "owned");
    });
  }

  prepAccessories() {
    const tracked = this.accessories.filter(([, name]) => this.has(this.plans.get(name), "tracked"));
    const visible = this.hideOwned ? tracked.filter(([, name]) => !this.has(this.plans.get(name), "owned")) : tracked;
    return { visible, hiddenCount: tracked.length - visible.length };
  }

  status(plan, defeatedCount) {
    if (defeatedCount < plan.required) return "Locked";
    if (this.has(plan, "owned")) return "Owned";
    const gathered = plan.needs.filter(need => this.has(plan, need)).length;
    if (!gathered) return plan.needs.some(need => this.reserved(plan, need)) ? "Gathering supplies" : "Unlocked";
    return gathered === plan.needs.length ? "Ready to craft" : "Gathering " + gathered + "/" + plan.needs.length;
  }

  invalidate(key) {
    if (key === null) this.marks.clear();
    else this.marks.delete(key);
  }
}

if (typeof module !== "undefined") module.exports = GearJournal;
