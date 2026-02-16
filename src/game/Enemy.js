import * as THREE from 'three';
import { buildEnemyMesh } from './EnemyTypes.js';

export class Enemy {
  constructor(scene, typeDef, spawnPos) {
    this.scene = scene;
    this.typeDef = typeDef;
    this.position = spawnPos.clone();
    this.hp = typeDef.hp;
    this.maxHp = typeDef.hp;
    this.damage = typeDef.damage;
    this.speed = typeDef.speed;
    this.alive = true;
    this.state = 'idle'; // idle, chase, attack, stagger, dead, stare
    this.attackCooldown = 0;
    this.attackRange = typeDef.category === 'caster' ? 8 : 1.8;
    this.aggroRange = typeDef.category === 'caster' ? 15 : 12;
    this.staggerTimer = 0;
    this.animTimer = 0;
    this.floatPhase = Math.random() * Math.PI * 2;

    // Boss phases
    this.bossPhase = 0;
    this.bossPhaseThresholds = [];
    if (typeDef.phases) {
      for (let i = 1; i <= typeDef.phases; i++) {
        this.bossPhaseThresholds.push(1 - i / typeDef.phases);
      }
    }

    // Build mesh
    const { group, materials } = buildEnemyMesh(typeDef);
    this.mesh = group;
    this.materials = materials;
    this.mesh.position.copy(this.position);
    this.scene.add(this.mesh);

    // Projectile timer for casters
    this.projectileTimer = 2 + Math.random() * 2;

    // Loot
    this.lootChance = typeDef.lootChance;
    this.xpValue = typeDef.xp;

    // Weeping Angel state
    this.isBeingWatched = false;
    this.rushMultiplier = 1.0;

    // Jumpscare
    this.jumpscareTriggered = false;
    this.jumpscareChance = typeDef.category === 'stalker' ? 0.08 : 0.03;
  }

  takeDamage(amount) {
    if (!this.alive) return;
    this.hp -= amount;
    this.staggerTimer = 0.15;
    this.state = 'stagger';

    // Flash effect — emissive pulse for MeshStandardMaterial
    this.materials.forEach(m => {
      if (m.emissive) {
        m._origEmissiveIntensity = m.emissiveIntensity;
        m.emissiveIntensity = 5.0;
        m.emissive.setHex(0xffffff);
      }
    });

    // Boss phase check
    if (this.typeDef.category === 'boss') {
      const hpPercent = this.hp / this.maxHp;
      while (this.bossPhase < this.bossPhaseThresholds.length &&
        hpPercent <= this.bossPhaseThresholds[this.bossPhase]) {
        this.bossPhase++;
        this.speed *= 1.2;
        this.damage *= 1.15;
      }
    }

    if (this.hp <= 0) {
      this.hp = 0;
      this.alive = false;
      this.state = 'dead';
    }
  }

  // Check if this enemy is in the player's view frustum / looking direction
  checkIfWatched(cameraPos, cameraDir) {
    const toEnemy = new THREE.Vector3().subVectors(this.position, cameraPos);
    toEnemy.y = 0;
    const dist = toEnemy.length();
    if (dist < 0.5 || dist > this.aggroRange) {
      this.isBeingWatched = false;
      return;
    }
    toEnemy.normalize();
    const camDir = cameraDir.clone();
    camDir.y = 0;
    camDir.normalize();
    const dot = toEnemy.dot(camDir);
    // Player is looking at enemy if dot > 0.7 (within ~45° cone)
    this.isBeingWatched = dot > 0.7;
  }

