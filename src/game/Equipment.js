// ===== DIABLO-STYLE EQUIPMENT SYSTEM =====

const SLOT_NAMES = {
  weapon: {
    common: ['Old Talisman', 'Worn Ofuda', 'Cracked Bell', 'Rusty Gohei'],
    uncommon: ['Spirit Ofuda', 'Moon Bell', 'Jade Talisman', 'Iron Gohei'],
    rare: ['Blessed Ofuda', 'Thunder Bell', 'Dragon Talisman', 'Sacred Gohei'],
    legendary: ['Divine Artifact', 'Celestial Bell', 'Kusanagi Fragment', 'Amaterasu Seal'],
  },
  amulet: {
    common: ['Wooden Magatama', 'Clay Bead', 'Hemp Cord'],
    uncommon: ['Jade Magatama', 'Spirit Bead', 'Silver Cord'],
    rare: ['Obsidian Magatama', 'Dragon Bead', 'Gold Cord'],
    legendary: ['Yasakani Magatama', 'Star Bead', 'Divine Cord'],
  },
  ring: {
    common: ['Stone Ring', 'Bone Band', 'Copper Circle'],
    uncommon: ['Iron Ring', 'Spirit Band', 'Silver Circle'],
    rare: ['Dragon Ring', 'Ghost Band', 'Gold Circle'],
    legendary: ['Ring of Izanagi', 'Void Band', 'Celestial Circle'],
  },
};

const STAT_POOL = [
  { id: 'fire_dmg', label: '+{v}% Fire Damage', min: 3, max: 15 },
  { id: 'water_dmg', label: '+{v}% Water Damage', min: 3, max: 15 },
  { id: 'earth_dmg', label: '+{v}% Earth Damage', min: 3, max: 15 },
  { id: 'wind_dmg', label: '+{v}% Wind Damage', min: 3, max: 15 },
  { id: 'void_dmg', label: '+{v}% Void Damage', min: 3, max: 15 },
  { id: 'all_dmg', label: '+{v}% All Damage', min: 2, max: 8 },
  { id: 'cooldown', label: '-{v}% Cooldown', min: 3, max: 12 },
  { id: 'max_hp', label: '+{v} Max HP', min: 5, max: 30 },
  { id: 'max_mp', label: '+{v} Max MP', min: 5, max: 25 },
  { id: 'hp_regen', label: '+{v} HP/s Regen', min: 1, max: 5 },
  { id: 'mp_regen', label: '+{v} MP/s Regen', min: 1, max: 4 },
  { id: 'move_speed', label: '+{v}% Move Speed', min: 3, max: 10 },
  { id: 'loot_chance', label: '+{v}% Loot Chance', min: 5, max: 20 },
  { id: 'noise_reduce', label: '-{v}% Noise', min: 5, max: 20 },
  { id: 'crit_chance', label: '+{v}% Crit Chance', min: 2, max: 8 },
];

const RARITY_STAT_COUNT = { common: 1, uncommon: 2, rare: 3, legendary: 4 };
const RARITY_COLORS = { common: '#888', uncommon: '#3a3', rare: '#36c', legendary: '#c90' };

export function generateEquipment(slot, rarity, chapter) {
  const names = SLOT_NAMES[slot][rarity];
  const name = names[Math.floor(Math.random() * names.length)];
  const numStats = RARITY_STAT_COUNT[rarity];

  const stats = [];
  const usedIds = new Set();
  for (let i = 0; i < numStats; i++) {
    let stat;
    do {
      stat = STAT_POOL[Math.floor(Math.random() * STAT_POOL.length)];
    } while (usedIds.has(stat.id));
    usedIds.add(stat.id);

    const scaling = 1 + chapter * 0.12;
    const value = Math.round((stat.min + Math.random() * (stat.max - stat.min)) * scaling);
    stats.push({ id: stat.id, label: stat.label.replace('{v}', value), value });
  }

  return {
    name, slot, rarity, stats, chapter,
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  };
}

export function rollEquipmentDrop(chapter, lootChance) {
  if (Math.random() > lootChance * 0.3) return null;

  const slot = ['weapon', 'amulet', 'ring'][Math.floor(Math.random() * 3)];
  const r = Math.random();
  let rarity;
  if (r < 0.02 * lootChance) rarity = 'legendary';
  else if (r < 0.08 * lootChance) rarity = 'rare';
  else if (r < 0.25 * lootChance) rarity = 'uncommon';
  else rarity = 'common';

  return generateEquipment(slot, rarity, chapter);
}

export function getEquipmentStatSummary(equipped) {
  const totals = {};
  for (const slot of ['weapon', 'amulet', 'ring']) {
    const item = equipped[slot];
    if (!item) continue;
    for (const stat of item.stats) {
      totals[stat.id] = (totals[stat.id] || 0) + stat.value;
    }
  }
  return totals;
}

export function getRarityColor(rarity) {
  return RARITY_COLORS[rarity] || '#888';
}

export function getSlots() {
  return ['weapon', 'amulet', 'ring'];
}
