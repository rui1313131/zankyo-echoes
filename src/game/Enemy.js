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
    this.state = 'idle'; // idle, chase, attack, stagger, dead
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
  }

  takeDamage(amount) {
    if (!this.alive) return;
    this.hp -= amount;
    this.staggerTimer = 0.15;
    this.state = 'stagger';

    // Flash effect
    this.materials.forEach(m => {
      if (m.uniforms && m.uniforms.ambientReveal) {
        m.uniforms.ambientReveal.value = 1.0;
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

  update(dt, playerPos) {
    if (!this.alive) return;

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.animTimer += dt;
    this.floatPhase += dt * 2;

    // Stagger recovery
    if (this.state === 'stagger') {
      this.staggerTimer -= dt;
      if (this.staggerTimer <= 0) this.state = 'chase';
      // Fade damage flash
      this.materials.forEach(m => {
        if (m.uniforms && m.uniforms.ambientReveal) {
          m.uniforms.ambientReveal.value = Math.max(0.05,
            m.uniforms.ambientReveal.value - dt * 3);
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

    if (this.state === 'chase') {
      this.executeBehavior(dt, playerPos, distToPlayer);
    }

    // Attack check
    if (distToPlayer < this.attackRange && this.attackCooldown <= 0) {
      this.state = 'attack';
    }

    this.updateMeshPosition();
  }

  executeBehavior(dt, playerPos, dist) {
    const dir = new THREE.Vector3().subVectors(playerPos, this.position);
    dir.y = 0;
    dir.normalize();

    const behavior = this.typeDef.behavior;

    switch (behavior) {
      case 'rush':
      case 'advance':
      case 'swarm':
        this.moveToward(playerPos, this.speed, dt);
        break;

      case 'flank': {
        // Move to the side of the player
        const perp = new THREE.Vector3(-dir.z, 0, dir.x);
        const flankTarget = playerPos.clone().add(perp.multiplyScalar(3));
        if (dist > 3) {
          this.moveToward(flankTarget, this.speed, dt);
        } else {
          this.moveToward(playerPos, this.speed, dt);
        }
        break;
      }

      case 'teleport':
        // Periodically blink closer
        if (Math.random() < dt * 0.5 && dist > 3) {
          const teleportDist = Math.min(dist - 2, 5);
          this.position.add(dir.clone().multiplyScalar(teleportDist));
        } else {
          this.moveToward(playerPos, this.speed * 0.5, dt);
        }
        break;

      case 'kite':
        // Stay at range, retreat if too close
        if (dist < 4) {
          this.moveToward(playerPos, -this.speed, dt);
        } else if (dist > this.attackRange * 0.8) {
          this.moveToward(playerPos, this.speed * 0.5, dt);
        }
        // Strafe
        const strafe = new THREE.Vector3(-dir.z, 0, dir.x);
        strafe.multiplyScalar(Math.sin(this.animTimer * 2) * this.speed * 0.3 * dt);
        this.position.add(strafe);
        break;

      case 'charge':
        // Slow windup then fast charge
        if (dist > 5) {
          this.moveToward(playerPos, this.speed * 0.5, dt);
        } else {
          this.moveToward(playerPos, this.speed * 2.5, dt);
        }
        break;

      case 'guard':
        // Only chase if player is very close
        if (dist < 6) {
          this.moveToward(playerPos, this.speed, dt);
        }
        break;

      case 'trap':
        // Move in circles around player
        const orbit = new THREE.Vector3(-dir.z, 0, dir.x);
        orbit.multiplyScalar(this.speed * dt);
        this.position.add(orbit);
        if (dist > 6) this.moveToward(playerPos, this.speed * 0.5, dt);
        break;

      case 'divebomb':
        // Fly high then swoop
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
        // Hitodama: float lazily
        this.position.x += Math.sin(this.animTimer) * dt * 0.5;
        this.position.z += Math.cos(this.animTimer * 0.7) * dt * 0.5;
        this.position.y = 1.5 + Math.sin(this.floatPhase) * 0.3;
        break;

      case 'block':
        // Nurikabe: barely moves
        if (dist < 3) this.moveToward(playerPos, this.speed, dt);
        break;

      case 'mimic':
        // Mirror player movement direction
        this.moveToward(playerPos, this.speed, dt);
        break;

      case 'patrol':
        // Patrol and chase when close
        if (dist < 5) {
          this.moveToward(playerPos, this.speed * 1.5, dt);
        } else {
          this.position.x += Math.sin(this.animTimer * 0.5) * dt * 2;
          this.position.z += Math.cos(this.animTimer * 0.3) * dt * 2;
        }
        break;

      case 'boss_phase':
        // Boss moves faster each phase
        const phaseSpeed = this.speed * (1 + this.bossPhase * 0.3);
        this.moveToward(playerPos, phaseSpeed, dt);
        break;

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