  update(dt, playerPos, cameraPos, cameraDir) {
    if (!this.alive) return;

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.animTimer += dt;
    this.floatPhase += dt * 2;

    // Check Weeping Angel status
    if (cameraPos && cameraDir) {
      this.checkIfWatched(cameraPos, cameraDir);
    }

    // Stagger recovery
    if (this.state === 'stagger') {
      this.staggerTimer -= dt;
      if (this.staggerTimer <= 0) this.state = 'chase';
      // Fade damage flash
      this.materials.forEach(m => {
        if (m.emissive && m._origEmissiveIntensity !== undefined) {
          m.emissiveIntensity = Math.max(m._origEmissiveIntensity,
            m.emissiveIntensity - dt * 8);
          if (m.emissiveIntensity <= m._origEmissiveIntensity + 0.1) {
            m.emissive.setHex(this.typeDef.color);
          }
        }
      });
      this.updateMeshPosition();
      return;
    }

    const distToPlayer = this.position.distanceTo(playerPos);

    // Behavior based on type
    if (distToPlayer < this.aggroRange) {
      this.state = 'chase';
    }

    if (this.state === 'chase' || this.state === 'stare') {
      // Weeping Angel mechanic for stalkers
      if (this.typeDef.behavior === 'rush' || this.typeDef.behavior === 'flank' ||
        this.typeDef.behavior === 'teleport' || this.typeDef.behavior === 'swarm') {
        if (this.isBeingWatched) {
          this.state = 'stare';
          this.rushMultiplier = 1.0;
          // Enemy freezes — don't move
        } else {
          this.state = 'chase';
          // Rush when player looks away — gradually increase
          this.rushMultiplier = Math.min(2.5, this.rushMultiplier + dt * 2.0);
          this.executeBehavior(dt, playerPos, distToPlayer);
        }
      } else {
        this.executeBehavior(dt, playerPos, distToPlayer);
      }
    }

    // Attack check
    if (distToPlayer < this.attackRange && this.attackCooldown <= 0) {
      this.state = 'attack';
    }

    this.updateMeshPosition();
  }

  // Check if jumpscare should trigger
  shouldJumpscare(distToPlayer) {
    if (this.jumpscareTriggered) return false;
    if (distToPlayer > 3.0 || distToPlayer < 0.5) return false;
    if (!this.isBeingWatched) return false;
    // Random chance per frame
    return Math.random() < this.jumpscareChance * 0.016; // ~per frame at 60fps
  }

  triggerJumpscare() {
    this.jumpscareTriggered = true;
    // Enemy vanishes after jumpscare
    setTimeout(() => {
      this.alive = false;
      this.state = 'dead';
    }, 500);
  }

