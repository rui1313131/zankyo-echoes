import * as THREE from 'three';
import {
  createEarthShieldMesh, createWaterShardMesh, createFireBlastMesh,
  createWindBladeMesh, createVoidWellMesh, updateAbilityMesh
} from '../shaders/elements.js';

const ELEMENTS = {
  earth: { name: 'Earth (Chi)', key: '1', color: '#d4a017', cooldown: 4, manaCost: 25, unlocked: true },
  water: { name: 'Water (Sui)', key: '2', color: '#4a90d9', cooldown: 0.4, manaCost: 5, unlocked: true },
  fire:  { name: 'Fire (Ka)',   key: '3', color: '#e8531e', cooldown: 3, manaCost: 30, unlocked: false },
  wind:  { name: 'Wind (Fu)',   key: '4', color: '#3dcc5c', cooldown: 0.15, manaCost: 3, unlocked: false },
  void_: { name: 'Void (Ku)',   key: '5', color: '#8b00c9', cooldown: 8, manaCost: 50, unlocked: false },
};

export class Combat {
  constructor(scene) {
    this.scene = scene;
    this.elements = JSON.parse(JSON.stringify(ELEMENTS));
    this.activeElement = 'earth';
    this.cooldowns = { earth: 0, water: 0, fire: 0, wind: 0, void_: 0 };
    this.activeAbilities = []; // live projectiles/effects
    this.stats = {
      earth: { damage: 1.0, range: 1.0, cooldownMult: 1.0 },
      water: { damage: 1.0, range: 1.0, cooldownMult: 1.0 },
      fire:  { damage: 1.0, range: 1.0, cooldownMult: 1.0 },
      wind:  { damage: 1.0, range: 1.0, cooldownMult: 1.0 },
      void_: { damage: 1.0, range: 1.0, cooldownMult: 1.0 },
    };
  }

  selectElement(key) {
    for (const [id, el] of Object.entries(this.elements)) {
      if (el.key === key && el.unlocked) {
        this.activeElement = id;
        return id;
      }
    }
    return null;
  }

  unlockElement(id) {
    if (this.elements[id]) this.elements[id].unlocked = true;
  }

  upgradeStat(elementId, stat, amount) {
    if (this.stats[elementId]) this.stats[elementId][stat] += amount;
  }

  canCast() {
    return this.cooldowns[this.activeElement] <= 0;
  }

  getManaCost() {
    return this.elements[this.activeElement].manaCost;
  }

  cast(playerPos, cameraDir) {
    const el = this.activeElement;
    if (this.cooldowns[el] > 0) return null;

    const cd = this.elements[el].cooldown * this.stats[el].cooldownMult;
    this.cooldowns[el] = cd;

    const origin = playerPos.clone();
    origin.y = 1.2;
    const dir = cameraDir.clone();
    dir.y = 0;
    dir.normalize();

    const targetPos = origin.clone().add(dir.clone().multiplyScalar(4));

    let mesh;
    switch (el) {
      case 'earth':
        mesh = createEarthShieldMesh(this.scene, playerPos);
        break;
      case 'water':
        // Spawn 3 shards in a spread
        for (let i = -1; i <= 1; i++) {
          const spread = dir.clone();
          spread.applyAxisAngle(new THREE.Vector3(0, 1, 0), i * 0.15);
          const s = createWaterShardMesh(this.scene, origin.clone(), spread);
          s.userData.damage *= this.stats.water.damage;
          this.activeAbilities.push(s);
        }
        return { type: 'water', count: 3 };
      case 'fire':
        mesh = createFireBlastMesh(this.scene, targetPos);
        mesh.userData.damage *= this.stats.fire.damage;
        mesh.userData.maxRadius *= this.stats.fire.range;
        break;
      case 'wind':
        mesh = createWindBladeMesh(this.scene, origin.clone(), dir);
        mesh.userData.damage *= this.stats.wind.damage;
        break;
      case 'void_':
        mesh = createVoidWellMesh(this.scene, targetPos);
        mesh.userData.damage *= this.stats.void_.damage;
        mesh.userData.pullRadius *= this.stats.void_.range;
        break;
    }

    if (mesh) {
      mesh.userData.damage = (mesh.userData.damage || 0) * this.stats[el].damage;
      this.activeAbilities.push(mesh);
    }
    return { type: el };
  }

