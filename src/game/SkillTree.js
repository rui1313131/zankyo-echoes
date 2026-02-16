// ===== SKILL TREE — Karma-based permanent upgrades =====

const SKILLS = [
  // Movement branch
  { id: 'silent_step', name: 'Silent Step', branch: 'movement', tier: 1, cost: 50,
    description: 'Reduce noise by 30%', effect: { noiseReduction: 0.3 } },
  { id: 'quick_dash', name: 'Quick Dash', branch: 'movement', tier: 2, cost: 120,
    description: 'Shift+direction to dash', effect: { dashUnlock: true } },
  { id: 'phantom_step', name: 'Phantom Step', branch: 'movement', tier: 3, cost: 250,
    description: '+30% movement speed', effect: { speedBonus: 0.3 } },

  // Combat branch
  { id: 'rapid_fire', name: 'Rapid Fire', branch: 'combat', tier: 1, cost: 60,
    description: '-15% cooldown on all elements', effect: { cooldownReduction: 0.15 } },
  { id: 'piercing', name: 'Piercing Shots', branch: 'combat', tier: 2, cost: 140,
    description: 'Projectiles pierce 1 extra target', effect: { pierce: 1 } },
  { id: 'elemental_surge', name: 'Elemental Surge', branch: 'combat', tier: 3, cost: 300,
    description: '+25% damage to all elements', effect: { damageBonus: 0.25 } },

  // Survival branch
  { id: 'auto_heal', name: 'Auto-Heal', branch: 'survival', tier: 1, cost: 50,
    description: '+2 HP/s when out of combat', effect: { healRate: 2 } },
  { id: 'mana_surge', name: 'Mana Surge', branch: 'survival', tier: 2, cost: 120,
    description: '+50% mana regen rate', effect: { manaRegenBonus: 0.5 } },
  { id: 'iron_will', name: 'Iron Will', branch: 'survival', tier: 3, cost: 250,
    description: '-20% damage taken', effect: { damageReduction: 0.2 } },

  // Mastery branch
  { id: 'critical_strike', name: 'Critical Strike', branch: 'mastery', tier: 1, cost: 75,
    description: '10% chance for 2x damage', effect: { critChance: 0.1, critMulti: 2.0 } },
  { id: 'soul_siphon', name: 'Soul Siphon', branch: 'mastery', tier: 2, cost: 150,
    description: 'Kills restore 5 HP', effect: { lifeOnKill: 5 } },
  { id: 'transcendence', name: 'Transcendence', branch: 'mastery', tier: 3, cost: 350,
    description: 'All elements unlocked permanently', effect: { unlockAll: true } },
];

export class SkillTree {
  constructor() {
    this.karma = 0;
    this.totalKarma = 0;
    this.unlocked = new Set();
  }

  addKarma(amount) {
    this.karma += amount;
    this.totalKarma += amount;
  }

  canUnlock(skillId) {
    const skill = SKILLS.find(s => s.id === skillId);
    if (!skill || this.unlocked.has(skillId)) return false;
    if (this.karma < skill.cost) return false;
    // Check tier prereq: must have at least one skill from previous tier in same branch
    if (skill.tier > 1) {
      const prevTierSkills = SKILLS.filter(
        s => s.branch === skill.branch && s.tier === skill.tier - 1
      );
      if (!prevTierSkills.some(s => this.unlocked.has(s.id))) return false;
    }
    return true;
  }

  unlock(skillId) {
    const skill = SKILLS.find(s => s.id === skillId);
    if (!skill || !this.canUnlock(skillId)) return false;
    this.karma -= skill.cost;
    this.unlocked.add(skillId);
    return true;
  }

  has(skillId) {
    return this.unlocked.has(skillId);
  }

  // Compute combined effects from all unlocked skills
  getEffects() {
    const effects = {};
    for (const id of this.unlocked) {
      const skill = SKILLS.find(s => s.id === id);
      if (!skill) continue;
      for (const [key, value] of Object.entries(skill.effect)) {
        if (typeof value === 'boolean') {
          effects[key] = true;
        } else {
          effects[key] = (effects[key] || 0) + value;
        }
      }
    }
    return effects;
  }

  getSkills() { return SKILLS; }

  // Serialization
  toJSON() {
    return { karma: this.karma, totalKarma: this.totalKarma, unlocked: [...this.unlocked] };
  }

  fromJSON(data) {
    if (!data) return;
    this.karma = data.karma || 0;
    this.totalKarma = data.totalKarma || 0;
    this.unlocked = new Set(data.unlocked || []);
  }
}
