import * as THREE from 'three';

const ARTIFACTS = [
  { id: 'soul_shard', name: 'Soul Shard', rarity: 'common', value: 10, description: 'A fragment of spiritual energy' },
  { id: 'cursed_bone', name: 'Cursed Bone', rarity: 'common', value: 15, description: 'Bone infused with malice' },
  { id: 'spirit_silk', name: 'Spirit Silk', rarity: 'uncommon', value: 30, description: 'Ethereal thread from beyond' },
  { id: 'oni_horn', name: 'Oni Horn', rarity: 'uncommon', value: 40, description: 'Horn of a defeated demon' },
  { id: 'dragon_scale', name: 'Dragon Scale', rarity: 'rare', value: 80, description: 'Iridescent scale of power' },
  { id: 'void_crystal', name: 'Void Crystal', rarity: 'rare', value: 100, description: 'Condensed nothingness' },
  { id: 'divine_magatama', name: 'Divine Magatama', rarity: 'legendary', value: 250, description: 'Sacred jewel of the gods' },
];

const RARITY_COLORS = {
  common: 0x888888, uncommon: 0x33aa33, rare: 0x3366cc, legendary: 0xcc9900,
};

const CONSUMABLES = [
  { id: 'health_charm', name: 'Health Charm', cost: 50, effect: 'heal', value: 30, description: 'Restores 30 HP' },
  { id: 'mana_incense', name: 'Mana Incense', cost: 40, effect: 'mana', value: 40, description: 'Restores 40 MP' },
  { id: 'barrier_talisman', name: 'Barrier Talisman', cost: 80, effect: 'shield', value: 20, description: 'Temporary shield' },
  { id: 'speed_sake', name: 'Speed Sake', cost: 60, effect: 'speed', value: 5, description: '5s speed boost' },
];

export class LootSystem {
  constructor(scene) {
    this.scene = scene;
    this.droppedItems = []; // items on the ground
    this.inventory = { fragments: 0, artifacts: {}, consumables: {} };
    this.pickupRange = 2.5;

    // Init consumable counts
    CONSUMABLES.forEach(c => { this.inventory.consumables[c.id] = 0; });
  }

  // Generate loot drop from an enemy kill
  spawnLoot(position, lootChance, enemyXp) {
    // Spirit Fragments (always drop)
    const fragCount = Math.floor(enemyXp * (0.5 + Math.random() * 0.5));
    this.spawnDrop(position.clone(), 'fragments', fragCount);

    // Artifact roll
    if (Math.random() < lootChance) {
      const rarity = this.rollRarity(lootChance);
      const candidates = ARTIFACTS.filter(a => a.rarity === rarity);
      const artifact = candidates[Math.floor(Math.random() * candidates.length)];
      const dropPos = position.clone();
      dropPos.x += (Math.random() - 0.5) * 1;
      dropPos.z += (Math.random() - 0.5) * 1;
      this.spawnDrop(dropPos, 'artifact', artifact);
    }
  }

  rollRarity(lootChance) {
    const r = Math.random();
    if (r < 0.03 * lootChance) return 'legendary';
    if (r < 0.12 * lootChance) return 'rare';
    if (r < 0.35 * lootChance) return 'uncommon';
    return 'common';
  }

  spawnDrop(position, type, data) {
    const color = type === 'fragments' ? 0x66ccff :
                  RARITY_COLORS[data.rarity] || 0xffffff;

    const geo = type === 'fragments'
      ? new THREE.OctahedronGeometry(0.12, 0)
      : new THREE.OctahedronGeometry(0.18, 1);

    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.9,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(position);
    mesh.position.y = 0.5;
    this.scene.add(mesh);

    this.droppedItems.push({
      mesh, type, data, age: 0, lifetime: 30,
    });
  }

  update(dt, playerPos) {
    for (let i = this.droppedItems.length - 1; i >= 0; i--) {
      const item = this.droppedItems[i];
      item.age += dt;

      // Animate
      item.mesh.rotation.y += dt * 2;
      item.mesh.position.y = 0.5 + Math.sin(item.age * 3) * 0.15;

      // Magnetic pickup when close
      const dist = playerPos.distanceTo(item.mesh.position);
      if (dist < this.pickupRange) {
        // Pull toward player
        const dir = playerPos.clone().sub(item.mesh.position).normalize();
        item.mesh.position.add(dir.multiplyScalar(dt * 8));

        if (dist < 0.8) {
          this.collectItem(item);
          this.scene.remove(item.mesh);
          item.mesh.geometry.dispose();
          item.mesh.material.dispose();
          this.droppedItems.splice(i, 1);
          continue;
        }
      }

      // Fade and expire
      if (item.age > item.lifetime - 3) {
        item.mesh.material.opacity = Math.max(0, (item.lifetime - item.age) / 3);
      }
      if (item.age >= item.lifetime) {
        this.scene.remove(item.mesh);
        item.mesh.geometry.dispose();
        item.mesh.material.dispose();
        this.droppedItems.splice(i, 1);
      }
    }
  }

