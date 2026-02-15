import * as THREE from 'three';
import { createEchoMaterial } from '../shaders/echolocation.js';

export class Ghost {
  constructor(scene, spawnPoint) {
    this.scene = scene;
    this.position = spawnPoint.clone();
    this.targetPosition = null;
    this.active = false;
    this.alertLevel = 0; // 0-1, how aware of player
    this.speed = 1.5;
    this.chaseSpeed = 3.5;
    this.attackRange = 1.5;
    this.detectRange = 15;
    this.state = 'idle'; // idle, patrol, alert, chase, attack

    // Patrol
    this.patrolPoints = [];
    this.currentPatrolIndex = 0;
    this.patrolTimer = 0;
    this.idleTimer = 0;

    // Visual
    this.mesh = this.createGhostMesh();
    this.mesh.position.copy(this.position);
    this.mesh.visible = false;
    this.scene.add(this.mesh);

    // Sound attraction
    this.lastHeardPosition = null;
    this.hearingRange = 20;

    // Attack
    this.attackCooldown = 0;
    this.damage = 20;

    // Animation
    this.floatPhase = Math.random() * Math.PI * 2;
    this.flickerTimer = 0;
  }

  createGhostMesh() {
    const group = new THREE.Group();

    // Ghost body - ethereal humanoid shape
    const bodyMat = createEchoMaterial(0xddddff);
    this.ghostMaterial = bodyMat;

    // Tattered kimono shape - elongated form
    const bodyGeo = new THREE.CylinderGeometry(0.15, 0.5, 2.2, 8, 4);
    // Distort vertices for ghostly appearance
    const pos = bodyGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const wave = Math.sin(y * 3) * 0.05;
      pos.setX(i, pos.getX(i) + wave);
      pos.setZ(i, pos.getZ(i) + wave * 0.5);
    }
    bodyGeo.computeVertexNormals();

    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 1.1;
    group.add(body);

    // Head
    const headGeo = new THREE.SphereGeometry(0.2, 8, 8);
    const head = new THREE.Mesh(headGeo, bodyMat);
    head.position.y = 2.35;
    head.scale.y = 1.2;
    group.add(head);

