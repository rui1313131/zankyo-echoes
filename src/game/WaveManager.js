import * as THREE from 'three';
import { ENEMY_TYPES } from './EnemyTypes.js';
import { Enemy } from './Enemy.js';

// ===== 10-CHAPTER CAMPAIGN =====
const CHAPTERS = [
  // --- ACT I: THE OUTER GROUNDS (Tutorial & Basic Spirits) ---
  {
    id: 1, title: '覚醒', subtitle: 'The Awakening',
    description: 'Restless spirits stir in the ancient temple grounds.',
    waves: [
      { enemies: [{ type: 'shadow_crawler', count: 3 }] },
      { enemies: [{ type: 'shadow_crawler', count: 4 }, { type: 'hitodama', count: 4 }] },
      { enemies: [{ type: 'kodama_imp', count: 6 }] },
      { enemies: [{ type: 'shadow_crawler', count: 3 }, { type: 'kodama_imp', count: 4 }] },
    ],
    boss: 'boss_shinigami', scaling: 1.0,
  },
  {
    id: 2, title: '徘徊', subtitle: 'The Wandering',
    description: 'Deeper spirits emerge from the mist.',
    waves: [
      { enemies: [{ type: 'wall_spider', count: 4 }, { type: 'hitodama', count: 3 }] },
      { enemies: [{ type: 'cursed_monk', count: 2 }, { type: 'kodama_imp', count: 5 }] },
      { enemies: [{ type: 'obake_lantern', count: 3 }, { type: 'shadow_crawler', count: 4 }] },
      { enemies: [{ type: 'wall_spider', count: 3 }, { type: 'onibi_flame', count: 2 }] },
      { enemies: [{ type: 'cursed_monk', count: 3 }, { type: 'hitodama', count: 5 }] },
    ],
    boss: null, eliteWave: [{ type: 'kappa', count: 2 }], scaling: 1.15,
  },
  {
    id: 3, title: '穢れ', subtitle: 'The Corruption',
    description: 'Dark energy seeps from the walls. The moss grows thick with malice.',
    waves: [
      { enemies: [{ type: 'armored_samurai', count: 2 }, { type: 'onibi_flame', count: 3 }] },
      { enemies: [{ type: 'phase_wraith', count: 3 }, { type: 'kodama_imp', count: 4 }] },
      { enemies: [{ type: 'stone_guardian', count: 1 }, { type: 'shadow_crawler', count: 5 }] },
      { enemies: [{ type: 'ghost_mage', count: 2 }, { type: 'wall_spider', count: 4 }] },
      { enemies: [{ type: 'armored_samurai', count: 2 }, { type: 'onibi_flame', count: 3 }, { type: 'hitodama', count: 3 }] },
    ],
    boss: null, eliteWave: [{ type: 'gashadokuro', count: 1 }, { type: 'cursed_monk', count: 2 }], scaling: 1.3,
  },

  // --- ACT II: THE CURSED INTERIORS (Complex Mazes, Traps, Mini-Bosses) ---
  {
    id: 4, title: '炎獄', subtitle: 'The Inferno',
    description: 'Flames consume the inner temple. Fire spirits awaken.',
    waves: [
      { enemies: [{ type: 'onibi_flame', count: 4 }, { type: 'cursed_monk', count: 2 }] },
      { enemies: [{ type: 'iron_oni', count: 2 }, { type: 'obake_lantern', count: 3 }] },
      { enemies: [{ type: 'armored_samurai', count: 3 }, { type: 'ghost_mage', count: 2 }] },
      { enemies: [{ type: 'jorougumo', count: 2 }, { type: 'phase_wraith', count: 3 }] },
      { enemies: [{ type: 'iron_oni', count: 2 }, { type: 'onibi_flame', count: 4 }, { type: 'kodama_imp', count: 4 }] },
    ],
    boss: null, eliteWave: [{ type: 'tengu', count: 2 }, { type: 'iron_oni', count: 1 }], scaling: 1.5,
  },
  {
    id: 5, title: '蜘蛛巣', subtitle: 'The Web',
    description: 'Spider demons have claimed these halls. Every step could be a trap.',
    waves: [
      { enemies: [{ type: 'jorougumo', count: 3 }, { type: 'wall_spider', count: 5 }] },
      { enemies: [{ type: 'yuki_onna', count: 2 }, { type: 'stone_guardian', count: 2 }] },
      { enemies: [{ type: 'doppelganger', count: 2 }, { type: 'ghost_mage', count: 3 }] },
      { enemies: [{ type: 'nurikabe', count: 1 }, { type: 'jorougumo', count: 3 }, { type: 'onibi_flame', count: 3 }] },
      { enemies: [{ type: 'nure_onna', count: 1 }, { type: 'phase_wraith', count: 4 }, { type: 'wall_spider', count: 4 }] },
    ],
    boss: 'boss_orochi', scaling: 1.7,
  },
  {
    id: 6, title: '業火', subtitle: 'Hellfire',
    description: 'The boundary between the living and the dead begins to blur.',
    waves: [
      { enemies: [{ type: 'tengu', count: 2 }, { type: 'iron_oni', count: 2 }, { type: 'onibi_flame', count: 3 }] },
      { enemies: [{ type: 'gashadokuro', count: 1 }, { type: 'armored_samurai', count: 3 }, { type: 'ghost_mage', count: 2 }] },
      { enemies: [{ type: 'yuki_onna', count: 3 }, { type: 'doppelganger', count: 2 }] },
      { enemies: [{ type: 'nure_onna', count: 2 }, { type: 'jorougumo', count: 2 }, { type: 'phase_wraith', count: 3 }] },
      { enemies: [{ type: 'tengu', count: 2 }, { type: 'gashadokuro', count: 1 }, { type: 'stone_guardian', count: 2 }] },
    ],
    boss: null, eliteWave: [{ type: 'gashadokuro', count: 2 }, { type: 'tengu', count: 2 }], scaling: 2.0,
  },

  // --- ACT III: THE UNDERWORLD (Hellscapes, Elite Enemies) ---
  {
    id: 7, title: '黄泉', subtitle: 'The Underworld',
    description: 'You descend into Yomi. Reality fractures around you.',
    waves: [
      { enemies: [{ type: 'phase_wraith', count: 5 }, { type: 'doppelganger', count: 3 }] },
      { enemies: [{ type: 'gashadokuro', count: 2 }, { type: 'yuki_onna', count: 3 }] },
      { enemies: [{ type: 'iron_oni', count: 3 }, { type: 'nure_onna', count: 2 }, { type: 'ghost_mage', count: 3 }] },
      { enemies: [{ type: 'tengu', count: 3 }, { type: 'jorougumo', count: 3 }] },
      { enemies: [{ type: 'stone_guardian', count: 3 }, { type: 'gashadokuro', count: 1 }, { type: 'onibi_flame', count: 5 }] },
      { enemies: [{ type: 'doppelganger', count: 3 }, { type: 'phase_wraith', count: 4 }, { type: 'nurikabe', count: 1 }] },
    ],
    boss: null, eliteWave: [{ type: 'nure_onna', count: 2 }, { type: 'gashadokuro', count: 2 }], scaling: 2.5,
  },
  {
    id: 8, title: '深淵', subtitle: 'The Abyss',
    description: 'The void calls. Only the strongest survive its pull.',
    waves: [
      { enemies: [{ type: 'gashadokuro', count: 2 }, { type: 'tengu', count: 3 }, { type: 'ghost_mage', count: 3 }] },
      { enemies: [{ type: 'nure_onna', count: 2 }, { type: 'iron_oni', count: 3 }, { type: 'yuki_onna', count: 2 }] },
      { enemies: [{ type: 'doppelganger', count: 4 }, { type: 'phase_wraith', count: 4 }] },
      { enemies: [{ type: 'stone_guardian', count: 2 }, { type: 'gashadokuro', count: 2 }, { type: 'jorougumo', count: 3 }] },
      { enemies: [{ type: 'tengu', count: 3 }, { type: 'nure_onna', count: 2 }, { type: 'iron_oni', count: 2 }, { type: 'onibi_flame', count: 4 }] },
    ],
    boss: null, eliteWave: [{ type: 'gashadokuro', count: 3 }, { type: 'tengu', count: 3 }], scaling: 3.0,
  },
  {
    id: 9, title: '終焉', subtitle: 'The End of Days',
    description: 'The final guardians of Yomi stand between you and the Demon King.',
    waves: [
      { enemies: [{ type: 'gashadokuro', count: 3 }, { type: 'nure_onna', count: 3 }, { type: 'tengu', count: 3 }] },
      { enemies: [{ type: 'iron_oni', count: 4 }, { type: 'stone_guardian', count: 3 }, { type: 'yuki_onna', count: 3 }] },
      { enemies: [{ type: 'doppelganger', count: 4 }, { type: 'ghost_mage', count: 4 }, { type: 'jorougumo', count: 3 }] },
      { enemies: [{ type: 'gashadokuro', count: 2 }, { type: 'nurikabe', count: 2 }, { type: 'tengu', count: 3 }, { type: 'phase_wraith', count: 5 }] },
      { enemies: [{ type: 'nure_onna', count: 3 }, { type: 'gashadokuro', count: 3 }, { type: 'iron_oni', count: 3 }, { type: 'doppelganger', count: 3 }] },
    ],
    boss: 'boss_orochi', scaling: 3.5,
  },

  // --- ACT IV: THE DEMON KING ---
  {
    id: 10, title: '終響', subtitle: 'The Final Echo',
    description: 'Izanami, Goddess of Death, awaits in the heart of the Void.',
    waves: [
      { enemies: [{ type: 'gashadokuro', count: 3 }, { type: 'tengu', count: 3 }, { type: 'nure_onna', count: 3 }, { type: 'doppelganger', count: 3 }] },
      { enemies: [{ type: 'iron_oni', count: 4 }, { type: 'stone_guardian', count: 3 }, { type: 'yuki_onna', count: 4 }, { type: 'ghost_mage', count: 4 }] },
      { enemies: [{ type: 'gashadokuro', count: 4 }, { type: 'nure_onna', count: 3 }, { type: 'tengu', count: 4 }, { type: 'jorougumo', count: 3 }] },
    ],
    boss: 'boss_izanami', scaling: 4.0,
  },
];

