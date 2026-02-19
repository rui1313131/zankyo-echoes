import * as THREE from 'three';
import { buildEnemyMesh, getHorrorArchetype } from './EnemyTypes.js';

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
    this.state = 'idle'; // idle, chase, attack, stagger, dead, stare, stunned
    this.attackCooldown = 0;
    this.attackRange = typeDef.category === 'caster' ? 8 : 1.8;
    this.aggroRange = typeDef.category === 'caster' ? 15 : 12;
    this.staggerTimer = 0;
    this.animTimer = 0;
    this.floatPhase = Math.random() * Math.PI * 2;

    // Horror archetype
    this.archetype = getHorrorArchetype(typeDef);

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

    // Light reaction — enemy gets stunned by direct flashlight
    this.lightStunTimer = 0;
    this.isLit = false; // is currently illuminated by flashlight
    this.aggressiveTimer = 0; // UV light aggression boost
    this.baseSpeed = typeDef.speed;

    // Sound timers (archetype-specific ambient sounds)
    this.ambientSoundTimer = 2 + Math.random() * 4;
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
        m.emissive.setHex(0xffffff);
        m.emissiveIntensity = 5.0;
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

  // Check if this enemy is hit by flashlight beam
  // flashlightMode: 'normal' | 'uv' | 'off'
  checkFlashlightHit(cameraPos, cameraDir, flashlightOn, flashlightMode) {
    if (!flashlightOn || !this.alive) {
      this.isLit = false;
      return;
    }
    const toEnemy = new THREE.Vector3().subVectors(this.position, cameraPos);
    toEnemy.y = 0;
    const dist = toEnemy.length();
    if (dist > 15 || dist < 0.5) {
      this.isLit = false;
      return;
    }
    toEnemy.normalize();
    const camDir = cameraDir.clone();
    camDir.y = 0;
    camDir.normalize();
    const dot = toEnemy.dot(camDir);
    // Flashlight cone ~ 30 degrees
    this.isLit = dot > 0.85 && dist < 10;

    if (this.isLit && dist < 8) {
      if (flashlightMode === 'normal') {
        // Normal light: enemy freezes / stuns when lit directly
        this.lightStunTimer += 0.016;
        if (this.lightStunTimer > 0.5) {
          this.state = 'stunned';
          this.staggerTimer = 0.5;
        }
      } else if (flashlightMode === 'uv') {
        // UV light: enemy becomes AGGRESSIVE — speed boost for 2 seconds
        this.aggressiveTimer = 2.0;
        this.speed = this.baseSpeed * 1.5;
        this.lightStunTimer = 0;
      }
    } else {
      this.lightStunTimer = Math.max(0, this.lightStunTimer - 0.032);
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
    this.isBeingWatched = dot > 0.7;
  }

  update(dt, playerPos, cameraPos, cameraDir) {
    if (!this.alive) return;

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.animTimer += dt;
    this.floatPhase += dt * 2;
    this.ambientSoundTimer -= dt;

    // UV aggression timer — revert speed when expired
    if (this.aggressiveTimer > 0) {
      this.aggressiveTimer -= dt;
      if (this.aggressiveTimer <= 0) {
        this.speed = this.baseSpeed;
      }
    }

    // Check Weeping Angel status
    if (cameraPos && cameraDir) {
      this.checkIfWatched(cameraPos, cameraDir);
    }

    // Stunned recovery
    if (this.state === 'stunned') {
      this.staggerTimer -= dt;
      if (this.staggerTimer <= 0) {
        this.state = 'chase';
        this.lightStunTimer = 0;
      }
      this.updateMeshPosition(dt);
      return;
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
      this.updateMeshPosition(dt);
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
        } else {
          this.state = 'chase';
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

    this.updateMeshPosition(dt);
  }

  // Check if jumpscare should trigger (death jumpscare)
  shouldJumpscare(distToPlayer) {
    if (this.jumpscareTriggered) return false;
    if (distToPlayer > 3.0 || distToPlayer < 0.5) return false;
    if (!this.isBeingWatched) return false;
    return Math.random() < this.jumpscareChance * 0.016;
  }

  triggerJumpscare() {
    this.jumpscareTriggered = true;
    setTimeout(() => {
      this.alive = false;
      this.state = 'dead';
    }, 500);
  }

  // Should this enemy play its ambient sound?
  shouldPlayAmbientSound() {
    if (this.ambientSoundTimer <= 0) {
      this.ambientSoundTimer = 3 + Math.random() * 5;
      return true;
    }
    return false;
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

  updateMeshPosition(dt) {
    this.mesh.position.copy(this.position);

    // === ARCHETYPE-SPECIFIC ANIMATIONS ===
    switch (this.archetype) {
      case 'screamer':
        // Hair sway + twitching for "The Woman"
        if (this.state === 'chase') {
          const jitterX = 1 + Math.sin(this.animTimer * 25) * 0.04;
          const jitterY = 1 + Math.cos(this.animTimer * 30) * 0.03;
          const jitterZ = 1 + Math.sin(this.animTimer * 22 + 1) * 0.04;
          this.mesh.scale.set(
            this.typeDef.scale * jitterX,
            this.typeDef.scale * jitterY,
            this.typeDef.scale * jitterZ
          );
        }
        // Hair strand sway animation
        this.mesh.children.forEach(child => {
          if (child.userData.hairStrand) {
            const i = child.userData.hairIndex || 0;
            child.rotation.z = Math.sin(this.animTimer * 3 + i * 0.7) * 0.12;
            child.rotation.x += Math.cos(this.animTimer * 2.5 + i * 0.5) * 0.002;
          }
        });
        break;

      case 'shade':
        // Floating bob + ghostly sway
        this.mesh.position.y += Math.sin(this.floatPhase) * 0.3 + 0.5;
        this.mesh.rotation.y += dt * 0.3;
        // Pulsing core intensity
        this.mesh.children.forEach(child => {
          if (child.userData.isPulsingCore && child.material) {
            child.material.emissiveIntensity = 1.5 + Math.sin(this.animTimer * 4) * 0.8;
          }
          // Wisp orbit
          if (child.userData.orbAngle !== undefined) {
            child.userData.orbAngle += dt * 2;
            child.position.x = Math.cos(child.userData.orbAngle) * child.userData.orbRadius;
            child.position.z = Math.sin(child.userData.orbAngle) * child.userData.orbRadius;
          }
          // Tendril sway
          if (child.userData.tendrilIndex !== undefined) {
            const ti = child.userData.tendrilIndex;
            child.rotation.z = Math.cos(ti) * 0.4 + Math.sin(this.animTimer * 2 + ti) * 0.15;
          }
        });
        break;

      case 'butcher':
        // Heavy swaying — slow, menacing
        if (this.state === 'chase') {
          const sway = Math.sin(this.animTimer * 3) * 0.04;
          this.mesh.rotation.z = sway;
          this.mesh.rotation.x = Math.sin(this.animTimer * 2.5 + 0.5) * 0.02;
        }
        break;
    }

    // Stagger pulse
    if (this.state === 'stagger') {
      const pulse = 1 + Math.sin(this.animTimer * 20) * 0.1;
      this.mesh.scale.setScalar(this.typeDef.scale * pulse);
    } else if (this.state === 'stare') {
      // Enemy frozen — slight vibration
      const tremble = 1 + Math.sin(this.animTimer * 40) * 0.02;
      this.mesh.scale.setScalar(this.typeDef.scale * tremble);
    } else if (this.state === 'stunned') {
      // Light stunned — flicker opacity + shrink
      const flicker = 0.5 + Math.sin(this.animTimer * 30) * 0.3;
      this.materials.forEach(m => {
        if (m.transparent !== undefined) m.opacity = flicker;
      });
      this.mesh.scale.setScalar(this.typeDef.scale * 0.9);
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
