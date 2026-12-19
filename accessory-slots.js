"use strict";

// Base functional slots in Linggango 6.6.9. The Curio slot is shared by all groups.
// Both tracked capes accept either Back or Body, so they share those two positions.
const accessorySlots = {
  accessory: { label: "Accessory", count: 6 },
  charm: { label: "Charm", count: 6 },
  head: { label: "Head", count: 1 },
  necklace: { label: "Necklace", count: 2 },
  ring: { label: "Ring", count: 2 },
  cape: { label: "Back or Body", count: 2 },
  belt: { label: "Belt", count: 1 },
  hands: { label: "Hands", count: 2 },
};

const alternatePlacements = {
  "goety:totem_of_roots": "hotbar",
  "goety:totem_of_souls": "hotbar",
  "goety:soul_healer": "bound illager",
};

function slotCapacityLabel(slotKey) {
  if (slotKey === "cape") return "Back or Body · one slot each";
  const slot = accessorySlots[slotKey];
  return slot.label + " · " + slot.count + (slot.count === 1 ? " slot" : " slots");
}

function accessorySlotLabel(plan) {
  const alternative = alternatePlacements[plan.id];
  if (alternative) return accessorySlots[plan.slot].label + " or " + alternative;
  const label = slotCapacityLabel(plan.slot);
  return plan.exclusive ? label + " · one " + plan.exclusive + " at a time" : label;
}

function compareAccessorySlots(plans) {
  const groups = new Map();
  const alternatives = [];
  const exclusiveGroups = new Map();
  for (const plan of plans) {
    const placement = alternatePlacements[plan.id];
    if (placement) {
      alternatives.push({ name: plan.name, placement });
      continue;
    }
    if (!groups.has(plan.slot)) groups.set(plan.slot, { ...accessorySlots[plan.slot], names: [], spaces: 0 });
    const group = groups.get(plan.slot);
    group.names.push(plan.name);
    if (plan.exclusive) {
      if (!exclusiveGroups.has(plan.exclusive)) exclusiveGroups.set(plan.exclusive, []);
      const family = exclusiveGroups.get(plan.exclusive);
      family.push(plan.name);
      if (family.length > 1) continue;
    }
    group.spaces++;
  }
  const rows = [...groups.values()].map(group => ({ ...group, overflow: Math.max(0, group.spaces - group.count) }))
    .sort((a, b) => b.overflow - a.overflow || a.label.localeCompare(b.label));
  const conflicts = [...exclusiveGroups].filter(([, names]) => names.length > 1);
  const exclusiveSwaps = conflicts.reduce((total, [, names]) => total + names.length - 1, 0);
  const overflow = rows.reduce((total, row) => total + row.overflow, 0);
  return { rows, alternatives, conflicts, overflow, swaps: exclusiveSwaps + Math.max(0, overflow - 1) };
}

if (typeof module !== "undefined") module.exports = { accessorySlots, accessorySlotLabel, compareAccessorySlots };