export class WaveManager {
  constructor(scene) {
    this.scene = scene;
    this.currentChapter = 0;
    this.currentWave = 0;
    this.enemies = [];
    this.state = 'chapter_intro';
    this.stateTimer = 0;
    this.spawnQueue = [];
    this.spawnTimer = 0;
    this.spawnInterval = 0.4;
    this.totalKills = 0;
    this.chapterKills = 0;

    // Dynamic arena bounds (set by dungeon)
    this.spawnPoints = [];
    this.arenaMin = new THREE.Vector3(-40, 0, -10);
    this.arenaMax = new THREE.Vector3(40, 0, 80);
  }

  setSpawnPoints(points) {
    this.spawnPoints = points;
  }

  setArenaBounds(rooms) {
    if (!rooms || rooms.length === 0) return;
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
    for (const r of rooms) {
      minX = Math.min(minX, r.x);
      minZ = Math.min(minZ, r.z);
      maxX = Math.max(maxX, r.x + r.w);
      maxZ = Math.max(maxZ, r.z + r.h);
    }
    this.arenaMin.set(minX, 0, minZ);
    this.arenaMax.set(maxX, 0, maxZ);
  }

  getChapterData() {
    return CHAPTERS[this.currentChapter] || null;
  }

  getChapterCount() { return CHAPTERS.length; }

