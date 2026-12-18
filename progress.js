// A valid save is a consecutive prefix of boss IDs.
class JourneyProgress {
  constructor(ids, saved) {
    this.ids = [...ids];
    this.count = 0;
    if (Array.isArray(saved)) {
      while (this.count < this.ids.length && saved[this.count] === this.ids[this.count]) {
        this.count++;
      }
    }
  }

  setChecked(id, checked) {
    const index = this.ids.indexOf(id);
    if (index < 0) return false;
    if (checked && index === this.count) {
      this.count++;
      return true;
    }
    if (!checked && index === this.count - 1) {
      this.count--;
      return true;
    }
    return false;
  }

  snapshot() {
    return this.ids.slice(0, this.count);
  }

  static fromOpeningChecklist(ids, saved) {
    const oldIds = ["puppeteer", "flint-axe", "stone-tools", "iron-remote",
      "iron-colossus", "colossal-ingot", "strange-coin", "goblin-lord"];
    const completed = new JourneyProgress(oldIds, saved).snapshot();
    return new JourneyProgress(ids, completed.filter(id => ids.includes(id)));
  }
}

if (typeof module !== "undefined") module.exports = JourneyProgress;
