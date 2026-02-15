import * as THREE from 'three';
import { Renderer } from '../engine/Renderer.js';
import { Camera } from '../engine/Camera.js';
import { InputManager } from '../engine/InputManager.js';
import { PlayerController } from '../engine/PlayerController.js';
import { EcholocationSystem } from '../engine/EcholocationSystem.js';
import { Temple } from './Temple.js';
import { Ghost } from './Ghost.js';
import { AudioManager } from '../audio/AudioManager.js';
import { PostProcessing } from './PostProcessing.js';
import { updateEchoMaterials } from '../shaders/echolocation.js';

export class Game {
  constructor() {
    this.renderer = null;
    this.camera = null;
    this.input = null;
    this.player = null;
    this.scene = null;
    this.echolocation = null;
    this.audio = null;
    this.postProcessing = null;
    this.ghosts = [];
    this.running = false;
    this.clock = new THREE.Clock();

    // Game state
    this.sanity = 100;
    this.maxSanity = 100;
    this.talismansCollected = 0;
    this.totalTalismans = 5;
    this.fearLevel = 0;
    this.gameOver = false;
    this.gameWon = false;

    // Timers
    this.footstepTimer = 0;
    this.heartbeatTimer = 0;
    this.ghostPresenceTimer = 0;
    this.objectiveTimer = 5;

    // Temple data
    this.templeData = null;
    this.allMaterials = [];
  }

  async init() {
    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
    this.scene.fog = new THREE.FogExp2(0x000000, 0.08);

    // Engine
    this.renderer = new Renderer();
    this.camera = new Camera();
    this.input = new InputManager();
    this.player = new PlayerController(this.camera, this.input);
    this.echolocation = new EcholocationSystem(this.scene);

    // Audio
    this.audio = new AudioManager();
    await this.audio.init();

    // Build temple
    const temple = new Temple(this.scene);
    this.templeData = temple.build();

    // Set up collisions
    this.player.setColliders(this.templeData.colliders);

    // Collect all echo materials
    this.allMaterials = [...this.templeData.materials];

    // Spawn ghosts
    this.spawnGhosts();

    // Post processing
    this.postProcessing = new PostProcessing(
      this.renderer.threeRenderer,
      this.scene,
      this.camera.threeCamera
    );

    // Minimal ambient light (just enough to see ghost shapes sometimes)
    const ambient = new THREE.AmbientLight(0x050508, 0.3);
    this.scene.add(ambient);

    // UI setup
    this.updateObjective();

    // Pointer lock on click
    this.renderer.domElement.addEventListener('click', () => {
      if (this.running && !this.gameOver && !this.gameWon) {
        this.input.requestPointerLock(this.renderer.domElement);
      }
    });
  }

  spawnGhosts() {
    const spawnPoints = this.templeData.spiritSpawnPoints;

    spawnPoints.forEach((point, i) => {
      const ghost = new Ghost(this.scene, point);

      // Set patrol points around spawn
      const patrolRange = 4;
      ghost.setPatrolPoints([
        point.clone().add(new THREE.Vector3(patrolRange, 0, 0)),
        point.clone().add(new THREE.Vector3(0, 0, patrolRange)),
        point.clone().add(new THREE.Vector3(-patrolRange, 0, 0)),
        point.clone().add(new THREE.Vector3(0, 0, -patrolRange)),
      ]);

      // Activate first few ghosts, rest activate as player progresses
      if (i < 3) {
        ghost.activate();
      }

      this.ghosts.push(ghost);

      // Register ghost materials
      ghost.getMaterials().forEach(m => this.allMaterials.push(m));
    });
  }

  start() {
    this.running = true;
    document.getElementById('hud').classList.add('active');
    this.input.requestPointerLock(this.renderer.domElement);
    this.audio.startAmbientDrone();
    this.clock.start();
    this.updateObjective();
    this.loop();
  }

  loop() {
    if (!this.running) return;
    requestAnimationFrame(() => this.loop());

    const dt = Math.min(this.clock.getDelta(), 0.1);
    const elapsed = this.clock.getElapsedTime();

    if (this.gameOver || this.gameWon) return;

    this.update(dt, elapsed);
    this.render();
  }