  getState() {
    return {
      state: this.state,
      chapter: this.currentChapter + 1,
      chapterTitle: CHAPTERS[this.currentChapter]?.title || '',
      chapterSubtitle: CHAPTERS[this.currentChapter]?.subtitle || '',
      wave: this.currentWave + 1,
      totalWaves: this.getTotalWaves(),
      enemiesRemaining: this.enemies.filter(e => e.alive).length,
      totalKills: this.totalKills,
    };
  }

  getTotalWaves() {
    const ch = CHAPTERS[this.currentChapter];
    if (!ch) return 0;
    let count = ch.waves.length;
    if (ch.boss) count++;
    if (ch.eliteWave) count++;
    return count;
  }

  startChapter(chapterIndex) {
    this.currentChapter = chapterIndex;
    this.currentWave = 0;
    this.chapterKills = 0;
    this.state = 'chapter_intro';
    this.stateTimer = 0;
    this.clearEnemies();
  }

  getScaling() {
    return CHAPTERS[this.currentChapter]?.scaling || 1.0;
  }

  update(dt, playerPos) {
    this.stateTimer += dt;

    switch (this.state) {
      case 'chapter_intro':
        if (this.stateTimer > 4) {
          this.state = 'wave_active';
          this.stateTimer = 0;
          this.beginWave();
        }
        break;

      case 'wave_active':
        this.processSpawnQueue(dt, playerPos);
        this.updateEnemies(dt, playerPos);
        if (this.spawnQueue.length === 0 && this.enemies.every(e => !e.alive)) {
          this.state = 'wave_clear';
          this.stateTimer = 0;
        }
        break;

      case 'wave_clear':
        if (this.stateTimer > 2) {
          this.advanceWave();
        }
        break;

      case 'shop':
        break;

      case 'boss_intro':
        if (this.stateTimer > 3) {
          this.state = 'boss_active';
          this.stateTimer = 0;
          this.spawnBoss();
        }
        break;

      case 'boss_active':
        this.processSpawnQueue(dt, playerPos);
        this.updateEnemies(dt, playerPos);
        if (this.enemies.every(e => !e.alive) && this.spawnQueue.length === 0) {
          this.state = 'chapter_complete';
          this.stateTimer = 0;
        }
        break;

      case 'chapter_complete':
        break;
      case 'game_complete':
        break;
    }
  }

