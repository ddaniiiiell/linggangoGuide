// A valid save is a consecutive prefix of milestone IDs.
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
}

if (typeof module !== "undefined") module.exports = JourneyProgress;