  collectItem(item) {
    if (item.type === 'fragments') {
      this.inventory.fragments += item.data;
    } else if (item.type === 'artifact') {
      const id = item.data.id;
      this.inventory.artifacts[id] = (this.inventory.artifacts[id] || 0) + 1;
    }
  }

  // Buy a consumable
  buyConsumable(consumableId) {
    const c = CONSUMABLES.find(x => x.id === consumableId);
    if (!c || this.inventory.fragments < c.cost) return false;
    this.inventory.fragments -= c.cost;
    this.inventory.consumables[c.id]++;
    return true;
  }

  // Use a consumable — returns the effect or null
  useConsumable(consumableId) {
    if ((this.inventory.consumables[consumableId] || 0) <= 0) return null;
    this.inventory.consumables[consumableId]--;
    return CONSUMABLES.find(x => x.id === consumableId);
  }

  getConsumables() { return CONSUMABLES; }
  getArtifacts() { return ARTIFACTS; }
  getInventory() { return this.inventory; }
}

// ===== UPGRADE/CRAFTING SYSTEM =====
const UPGRADES = [
  { id: 'earth_dmg', element: 'earth', stat: 'damage', cost: 100, artifact: 'cursed_bone', artCount: 2, increment: 0.15, label: 'Earth Damage' },
  { id: 'earth_cd', element: 'earth', stat: 'cooldownMult', cost: 120, artifact: 'soul_shard', artCount: 3, increment: -0.1, label: 'Earth Cooldown' },
  { id: 'water_dmg', element: 'water', stat: 'damage', cost: 100, artifact: 'spirit_silk', artCount: 1, increment: 0.15, label: 'Water Damage' },
  { id: 'water_range', element: 'water', stat: 'range', cost: 80, artifact: 'soul_shard', artCount: 2, increment: 0.2, label: 'Water Range' },
  { id: 'fire_dmg', element: 'fire', stat: 'damage', cost: 150, artifact: 'oni_horn', artCount: 1, increment: 0.2, label: 'Fire Damage' },
  { id: 'fire_range', element: 'fire', stat: 'range', cost: 130, artifact: 'cursed_bone', artCount: 3, increment: 0.15, label: 'Fire Range' },
  { id: 'wind_dmg', element: 'wind', stat: 'damage', cost: 100, artifact: 'spirit_silk', artCount: 1, increment: 0.15, label: 'Wind Damage' },
  { id: 'wind_cd', element: 'wind', stat: 'cooldownMult', cost: 90, artifact: 'soul_shard', artCount: 2, increment: -0.08, label: 'Wind Speed' },
  { id: 'void_dmg', element: 'void_', stat: 'damage', cost: 200, artifact: 'void_crystal', artCount: 1, increment: 0.2, label: 'Void Damage' },
  { id: 'void_range', element: 'void_', stat: 'range', cost: 180, artifact: 'dragon_scale', artCount: 1, increment: 0.2, label: 'Void Range' },
  // Unlock elements
  { id: 'unlock_fire', element: 'fire', stat: 'unlock', cost: 300, artifact: 'oni_horn', artCount: 2, increment: 0, label: 'Unlock Fire' },
  { id: 'unlock_wind', element: 'wind', stat: 'unlock', cost: 250, artifact: 'spirit_silk', artCount: 3, increment: 0, label: 'Unlock Wind' },
  { id: 'unlock_void', element: 'void_', stat: 'unlock', cost: 500, artifact: 'void_crystal', artCount: 2, increment: 0, label: 'Unlock Void' },
];

export function getUpgrades() { return UPGRADES; }

export function canAffordUpgrade(upgrade, inventory) {
  if (inventory.fragments < upgrade.cost) return false;
  if (upgrade.artifact && (inventory.artifacts[upgrade.artifact] || 0) < upgrade.artCount) return false;
  return true;
}

export function applyUpgrade(upgrade, inventory, combat) {
  inventory.fragments -= upgrade.cost;
  if (upgrade.artifact) {
    inventory.artifacts[upgrade.artifact] -= upgrade.artCount;
  }
  if (upgrade.stat === 'unlock') {
    combat.unlockElement(upgrade.element);
  } else {
    combat.upgradeStat(upgrade.element, upgrade.stat, upgrade.increment);
  }
}