  advanceWave() {
    const ch = CHAPTERS[this.currentChapter];
    this.currentWave++;
    this.clearDeadEnemies();

    const normalWaveCount = ch.waves.length;
    const hasElite = !!ch.eliteWave;
    const hasBoss = !!ch.boss;

    if (this.currentWave < normalWaveCount) {
      if (this.currentWave % 2 === 0) {
        this.state = 'shop';
        this.stateTimer = 0;
      } else {
        this.state = 'wave_active';
        this.stateTimer = 0;
        this.beginWave();
      }
    } else if (this.currentWave === normalWaveCount && hasElite) {
      this.state = 'shop';
      this.stateTimer = 0;
    } else if (this.currentWave === normalWaveCount + (hasElite ? 1 : 0) && hasElite) {
      this.state = 'wave_active';
      this.stateTimer = 0;
      this.beginEliteWave();
    } else if (hasBoss) {
      this.state = 'boss_intro';
      this.stateTimer = 0;
    } else {
      this.state = 'chapter_complete';
      this.stateTimer = 0;
    }
  }

  closeShop() {
    if (this.state !== 'shop') return;
    const ch = CHAPTERS[this.currentChapter];
    const normalWaveCount = ch.waves.length;

    if (this.currentWave < normalWaveCount) {
      this.state = 'wave_active';
      this.stateTimer = 0;
      this.beginWave();
    } else if (ch.eliteWave && this.currentWave === normalWaveCount) {
      this.state = 'wave_active';
      this.stateTimer = 0;
      this.beginEliteWave();
    } else if (ch.boss) {
      this.state = 'boss_intro';
      this.stateTimer = 0;
    } else {
      this.state = 'chapter_complete';
      this.stateTimer = 0;
    }
  }

  advanceChapter() {
    if (this.state !== 'chapter_complete') return;
    const nextChapter = this.currentChapter + 1;
    if (nextChapter >= CHAPTERS.length) {
      this.state = 'game_complete';
    } else {
      this.startChapter(nextChapter);
    }
  }