  update(dt, enemies) {
    // Update cooldowns
    for (const key in this.cooldowns) {
      this.cooldowns[key] = Math.max(0, this.cooldowns[key] - dt);
    }

    // Update active abilities and check enemy hits
    for (let i = this.activeAbilities.length - 1; i >= 0; i--) {
      const ab = this.activeAbilities[i];
      const alive = updateAbilityMesh(ab, dt);

      // Collision with enemies
      if (ab.userData.damage) {
        this.checkHits(ab, enemies);
      }

      // Void well pull effect
      if (ab.userData.type === 'void_well' && ab.userData.mat.uniforms.power.value > 0.1) {
        this.applyVoidPull(ab, enemies, dt);
      }

      if (!alive) {
        this.scene.remove(ab);
        ab.traverse(c => { if (c.geometry) c.geometry.dispose(); });
        this.activeAbilities.splice(i, 1);
      }
    }
  }

  checkHits(ab, enemies) {
    const d = ab.userData;
    if (d.type === 'water_shard' || d.type === 'wind_blade') {
      if (d.hit) return;
      for (const enemy of enemies) {
        if (!enemy.alive) continue;
        const dist = ab.position.distanceTo(enemy.position);
        if (dist < 1.0) {
          enemy.takeDamage(d.damage);
          d.hit = true;
          d.age = d.lifetime; // expire
          return;
        }
      }
    } else if (d.type === 'fire_blast') {
      const radius = d.mat.uniforms.radius.value;
      for (const enemy of enemies) {
        if (!enemy.alive) continue;
        const dist = ab.position.distanceTo(enemy.position);
        if (dist < radius && !enemy._fireHit) {
          enemy.takeDamage(d.damage);
          enemy._fireHit = true;
          setTimeout(() => { enemy._fireHit = false; }, 500);
        }
      }
    } else if (d.type === 'earth_shield') {
      for (const enemy of enemies) {
        if (!enemy.alive) continue;
        const dist = ab.position.distanceTo(enemy.position);
        if (dist < 2.0) {
          enemy.takeDamage(d.damage || 5);
          const push = enemy.position.clone().sub(ab.position).normalize().multiplyScalar(3);
          enemy.position.add(push);
        }
      }
    } else if (d.type === 'void_well') {
      // Continuous tick damage handled in applyVoidPull
    }
  }

  applyVoidPull(ab, enemies, dt) {
    const d = ab.userData;
    const power = d.mat.uniforms.power.value;
    for (const enemy of enemies) {
      if (!enemy.alive) continue;
      const toCenter = ab.position.clone().sub(enemy.position);
      toCenter.y = 0;
      const dist = toCenter.length();
      if (dist < d.pullRadius && dist > 0.3) {
        const force = (1 - dist / d.pullRadius) * d.pullForce * power;
        toCenter.normalize().multiplyScalar(force * dt);
        enemy.position.add(toCenter);
        // Tick damage
        enemy.takeDamage(d.damage * dt);
      }
    }
  }

  getActiveElementInfo() {
    const el = this.elements[this.activeElement];
    return {
      id: this.activeElement,
      name: el.name,
      color: el.color,
      cooldown: this.cooldowns[this.activeElement],
      maxCooldown: el.cooldown * this.stats[this.activeElement].cooldownMult,
      ready: this.cooldowns[this.activeElement] <= 0,
    };
  }

  getUnlockedElements() {
    return Object.entries(this.elements)
      .filter(([_, el]) => el.unlocked)
      .map(([id, el]) => ({ id, ...el, cooldown: this.cooldowns[id] }));
  }
}