  update(dt, elapsed) {
    // Player movement
    this.player.update(dt);
    this.camera.update(dt, this.input.isMoving, this.fearLevel);

    // Update spatial audio listener to match camera
    const cam = this.camera.threeCamera;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    const upDir = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    this.audio.updateListener(cam.position, fwd, upDir);

    // Echolocation
    if (this.input.consumePulse() && this.echolocation.canPulse()) {
      const origin = this.player.position.clone();
      if (this.echolocation.emitPulse(origin)) {
        this.audio.playPulse();
        this.postProcessing.triggerPulseFlash();

        // Alert ghosts to the sound
        this.ghosts.forEach(ghost => {
          ghost.onSoundHeard(origin, 1.0);
        });
      }
    }

    this.echolocation.update(dt);

    // Update echo shader materials
    const pulseData = this.echolocation.getPulseData();
    updateEchoMaterials(this.allMaterials, pulseData, elapsed);

    // Update pulse indicator UI
    this.updatePulseUI();

    // Ghosts
    this.updateGhosts(dt);

    // Animate talismans (float and spin)
    this.updateTalismans(elapsed);

    // Interaction
    if (this.input.consumeInteract()) {
      this.tryInteract();
    }

    // Fear and sanity
    this.updateFearAndSanity(dt);

    // Footsteps
    if (this.input.isMoving) {
      this.footstepTimer += dt;
      const stepInterval = this.input.sprint ? 0.3 : 0.5;
      if (this.footstepTimer >= stepInterval) {
        this.footstepTimer = 0;
        this.audio.playFootstep();

        // Footsteps also attract ghosts (less than pulse)
        this.ghosts.forEach(ghost => {
          ghost.onSoundHeard(this.player.position.clone(), 0.3);
        });
      }
    }

    // Heartbeat when fear is high
    if (this.fearLevel > 0.4) {
      this.heartbeatTimer += dt;
      const hbInterval = Math.max(0.4, 1.2 - this.fearLevel);
      if (this.heartbeatTimer >= hbInterval) {
        this.heartbeatTimer = 0;
        this.audio.playHeartbeat(this.fearLevel);
      }
    }

    // Activate more ghosts as player progresses deeper
    const playerZ = this.player.position.z;
    if (playerZ > 15 && this.ghosts[3]) this.ghosts[3].activate();
    if (playerZ > 25 && this.ghosts[4]) this.ghosts[4].activate();

    // Objective display
    this.objectiveTimer -= dt;
    if (this.objectiveTimer <= 0) {
      document.getElementById('objective').style.opacity = '0';
    }

    // Update fear overlay
    const fearOverlay = document.getElementById('fear-overlay');
    const vignette = 50 - this.fearLevel * 20;
    fearOverlay.style.background = `radial-gradient(ellipse at center, transparent ${vignette}%, rgba(0,0,0,${0.8 + this.fearLevel * 0.15}) 100%)`;

    // Update post-processing fear effect
    if (this.postProcessing) {
      this.postProcessing.setFear(this.fearLevel);
    }
  }

  updateGhosts(dt) {
    const playerPos = this.player.position.clone();

    let closestGhostDist = Infinity;
    let closestGhost = null;

    this.ghosts.forEach(ghost => {
      ghost.update(dt, playerPos);

      if (ghost.active) {
        const dist = ghost.position.distanceTo(playerPos);
        if (dist < closestGhostDist) {
          closestGhostDist = dist;
          closestGhost = ghost;
        }

        // Ghost attack
        if (ghost.canAttack()) {
          const damage = ghost.performAttack();
          this.takeDamage(damage);
          this.audio.playJumpScare();
        }
      }
    });

    // 3D spatial ghost presence audio — player hears WHERE ghosts are
    if (closestGhostDist < 15 && closestGhost) {
      this.ghostPresenceTimer += dt;

      // Proximity sounds at varying rates
      const soundInterval = closestGhostDist < 5 ? 1.5 : 3.0;
      if (this.ghostPresenceTimer > soundInterval) {
        this.ghostPresenceTimer = 0;
        const intensity = 1 - closestGhostDist / 15;
        const ghostPos = closestGhost.position;

        // Spatial presence tone
        this.audio.playGhostPresence3D(ghostPos, intensity);

        // Occasional directional whisper
        if (Math.random() > 0.5 && closestGhostDist < 8) {
          this.audio.playGhostWhisper3D(ghostPos);
        }

        // Ghost footsteps when chasing
        if (closestGhost.state === 'chase' && Math.random() > 0.3) {
          this.audio.playGhostStep3D(ghostPos);
        }
      }
    }

    // Fear based on ghost proximity
    if (closestGhostDist < 8) {
      this.fearLevel = Math.min(1, this.fearLevel + (1 - closestGhostDist / 8) * dt * 2);
    } else {
      this.fearLevel = Math.max(0, this.fearLevel - dt * 0.3);
    }
  }