    // Hair (long, hanging down)
    const hairMat = createEchoMaterial(0x222233);
    const hairGeo = new THREE.CylinderGeometry(0.22, 0.05, 1.2, 6);
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 1.8, 0.05);
    group.add(hair);

    // Arms hanging
    const armGeo = new THREE.CylinderGeometry(0.04, 0.03, 1.2, 4);
    const leftArm = new THREE.Mesh(armGeo, bodyMat);
    leftArm.position.set(-0.35, 1.5, 0);
    leftArm.rotation.z = 0.15;
    group.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, bodyMat);
    rightArm.position.set(0.35, 1.5, 0);
    rightArm.rotation.z = -0.15;
    group.add(rightArm);

    // Store materials
    this.bodyMaterials = [bodyMat, hairMat];

    return group;
  }

  setPatrolPoints(points) {
    this.patrolPoints = points;
  }

  activate() {
    this.active = true;
    this.mesh.visible = true;
    this.state = 'patrol';
  }

  deactivate() {
    this.active = false;
    this.mesh.visible = false;
    this.state = 'idle';
  }

  onSoundHeard(soundOrigin, loudness) {
    if (!this.active) return;

    const dist = this.position.distanceTo(soundOrigin);
    if (dist < this.hearingRange * loudness) {
      this.lastHeardPosition = soundOrigin.clone();
      this.alertLevel = Math.min(1, this.alertLevel + (1 - dist / this.hearingRange) * 0.6);

      if (this.alertLevel > 0.5) {
        this.state = 'alert';
      }
    }
  }

  update(dt, playerPosition) {
    if (!this.active) return;

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.floatPhase += dt * 2;
    this.flickerTimer += dt;

    const distToPlayer = this.position.distanceTo(playerPosition);

    switch (this.state) {
      case 'patrol':
        this.updatePatrol(dt);
        // If player very close, detect them
        if (distToPlayer < 4) {
          this.alertLevel = Math.min(1, this.alertLevel + dt * 0.5);
          if (this.alertLevel > 0.6) this.state = 'chase';
        }
        this.alertLevel = Math.max(0, this.alertLevel - dt * 0.1);
        break;

      case 'alert':
        // Move toward last heard position
        if (this.lastHeardPosition) {
          this.moveToward(this.lastHeardPosition, this.speed, dt);
          if (this.position.distanceTo(this.lastHeardPosition) < 1) {
            this.lastHeardPosition = null;
            this.patrolTimer = 3; // wait before returning to patrol
            this.state = 'patrol';
          }
        }
        if (distToPlayer < 6) {
          this.state = 'chase';
          this.alertLevel = 1;
        }
        this.alertLevel = Math.max(0, this.alertLevel - dt * 0.05);
        if (this.alertLevel < 0.2) this.state = 'patrol';
        break;

      case 'chase':
        this.moveToward(playerPosition, this.chaseSpeed, dt);
        if (distToPlayer < this.attackRange) {
          this.state = 'attack';
        }
        if (distToPlayer > this.detectRange * 1.5) {
          this.alertLevel -= dt * 0.3;
          if (this.alertLevel < 0.3) this.state = 'patrol';
        }
        break;

      case 'attack':
        // Attack the player
        if (distToPlayer > this.attackRange * 1.5) {
          this.state = 'chase';
        }
        break;
    }

    // Update visual position
    this.mesh.position.x = this.position.x;
    this.mesh.position.z = this.position.z;
    this.mesh.position.y = Math.sin(this.floatPhase) * 0.15; // floating effect

    // Face toward movement/player
    if (this.state === 'chase' || this.state === 'attack') {
      const angle = Math.atan2(
        playerPosition.x - this.position.x,
        playerPosition.z - this.position.z
      );
      this.mesh.rotation.y = angle;
    }

    // Ghostly flicker
    if (this.flickerTimer > 0.1) {
      this.flickerTimer = 0;
      const flicker = this.state === 'chase' ? 0.7 + Math.random() * 0.3 : 0.3 + Math.random() * 0.4;
      this.ghostMaterial.uniforms.ambientReveal.value = flicker;
    }
  }

  updatePatrol(dt) {
    if (this.patrolPoints.length === 0) {
      this.idleTimer += dt;
      // Wander randomly
      if (this.idleTimer > 3) {
        this.idleTimer = 0;
        const angle = Math.random() * Math.PI * 2;
        this.targetPosition = this.position.clone().add(
          new THREE.Vector3(Math.cos(angle) * 3, 0, Math.sin(angle) * 3)
        );
      }
      if (this.targetPosition) {
        this.moveToward(this.targetPosition, this.speed * 0.5, dt);
        if (this.position.distanceTo(this.targetPosition) < 0.5) {
          this.targetPosition = null;
        }
      }
      return;
    }

    this.patrolTimer -= dt;
    if (this.patrolTimer > 0) return;

    const target = this.patrolPoints[this.currentPatrolIndex];
    this.moveToward(target, this.speed * 0.6, dt);

    if (this.position.distanceTo(target) < 0.5) {
      this.currentPatrolIndex = (this.currentPatrolIndex + 1) % this.patrolPoints.length;
      this.patrolTimer = 1 + Math.random() * 2;
    }
  }

  moveToward(target, speed, dt) {
    const dir = new THREE.Vector3().subVectors(target, this.position);
    dir.y = 0;
    const dist = dir.length();
    if (dist > 0.1) {
      dir.normalize();
      this.position.x += dir.x * speed * dt;
      this.position.z += dir.z * speed * dt;
    }
  }

  canAttack() {
    return this.state === 'attack' && this.attackCooldown <= 0;
  }

  performAttack() {
    this.attackCooldown = 2;
    return this.damage;
  }

  getMaterials() {
    return this.bodyMaterials;
  }

  dispose() {
    this.scene.remove(this.mesh);
    this.mesh.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
  }
}