  beginWave() {
    const ch = CHAPTERS[this.currentChapter];
    const waveDef = ch.waves[this.currentWave];
    if (!waveDef) return;

    this.spawnQueue = [];
    const scaling = this.getScaling();
    for (const group of waveDef.enemies) {
      const typeDef = ENEMY_TYPES[group.type];
      if (!typeDef) continue;
      for (let i = 0; i < group.count; i++) {
        this.spawnQueue.push({ typeDef, scaling });
      }
    }
    // Shuffle
    for (let i = this.spawnQueue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.spawnQueue[i], this.spawnQueue[j]] = [this.spawnQueue[j], this.spawnQueue[i]];
    }
    this.spawnTimer = 0;
  }

  beginEliteWave() {
    const ch = CHAPTERS[this.currentChapter];
    if (!ch.eliteWave) return;
    this.spawnQueue = [];
    const scaling = this.getScaling();
    for (const group of ch.eliteWave) {
      const typeDef = ENEMY_TYPES[group.type];
      if (!typeDef) continue;
      for (let i = 0; i < group.count; i++) {
        this.spawnQueue.push({ typeDef, scaling });
      }
    }
    this.spawnTimer = 0;
  }

  spawnBoss() {
    const ch = CHAPTERS[this.currentChapter];
    if (!ch.boss) return;
    const typeDef = ENEMY_TYPES[ch.boss];
    if (!typeDef) return;

    const pos = this.spawnPoints.length > 0
      ? this.spawnPoints[Math.floor(Math.random() * this.spawnPoints.length)].clone()
      : new THREE.Vector3(0, 0, 30);

    const scaling = this.getScaling();
    const enemy = this.createScaledEnemy(typeDef, pos, scaling);
    enemy.isBoss = true;
    this.enemies.push(enemy);
  }

  createScaledEnemy(typeDef, pos, scaling) {
    // Scale enemy stats by chapter difficulty
    const scaled = { ...typeDef };
    scaled.hp = Math.round(typeDef.hp * scaling);
    scaled.damage = Math.round(typeDef.damage * scaling);
    scaled.xp = Math.round(typeDef.xp * scaling);
    const enemy = new Enemy(this.scene, scaled, pos);
    enemy.maxHp = scaled.hp;
    enemy.hp = scaled.hp;
    return enemy;
  }

  processSpawnQueue(dt, playerPos) {
    if (this.spawnQueue.length === 0) return;
    this.spawnTimer += dt;

    while (this.spawnTimer >= this.spawnInterval && this.spawnQueue.length > 0) {
      this.spawnTimer -= this.spawnInterval;
      const item = this.spawnQueue.shift();
      const pos = this.getSpawnPosition(playerPos);
      const enemy = this.createScaledEnemy(item.typeDef, pos, item.scaling);
      this.enemies.push(enemy);
    }
  }

  getSpawnPosition(playerPos) {
    // Try to use dungeon spawn points
    if (this.spawnPoints.length > 0) {
      // Pick a random spawn point far from player
      const candidates = this.spawnPoints.filter(
        p => p.distanceTo(playerPos) > 10
      );
      if (candidates.length > 0) {
        const p = candidates[Math.floor(Math.random() * candidates.length)].clone();
        p.x += (Math.random() - 0.5) * 6;
        p.z += (Math.random() - 0.5) * 6;
        return p;
      }
    }

    // Fallback: spawn at arena edges
    for (let attempt = 0; attempt < 10; attempt++) {
      const edge = Math.floor(Math.random() * 4);
      let x, z;
      const rangeX = this.arenaMax.x - this.arenaMin.x;
      const rangeZ = this.arenaMax.z - this.arenaMin.z;
      switch (edge) {
        case 0: x = this.arenaMin.x + Math.random() * 4; z = this.arenaMin.z + Math.random() * rangeZ; break;
        case 1: x = this.arenaMax.x - Math.random() * 4; z = this.arenaMin.z + Math.random() * rangeZ; break;
        case 2: z = this.arenaMin.z + Math.random() * 4; x = this.arenaMin.x + Math.random() * rangeX; break;
        case 3: z = this.arenaMax.z - Math.random() * 4; x = this.arenaMin.x + Math.random() * rangeX; break;
      }
      const pos = new THREE.Vector3(x, 0, z);
      if (pos.distanceTo(playerPos) > 8) return pos;
    }
    return new THREE.Vector3(this.arenaMax.x - 2, 0, this.arenaMin.z + 10);
  }

  updateEnemies(dt, playerPos) {
    for (const enemy of this.enemies) {
      enemy.update(dt, playerPos);
    }
  }

  getAliveEnemies() {
    return this.enemies.filter(e => e.alive);
  }

  getBoss() {
    return this.enemies.find(e => e.isBoss && e.alive) || null;
  }

  onEnemyKilled() {
    this.totalKills++;
    this.chapterKills++;
  }

  clearDeadEnemies() {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      if (!this.enemies[i].alive) {
        this.enemies[i].dispose();
        this.enemies.splice(i, 1);
      }
    }
  }

  clearEnemies() {
    for (const e of this.enemies) e.dispose();
    this.enemies = [];
    this.spawnQueue = [];
  }
}