  updateFearAndSanity(dt) {
    // Sanity drains when near ghosts
    if (this.fearLevel > 0.3) {
      this.sanity -= this.fearLevel * dt * 5;
    }

    // Slow sanity regen when calm
    if (this.fearLevel < 0.1) {
      this.sanity = Math.min(this.maxSanity, this.sanity + dt * 1);
    }

    // Update sanity bar
    const fill = document.getElementById('sanity-fill');
    const percent = Math.max(0, this.sanity / this.maxSanity * 100);
    fill.style.width = percent + '%';

    if (this.sanity < 30) {
      fill.style.background = 'rgba(180,50,50,0.7)';
    } else if (this.sanity < 60) {
      fill.style.background = 'rgba(180,150,50,0.5)';
    } else {
      fill.style.background = 'rgba(200,200,200,0.5)';
    }

    // Game over check
    if (this.sanity <= 0) {
      this.triggerGameOver();
    }
  }

  updateTalismans(elapsed) {
    const playerPos = this.player.position.clone();
    let nearTalisman = false;

    for (const obj of this.templeData.interactables) {
      if (obj.userData.type === 'talisman' && !obj.userData.collected) {
        // Float and rotate
        const baseY = this.templeData.talismanPositions[obj.userData.id].y;
        obj.position.y = baseY + Math.sin(elapsed * 2 + obj.userData.id) * 0.15;
        obj.rotation.y = elapsed * 1.5;

        // Check proximity for hint
        const dist = playerPos.distanceTo(obj.position);
        if (dist < 3) nearTalisman = true;
      }
    }

    // Show/hide interaction hint
    const indicator = document.getElementById('pulse-indicator');
    if (nearTalisman) {
      indicator.textContent = 'E - COLLECT TALISMAN';
      indicator.style.color = 'rgba(255,204,68,0.5)';
    }
  }

  updatePulseUI() {
    const indicator = document.getElementById('pulse-indicator');
    if (this.echolocation.canPulse()) {
      indicator.textContent = 'SPACE - PULSE';
      indicator.style.color = 'rgba(200,200,200,0.3)';
    } else {
      const pct = Math.round(this.echolocation.getCooldownPercent() * 100);
      indicator.textContent = `RECHARGING... ${100 - pct}%`;
      indicator.style.color = 'rgba(100,100,100,0.3)';
    }
  }

  tryInteract() {
    const playerPos = this.player.position.clone();
    const interactRange = 2;

    for (const obj of this.templeData.interactables) {
      if (obj.userData.type === 'talisman' && !obj.userData.collected) {
        const dist = playerPos.distanceTo(obj.position);
        if (dist < interactRange) {
          obj.userData.collected = true;
          obj.visible = false;
          this.talismansCollected++;
          this.audio.playCollect();

          // Heal some sanity
          this.sanity = Math.min(this.maxSanity, this.sanity + 20);

          this.updateObjective();

          // Check win condition
          if (this.talismansCollected >= this.totalTalismans) {
            this.triggerWin();
          }
          break;
        }
      }
    }
  }

  updateObjective() {
    const obj = document.getElementById('objective');
    obj.style.opacity = '1';
    this.objectiveTimer = 5;

    if (this.talismansCollected < this.totalTalismans) {
      obj.textContent = `TALISMANS: ${this.talismansCollected} / ${this.totalTalismans}`;
    } else {
      obj.textContent = 'THE CURSE IS BROKEN';
    }
  }

  takeDamage(amount) {
    this.sanity -= amount;

    // Red flash
    const flash = document.getElementById('damage-flash');
    flash.style.background = 'rgba(80,0,0,0.6)';
    setTimeout(() => {
      flash.style.background = 'rgba(80,0,0,0)';
    }, 200);

    // Screen shake
    this.camera.threeCamera.rotation.z = (Math.random() - 0.5) * 0.1;
    setTimeout(() => {
      this.camera.threeCamera.rotation.z = 0;
    }, 100);
  }

  triggerGameOver() {
    this.gameOver = true;
    this.audio.playJumpScare();
    document.getElementById('game-over').style.display = 'flex';
    document.getElementById('hud').classList.remove('active');
    document.exitPointerLock();
  }

  triggerWin() {
    this.gameWon = true;
    document.getElementById('win-screen').style.display = 'flex';
    document.getElementById('hud').classList.remove('active');
    document.exitPointerLock();

    // Deactivate all ghosts
    this.ghosts.forEach(g => g.deactivate());
  }

  render() {
    if (this.postProcessing) {
      this.postProcessing.render();
    } else {
      this.renderer.render(this.scene, this.camera.threeCamera);
    }
  }
}