  executeBehavior(dt, playerPos, dist) {
    const dir = new THREE.Vector3().subVectors(playerPos, this.position);
    dir.y = 0;
    dir.normalize();

    const behavior = this.typeDef.behavior;
    const speedMult = this.rushMultiplier;

    switch (behavior) {
      case 'rush':
      case 'advance':
      case 'swarm':
        this.moveToward(playerPos, this.speed * speedMult, dt);
        break;

      case 'flank': {
        const perp = new THREE.Vector3(-dir.z, 0, dir.x);
        const flankTarget = playerPos.clone().add(perp.multiplyScalar(3));
        if (dist > 3) {
          this.moveToward(flankTarget, this.speed * speedMult, dt);
        } else {
          this.moveToward(playerPos, this.speed * speedMult, dt);
        }
        break;
      }

      case 'teleport':
        if (Math.random() < dt * 0.5 && dist > 3) {
          const teleportDist = Math.min(dist - 2, 5);
          this.position.add(dir.clone().multiplyScalar(teleportDist));
        } else {
          this.moveToward(playerPos, this.speed * 0.5 * speedMult, dt);
        }
        break;

      case 'kite':
        if (dist < 4) {
          this.moveToward(playerPos, -this.speed, dt);
        } else if (dist > this.attackRange * 0.8) {
          this.moveToward(playerPos, this.speed * 0.5, dt);
        }
        const strafe = new THREE.Vector3(-dir.z, 0, dir.x);
        strafe.multiplyScalar(Math.sin(this.animTimer * 2) * this.speed * 0.3 * dt);
        this.position.add(strafe);
        break;

      case 'charge':
        if (dist > 5) {
          this.moveToward(playerPos, this.speed * 0.5, dt);
        } else {
          this.moveToward(playerPos, this.speed * 2.5, dt);
        }
        break;

      case 'guard':
        if (dist < 6) {
          this.moveToward(playerPos, this.speed, dt);
        }
        break;

      case 'trap': {
        const orbit = new THREE.Vector3(-dir.z, 0, dir.x);
        orbit.multiplyScalar(this.speed * dt);
        this.position.add(orbit);
        if (dist > 6) this.moveToward(playerPos, this.speed * 0.5, dt);
        break;
      }

      case 'divebomb':
        if (this.position.y < 3 && dist > 4) {
          this.position.y += dt * 2;
          this.moveToward(playerPos, this.speed * 0.3, dt);
        } else if (dist < 5) {
          this.position.y = Math.max(0.5, this.position.y - dt * 8);
          this.moveToward(playerPos, this.speed * 2, dt);
        }
        break;

      case 'constrict':
        this.moveToward(playerPos, this.speed, dt);
        break;

      case 'drift':
        this.position.x += Math.sin(this.animTimer) * dt * 0.5;
        this.position.z += Math.cos(this.animTimer * 0.7) * dt * 0.5;
        this.position.y = 1.5 + Math.sin(this.floatPhase) * 0.3;
        break;

      case 'block':
        if (dist < 3) this.moveToward(playerPos, this.speed, dt);
        break;

      case 'mimic':
        this.moveToward(playerPos, this.speed, dt);
        break;

      case 'patrol':
        if (dist < 5) {
          this.moveToward(playerPos, this.speed * 1.5, dt);
        } else {
          this.position.x += Math.sin(this.animTimer * 0.5) * dt * 2;
          this.position.z += Math.cos(this.animTimer * 0.3) * dt * 2;
        }
        break;

      case 'boss_phase': {
        const phaseSpeed = this.speed * (1 + this.bossPhase * 0.3);
        this.moveToward(playerPos, phaseSpeed, dt);
        break;
      }

      default:
        this.moveToward(playerPos, this.speed, dt);
    }
  }

  moveToward(target, speed, dt) {
    const dir = new THREE.Vector3().subVectors(target, this.position);
    dir.y = 0;
    const dist = dir.length();
    if (dist > 0.2) {
      dir.normalize();
      this.position.x += dir.x * speed * dt;
      this.position.z += dir.z * speed * dt;
    }
  }

  updateMeshPosition() {
    this.mesh.position.copy(this.position);

    // Floating for casters/specials
    if (this.typeDef.category === 'caster' || this.typeDef.category === 'special') {
      this.mesh.position.y = Math.sin(this.floatPhase) * 0.2;
    }

    // Animate orbiting parts for casters
    if (this.typeDef.category === 'caster') {
      this.mesh.children.forEach(child => {
        if (child.userData.orbAngle !== undefined) {
          child.userData.orbAngle += 0.03;
          child.position.x = Math.cos(child.userData.orbAngle) * child.userData.orbRadius;
          child.position.z = Math.sin(child.userData.orbAngle) * child.userData.orbRadius;
        }
      });
    }

    // Scale pulse when staggered
    if (this.state === 'stagger') {
      const pulse = 1 + Math.sin(this.animTimer * 20) * 0.1;
      this.mesh.scale.setScalar(this.typeDef.scale * pulse);
    } else if (this.state === 'stare') {
      // Enemy frozen — slight vibration
      const tremble = 1 + Math.sin(this.animTimer * 40) * 0.02;
      this.mesh.scale.setScalar(this.typeDef.scale * tremble);
    } else {
      this.mesh.scale.setScalar(this.typeDef.scale);
    }
  }

  canAttack() {
    return this.state === 'attack' && this.attackCooldown <= 0 && this.alive;
  }

  performAttack() {
    this.attackCooldown = this.typeDef.category === 'caster' ? 2.5 : 1.5;
    this.state = 'chase';
    return this.damage;
  }

  dispose() {
    this.scene.remove(this.mesh);
    this.mesh.traverse(c => {
      if (c.geometry) c.geometry.dispose();
      if (c.material && c.material.dispose) c.material.dispose();
    });
  }
}
