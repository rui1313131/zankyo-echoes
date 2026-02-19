import * as THREE from 'three';
import { Renderer } from '../engine/Renderer.js';
import { Camera } from '../engine/Camera.js';
import { InputManager } from '../engine/InputManager.js';
import { PlayerController } from '../engine/PlayerController.js';
import { ProceduralDungeon, getBiomeForChapter, getBiomeData } from './ProceduralDungeon.js';
import { AudioManager } from '../audio/AudioManager.js';
import { PostProcessing } from './PostProcessing.js';
import { Combat } from './Combat.js';
import { WaveManager } from './WaveManager.js';
import { LootSystem } from './Loot.js';
import { getUpgrades, canAffordUpgrade, applyUpgrade } from './Loot.js';
import { SkillTree } from './SkillTree.js';
import { rollEquipmentDrop, getEquipmentStatSummary, getRarityColor, getSlots } from './Equipment.js';
import { SaveSystem } from './SaveSystem.js';
import { getT, LANGUAGES } from '../i18n.js';

export class Game {
  constructor() {
    this.renderer = null;
    this.camera = null;
    this.input = null;
    this.player = null;
    this.scene = null;
    this.audio = null;
    this.postProcessing = null;
    this.combat = null;
    this.waveManager = null;
    this.loot = null;
    this.skillTree = null;
    this.dungeon = null;
    this.running = false;
    this.clock = new THREE.Clock();

    // Player state
    this.hp = 100; this.maxHp = 100;
    this.mana = 100; this.maxMana = 100;
    this.manaRegen = 8;
    this.fearLevel = 0;
    this.gameOver = false; this.gameWon = false;
    this.shopOpen = false;
    this.mapOpen = false;
    this.settingsOpen = false;
    this.playTime = 0;

    // Equipment
    this.equipped = { weapon: null, amulet: null, ring: null };
    this.equipmentBag = [];

    // Timers
    this.footstepTimer = 0;
    this.heartbeatTimer = 0;
    this.ghostPresenceTimer = 0;
    this.saveIndicatorTimer = 0;

    // Flashlight
    this.flashlightOn = true;
    this.flashlightMode = 'normal'; // 'normal' | 'uv' | 'off'
    this.flashlight = null;
    this.flashlightArm = null;
    this.ambientLight = null;

    // iFrames
    this.invincibleTimer = 0;
    this.invincibleDuration = 1.0;

    // Save shrine proximity
    this.nearShrine = false;
    this.lastSaveData = null; // for death respawn

    // Dungeon data cache
    this.dungeonData = null;

    // Minimap
    this.minimapCanvas = null;
    this.minimapCtx = null;

    // Language — default to Japanese, load from localStorage
    this.lang = localStorage.getItem('zankyo-lang') || 'ja';
    this._t = getT(this.lang);

    // Volumetric light cone
    this.volumetricCone = null;

    // Jumpscare overlay
    this.jumpscareTimer = 0;

    // Weapon sway
    this.swayX = 0;
    this.swayY = 0;

    // Footprints (UV-visible)
    this.footprints = [];
    this.footprintTimer = 0;
    this.footprintMaterial = null;

    // Hiding state
    this.isHiding = false;
    this.hidingHeartbeatTimer = 0;
    this.nearHidingSpot = null;
    this.nearDoor = null;

    // Doors
    this.doors = [];

    this.allMaterials = [];
  }

  t(key, params) { return this._t(key, params); }

  setLanguage(langId) {
    this.lang = langId;
    this._t = getT(langId);
    localStorage.setItem('zankyo-lang', langId);
    this.updateSettingsContent();
  }

  async init() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x020204);
    this.scene.fog = new THREE.FogExp2(0x020204, 0.012);

    this.renderer = new Renderer();
    this.camera = new Camera();
    this.input = new InputManager();
    this.player = new PlayerController(this.camera, this.input);

    this.audio = new AudioManager();
    await this.audio.init();

    this.combat = new Combat(this.scene);
    this.waveManager = new WaveManager(this.scene);
    this.loot = new LootSystem(this.scene);
    this.skillTree = new SkillTree();
    this.dungeon = new ProceduralDungeon(this.scene);

    // Ambient light — very low for horror
    this.ambientLight = new THREE.AmbientLight(0x1a1a2e, 0.1);
    this.scene.add(this.ambientLight);

    // Flashlight (SpotLight attached to camera) — Search mode: warm white, narrow, long range
    this.flashlight = new THREE.SpotLight(0xfff5e0, 3.0, 35, Math.PI / 7, 0.3, 1.5);
    this.flashlight.position.set(0.3, -0.2, 0);
    this.flashlight.castShadow = true;
    this.flashlight.shadow.mapSize.set(512, 512);
    this.flashlight.target = new THREE.Object3D();
    this.camera.threeCamera.add(this.flashlight);
    this.camera.threeCamera.add(this.flashlight.target);
    this.flashlight.target.position.set(0, 0, -1);

    // 3D Arm + Flashlight model (bottom-right of screen)
    this.createFlashlightModel();

    this.scene.add(this.camera.threeCamera);

    // Footprint material (only visible under UV light)
    this.footprintMaterial = new THREE.MeshStandardMaterial({
      color: 0x7700ff,
      emissive: 0x7700ff,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    // Post processing
    this.postProcessing = new PostProcessing(
      this.renderer.threeRenderer, this.scene, this.camera.threeCamera
    );

    // Minimap canvas
    this.minimapCanvas = document.getElementById('minimap-canvas');
    if (this.minimapCanvas) {
      this.minimapCtx = this.minimapCanvas.getContext('2d');
    }

    this.buildElementBar();
    this.setupKeyBindings();
    this.setupUIEvents();

    this.renderer.domElement.addEventListener('click', () => {
      if (this.running && !this.gameOver && !this.gameWon && !this.shopOpen && !this.mapOpen && !this.settingsOpen) {
        this.input.requestPointerLock(this.renderer.domElement);
      }
    });

    // Check for save data
    if (SaveSystem.hasSave()) {
      this.showContinuePrompt();
    }
  }

  createFlashlightModel() {
    const armGroup = new THREE.Group();

    // PBR skin material
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd4a574, roughness: 0.7, metalness: 0.05,
      emissive: 0x1a0a00, emissiveIntensity: 0.05,
    });

    // === FOREARM/WRIST ===
    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.04, 0.35, 8), skinMat
    );
    forearm.rotation.x = Math.PI / 2.3;
    forearm.rotation.z = -0.25;
    forearm.position.set(0, -0.12, -0.2);
    armGroup.add(forearm);

    // === PALM ===
    const palm = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.04, 0.10), skinMat
    );
    palm.position.set(0, -0.03, -0.42);
    palm.rotation.x = -0.2;
    armGroup.add(palm);

    // === TACTICAL FLASHLIGHT ===
    const flMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a, metalness: 0.85, roughness: 0.15,
    });

    // Main body
    const flBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.028, 0.22, 12), flMat
    );
    flBody.rotation.x = Math.PI / 2;
    flBody.position.set(0, 0.0, -0.52);
    armGroup.add(flBody);

    // Wider head
    const flHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.06, 12), flMat
    );
    flHead.rotation.x = Math.PI / 2;
    flHead.position.set(0, 0.0, -0.65);
    armGroup.add(flHead);

    // Grip texture — ring segments
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.025, 0.003, 4, 8), flMat
      );
      ring.position.set(0, 0.0, -0.44 - i * 0.04);
      ring.rotation.x = Math.PI / 2;
      armGroup.add(ring);
    }

    // Lens (glowing)
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0xffeecc, emissive: 0xffcc88, emissiveIntensity: 2.0,
    });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), lensMat);
    lens.position.set(0, 0.0, -0.685);
    armGroup.add(lens);
    this.flashlightLensMat = lensMat;

    // Tail cap button (red dot)
    const btnMat = new THREE.MeshStandardMaterial({
      color: 0xcc0000, emissive: 0x440000, emissiveIntensity: 0.5,
    });
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), btnMat);
    btn.position.set(0, 0.0, -0.39);
    armGroup.add(btn);

    // === FINGERS wrapping around flashlight ===
    for (let f = 0; f < 4; f++) {
      // Proximal segment
      const proximal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.01, 0.06, 4), skinMat
      );
      const fAngle = (f - 1.5) * 0.18;
      proximal.position.set(
        -0.025 + f * 0.016,
        -0.025,
        -0.48 - f * 0.02
      );
      proximal.rotation.x = -0.5 + fAngle;
      proximal.rotation.z = 0.3;
      armGroup.add(proximal);

      // Distal segment (bent ~30deg)
      const distal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.008, 0.04, 4), skinMat
      );
      distal.position.set(
        -0.03 + f * 0.016,
        -0.045,
        -0.50 - f * 0.02
      );
      distal.rotation.x = -0.9 + fAngle;
      distal.rotation.z = 0.3;
      armGroup.add(distal);
    }

    // Thumb — on the side
    const thumb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.011, 0.06, 4), skinMat
    );
    thumb.position.set(0.04, -0.01, -0.47);
    thumb.rotation.x = -0.3;
    thumb.rotation.z = -0.8;
    armGroup.add(thumb);

    // Position the whole arm in bottom-right of camera view
    armGroup.position.set(0.25, -0.22, -0.3);
    this.camera.threeCamera.add(armGroup);
    this.flashlightArm = armGroup;

    // === VOLUMETRIC LIGHT CONE (dusty beam) ===
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.015,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coneGeo = new THREE.ConeGeometry(3.0, 15, 16, 1, true);
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.rotation.x = Math.PI / 2;
    cone.position.set(0, 0, -7.5);
    this.camera.threeCamera.add(cone);
    this.volumetricCone = cone;
    this.volumetricConeMat = coneMat;
  }

  showContinuePrompt() {
    const info = SaveSystem.getSaveInfo();
    if (!info) return;
    const btn = document.getElementById('continue-btn');
    if (btn) {
      btn.textContent = `CONTINUE (Chapter ${info.chapter})`;
      btn.style.display = 'block';
    }
  }

  loadSave() {
    const data = SaveSystem.load();
    if (!data) return false;
    this.hp = data.hp || 100;
    this.maxHp = data.maxHp || 100;
    this.mana = data.mana || 100;
    this.maxMana = data.maxMana || 100;
    this.playTime = data.playTime || 0;

    if (data.inventory) {
      const inv = this.loot.getInventory();
      inv.fragments = data.inventory.fragments || 0;
      inv.artifacts = data.inventory.artifacts || {};
      inv.consumables = data.inventory.consumables || {};
    }
    if (data.equipped) this.equipped = data.equipped;
    if (data.equipmentBag) this.equipmentBag = data.equipmentBag;
    if (data.skills) this.skillTree.fromJSON(data.skills);
    if (data.combatElements) {
      for (const [id, el] of Object.entries(data.combatElements)) {
        if (this.combat.elements[id]) this.combat.elements[id].unlocked = el.unlocked;
      }
    }
    if (data.combatStats) {
      for (const [id, stats] of Object.entries(data.combatStats)) {
        if (this.combat.stats[id]) Object.assign(this.combat.stats[id], stats);
      }
    }
    if (data.totalKills) this.waveManager.totalKills = data.totalKills;
    return data.chapter || 1;
  }

  saveGame() {
    const inv = this.loot.getInventory();
    const saveData = {
      chapter: this.waveManager.currentChapter + 1,
      hp: this.hp, maxHp: this.maxHp,
      mana: this.mana, maxMana: this.maxMana,
      inventory: inv,
      equipped: this.equipped,
      equipmentBag: this.equipmentBag,
      skills: this.skillTree.toJSON(),
      combatElements: this.combat.elements,
      combatStats: this.combat.stats,
      totalKills: this.waveManager.totalKills,
      playTime: this.playTime,
    };
    SaveSystem.save(saveData);
    this.lastSaveData = JSON.parse(JSON.stringify(saveData));
    this.saveIndicatorTimer = 2;
  }

  setupKeyBindings() {
    window.addEventListener('keydown', (e) => {
      if (this.gameOver || this.gameWon) return;

      // Close overlays
      if (this.mapOpen && (e.key === 'm' || e.key === 'M' || e.key === 'Escape')) {
        this.closeMap(); return;
      }
      if (this.settingsOpen && (e.key === 'Escape' || e.key === 'h' || e.key === 'H')) {
        this.closeSettings(); return;
      }
      if (this.shopOpen) {
        if (e.key === 'Tab' || e.key === 'Escape' || e.key === 'k' || e.key === 'K') {
          e.preventDefault(); this.closeShop();
        }
        return;
      }

      // F — Flashlight toggle
      if (e.key === 'f' || e.key === 'F') {
        this.toggleFlashlight();
      }

      // M — Map
      if (e.key === 'm' || e.key === 'M') {
        this.openMap();
      }

      // H — Settings/Help
      if (e.key === 'h' || e.key === 'H') {
        this.openSettings();
      }

      // K — Shop/Skills
      if (e.key === 'k' || e.key === 'K') {
        this.openShop();
      }

      // Element keys
      if (e.key >= '1' && e.key <= '5') {
        if (this.combat.selectElement(e.key)) this.updateElementBar();
      }
      if (e.key === 'q' || e.key === 'Q') this.useConsumable('health_charm');
      if (e.key === 'r' || e.key === 'R') this.useConsumable('mana_incense');

      if (e.key === 'Tab') {
        e.preventDefault();
        if (this.waveManager.state === 'shop') this.openShop();
      }
    });
  }

  setupUIEvents() {
    document.getElementById('shop-close')?.addEventListener('click', () => this.closeShop());
    document.getElementById('shop-close-x')?.addEventListener('click', () => this.closeShop());
    document.getElementById('next-chapter-btn')?.addEventListener('click', () => this.advanceChapter());
    document.getElementById('map-close-btn')?.addEventListener('click', () => this.closeMap());
    document.getElementById('map-close-x')?.addEventListener('click', () => this.closeMap());
    document.getElementById('settings-close-btn')?.addEventListener('click', () => this.closeSettings());
    document.getElementById('settings-close-x')?.addEventListener('click', () => this.closeSettings());
    // Language dropdown handled in updateSettingsContent
    document.getElementById('respawn-btn')?.addEventListener('click', () => this.respawnFromSave());
  }

  // === FLASHLIGHT (Dual-Mode: Search ↔ UV) ===
  toggleFlashlight() {
    // F toggles between Search (bright white narrow) and UV (purple wide)
    if (this.flashlightMode === 'normal') {
      // Switch to UV mode
      this.flashlightMode = 'uv';
      this.flashlightOn = true;
      this.flashlight.visible = true;
      this.flashlight.color.setHex(0x7700ff);
      this.flashlight.intensity = 1.2;
      this.flashlight.angle = Math.PI / 5;
      this.flashlight.distance = 20;
      this.flashlight.penumbra = 0.4;
      if (this.flashlightLensMat) {
        this.flashlightLensMat.color.setHex(0xaa66ff);
        this.flashlightLensMat.emissive.setHex(0x7700ff);
        this.flashlightLensMat.emissiveIntensity = 2.0;
      }
      // Volumetric cone turns purple
      if (this.volumetricConeMat) {
        this.volumetricConeMat.color.setHex(0x7700ff);
        this.volumetricConeMat.opacity = 0.025;
      }
    } else {
      // Switch to Search mode (default)
      this.flashlightMode = 'normal';
      this.flashlightOn = true;
      this.flashlight.visible = true;
      this.flashlight.color.setHex(0xfff5e0);
      this.flashlight.intensity = 3.0;
      this.flashlight.angle = Math.PI / 7;
      this.flashlight.distance = 35;
      this.flashlight.penumbra = 0.3;
      if (this.flashlightLensMat) {
        this.flashlightLensMat.color.setHex(0xffeecc);
        this.flashlightLensMat.emissive.setHex(0xffcc88);
        this.flashlightLensMat.emissiveIntensity = 2.0;
      }
      // Volumetric cone back to white
      if (this.volumetricConeMat) {
        this.volumetricConeMat.color.setHex(0xffffff);
        this.volumetricConeMat.opacity = 0.015;
      }
    }
    // Cone always visible when flashlight is on
    if (this.volumetricCone) {
      this.volumetricCone.visible = this.flashlightOn;
    }
  }

  // === FOOTPRINTS ===
  dropFootprint(playerPos) {
    const geo = new THREE.PlaneGeometry(0.15, 0.25);
    const mesh = new THREE.Mesh(geo, this.footprintMaterial);
    mesh.rotation.x = -Math.PI / 2; // lay flat on floor
    // Orient footprint in player's facing direction
    const cam = this.camera.threeCamera;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    mesh.rotation.z = -Math.atan2(dir.x, dir.z);
    mesh.position.set(playerPos.x, 0.02, playerPos.z);
    this.scene.add(mesh);
    this.footprints.push(mesh);
    // Cap at 200 footprints
    if (this.footprints.length > 200) {
      const old = this.footprints.shift();
      this.scene.remove(old);
      old.geometry.dispose();
    }
  }

  // === DOORS ===
  checkDoorProximity(playerPos) {
    this.nearDoor = null;
    for (const door of this.doors) {
      const dist = playerPos.distanceTo(door.position);
      if (dist < 2.5) {
        this.nearDoor = door;
        break;
      }
    }
  }

  toggleDoor(door) {
    door.isOpen = !door.isOpen;
    this.audio.playDoorCreak();

    if (door.isOpen) {
      // Rotate door 90 degrees to open
      if (door.axis === 'z') {
        door.mesh.rotation.y = Math.PI / 2;
      } else {
        door.mesh.rotation.y = Math.PI / 2;
      }
      // Remove collider so player/enemies can pass
      const idx = this.dungeonData.colliders.indexOf(door.collider);
      if (idx !== -1) this.dungeonData.colliders.splice(idx, 1);
      this.player.setColliders(this.dungeonData.colliders);
    } else {
      // Close door
      door.mesh.rotation.y = 0;
      this.dungeonData.colliders.push(door.collider);
      this.player.setColliders(this.dungeonData.colliders);
    }
  }

  // === HIDING ===
  checkHidingSpotProximity(playerPos) {
    this.nearHidingSpot = null;
    if (this.isHiding || !this.dungeonData || !this.dungeonData.hidingSpots) return;
    for (const spot of this.dungeonData.hidingSpots) {
      const dist = playerPos.distanceTo(spot.position);
      if (dist < 1.8) {
        this.nearHidingSpot = spot;
        break;
      }
    }
  }

  enterHiding() {
    this.isHiding = true;
    this.hidingHeartbeatTimer = 0;
    this.audio.playHidingHeartbeat();
    const overlay = document.getElementById('hiding-overlay');
    if (overlay) overlay.style.display = 'flex';
    // Disable movement
    this.player.moveSpeed = 0;
    this.player.sprintSpeed = 0;
  }

  exitHiding() {
    this.isHiding = false;
    const overlay = document.getElementById('hiding-overlay');
    if (overlay) overlay.style.display = 'none';
    // Restore movement
    this.player.moveSpeed = 2.5;
    this.player.sprintSpeed = 4.0;
    this.applySkillEffects(); // re-apply any speed bonuses
    // Brief invincibility on exit
    this.invincibleTimer = 1.0;
  }

  // === MAP ===
  openMap() {
    this.mapOpen = true;
    document.exitPointerLock();
    document.getElementById('map-overlay').style.display = 'flex';
    this.drawFullMap();
  }

  closeMap() {
    this.mapOpen = false;
    document.getElementById('map-overlay').style.display = 'none';
    if (this.running && !this.shopOpen && !this.settingsOpen) {
      this.input.requestPointerLock(this.renderer.domElement);
    }
  }

  // === SETTINGS ===
  openSettings() {
    this.settingsOpen = true;
    document.exitPointerLock();
    document.getElementById('settings-overlay').style.display = 'flex';
    this.updateSettingsContent();
  }

  closeSettings() {
    this.settingsOpen = false;
    document.getElementById('settings-overlay').style.display = 'none';
    if (this.running && !this.shopOpen && !this.mapOpen) {
      this.input.requestPointerLock(this.renderer.domElement);
    }
  }

  updateSettingsContent() {
    const el = document.getElementById('settings-content');
    if (!el) return;
    const langOptions = LANGUAGES.map(l =>
      `<option value="${l.id}" ${l.id === this.lang ? 'selected' : ''}>${l.label}</option>`
    ).join('');
    el.innerHTML = `
      <h3>${this.t('howToPlay')}</h3>
      <div class="help-section">
        <p>${this.t('controls')}</p>
        <p>${this.t('controlsMore')}</p>
        <p>${this.t('controlsInteract')}</p>
      </div>
      <h3>${this.t('language')}</h3>
      <select id="lang-select" class="lang-select">${langOptions}</select>
    `;
    document.getElementById('lang-select')?.addEventListener('change', (e) => {
      this.setLanguage(e.target.value);
    });
  }

  // === DUNGEON GENERATION ===
  generateDungeon(chapter) {
    // Clean up old footprints
    for (const fp of this.footprints) {
      this.scene.remove(fp);
      fp.geometry.dispose();
    }
    this.footprints = [];

    this.dungeonData = this.dungeon.generate(chapter);
    this.player.setColliders(this.dungeonData.colliders);
    this.allMaterials = [...this.dungeonData.materials];
    this.player.position.copy(this.dungeonData.playerSpawn);
    this.doors = this.dungeonData.doors || [];
    this.isHiding = false;

    const biome = this.dungeonData.biome;
    this.scene.fog.color.set(biome.fogColor);
    this.scene.fog.density = biome.fogDensity;
    this.ambientLight.color.set(biome.ambientColor);
    this.ambientLight.intensity = biome.ambientIntensity;

    this.waveManager.setSpawnPoints(this.dungeonData.spawnPoints);
    this.waveManager.setArenaBounds(this.dungeonData.rooms);
  }

  start(fromChapter) {
    this.running = true;
    document.getElementById('hud').classList.add('active');
    this.input.requestPointerLock(this.renderer.domElement);
    this.audio.startAmbientDrone();
    this.clock.start();

    const chapter = fromChapter || 1;
    this.generateDungeon(chapter);
    this.waveManager.startChapter(chapter - 1);
    this.applySkillEffects();
    this.applyEquipmentEffects();
    this.buildElementBar();
    this.saveGame(); // Auto-save at start

    this.loop();
  }

  loop() {
    if (!this.running) return;
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(this.clock.getDelta(), 0.1);
    const elapsed = this.clock.getElapsedTime();
    if (this.gameOver || this.gameWon) return;
    this.playTime += dt;
    this.update(dt, elapsed);
    this.render();
  }

  update(dt, elapsed) {
    const playerPos = this.player.position.clone();

    this.player.update(dt);
    this.camera.update(dt, this.input.isMoving, this.fearLevel);

    // Weapon sway — flashlight arm follows mouse + head bob
    if (this.flashlightArm) {
      const mouse = this.input.peekMouseMovement ? this.input.peekMouseMovement() : { x: 0, y: 0 };
      this.swayX += (mouse.x * 0.0003 - this.swayX) * dt * 8;
      this.swayY += (mouse.y * 0.0002 - this.swayY) * dt * 8;
      this.swayX *= (1 - dt * 5); // decay
      this.swayY *= (1 - dt * 5);
      const bob = this.camera.bobTime || 0;
      this.flashlightArm.position.x = 0.25 + Math.sin(bob) * 0.01 + this.swayX;
      this.flashlightArm.position.y = -0.22 + Math.cos(bob) * 0.008 + this.swayY;
    }

    // Footprints — drop while moving (only visible under UV)
    if (this.input.isMoving && !this.isHiding) {
      this.footprintTimer += dt;
      if (this.footprintTimer >= 1.0) {
        this.footprintTimer = 0;
        this.dropFootprint(playerPos);
      }
    }

    // Update footprint visibility based on flashlight mode
    const uvOn = this.flashlightMode === 'uv';
    if (this.footprintMaterial) {
      this.footprintMaterial.opacity = uvOn ? 0.6 : 0;
      this.footprintMaterial.visible = uvOn;
    }

    // Spatial audio
    const cam = this.camera.threeCamera;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    const upDir = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    this.audio.updateListener(cam.position, fwd, upDir);

    // Mana regen
    this.mana = Math.min(this.maxMana, this.mana + this.manaRegen * dt);

    // iFrames countdown
    if (this.invincibleTimer > 0) this.invincibleTimer -= dt;

    // Candle flicker
    if (this.dungeon) this.dungeon.updateCandles(dt, elapsed);

    // Save shrine proximity check
    this.checkShrineProximity(playerPos);

    // Check door/hiding spot proximity
    this.checkDoorProximity(playerPos);
    this.checkHidingSpotProximity(playerPos);

    // Handle E key interaction (priority: hiding exit > shrine > door > hiding spot)
    if (this.input.consumeInteract()) {
      if (this.isHiding) {
        this.exitHiding();
      } else if (this.nearShrine) {
        this.saveGame();
        this.audio.playCollect();
      } else if (this.nearDoor) {
        this.toggleDoor(this.nearDoor);
      } else if (this.nearHidingSpot) {
        this.enterHiding();
      }
    }

    // Hiding heartbeat loop
    if (this.isHiding) {
      this.hidingHeartbeatTimer += dt;
      if (this.hidingHeartbeatTimer >= 3.2) {
        this.hidingHeartbeatTimer = 0;
        this.audio.playHidingHeartbeat();
      }
    }

    // Combat casting
    if (this.input.mouseDown && this.combat.canCast()) {
      const manaCost = this.combat.getManaCost();
      if (this.mana >= manaCost) {
        this.mana -= manaCost;
        const cameraDir = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
        this.combat.cast(playerPos, cameraDir);
      }
    }

    // Wave manager
    const prevState = this.waveManager.state;
    this.waveManager.update(dt, playerPos);

    const aliveEnemies = this.waveManager.getAliveEnemies();

    // Update enemies with camera data for Weeping Angel behavior
    const camPos = cam.position.clone();
    const camDir = fwd.clone();
    // If hiding, give enemies a fake far-away position
    const enemyTargetPos = this.isHiding ? new THREE.Vector3(9999, 0, 9999) : playerPos;
    for (const enemy of aliveEnemies) {
      // Flashlight interaction — pass mode for light reaction
      enemy.checkFlashlightHit(camPos, camDir, this.flashlightOn, this.flashlightMode);
      enemy.update(dt, enemyTargetPos, camPos, camDir);

      // Check jumpscares
      const distToPlayer = enemy.position.distanceTo(playerPos);
      if (enemy.shouldJumpscare(distToPlayer)) {
        this.triggerJumpscare(enemy);
      }
    }

    this.combat.update(dt, aliveEnemies);
    this.processEnemyDeaths(aliveEnemies);
    this.processEnemyAttacks(aliveEnemies, playerPos);
    this.loot.update(dt, playerPos);
    this.updateFear(dt, aliveEnemies, playerPos);

    // HP regen out of combat
    const effects = this.skillTree.getEffects();
    if (this.fearLevel < 0.1) {
      this.hp = Math.min(this.maxHp, this.hp + (2 + (effects.healRate || 0)) * dt);
    }

    this.handleWaveState(prevState);
    this.updateHUD();
    this.updateMinimap();

    // Footsteps
    if (this.input.isMoving) {
      this.footstepTimer += dt;
      if (this.footstepTimer >= (this.input.sprint ? 0.3 : 0.5)) {
        this.footstepTimer = 0;
        this.audio.playFootstep();
      }
    }

    // Heartbeat
    if (this.fearLevel > 0.4) {
      this.heartbeatTimer += dt;
      if (this.heartbeatTimer >= Math.max(0.4, 1.2 - this.fearLevel)) {
        this.heartbeatTimer = 0;
        this.audio.playHeartbeat(this.fearLevel);
      }
    }

    this.updateEnemyAudio(dt, aliveEnemies, playerPos);
    if (this.postProcessing) this.postProcessing.setFear(this.fearLevel);

    // Jumpscare timer
    if (this.jumpscareTimer > 0) {
      this.jumpscareTimer -= dt;
      if (this.jumpscareTimer <= 0) {
        document.getElementById('jumpscare-overlay').style.display = 'none';
      }
    }

    // Save indicator
    if (this.saveIndicatorTimer > 0) this.saveIndicatorTimer -= dt;

    if (this.hp <= 0) this.triggerGameOver();
  }

  // === SAVE SHRINE PROXIMITY ===
  checkShrineProximity(playerPos) {
    this.nearShrine = false;
    if (!this.dungeonData || !this.dungeonData.saveShrines) return;
    for (const shrine of this.dungeonData.saveShrines) {
      const dist = playerPos.distanceTo(shrine.position);
      if (dist < 3.0) {
        this.nearShrine = true;
        break;
      }
    }
  }

  // === JUMPSCARE ===
  triggerJumpscare(enemy) {
    enemy.triggerJumpscare();
    this.audio.playJumpScare();
    this.jumpscareTimer = 0.8;
    const overlay = document.getElementById('jumpscare-overlay');
    if (overlay) {
      overlay.style.display = 'flex';
    }
    // Shake camera
    if (this.postProcessing) this.postProcessing.triggerPulseFlash();
  }

  processEnemyDeaths() {
    const effects = this.skillTree.getEffects();
    for (const enemy of this.waveManager.enemies) {
      if (!enemy.alive && !enemy._deathProcessed) {
        enemy._deathProcessed = true;
        this.waveManager.onEnemyKilled();

        this.loot.spawnLoot(enemy.position, enemy.lootChance, enemy.xpValue);
        const equipDrop = rollEquipmentDrop(
          this.waveManager.currentChapter + 1, enemy.lootChance
        );
        if (equipDrop) {
          this.equipmentBag.push(equipDrop);
          this.addKillFeed(`[${equipDrop.rarity}] ${equipDrop.name}`);
        }

        this.skillTree.addKarma(Math.round(enemy.xpValue * 0.5));

        if (effects.lifeOnKill) {
          this.hp = Math.min(this.maxHp, this.hp + effects.lifeOnKill);
        }

        this.addKillFeed(enemy.typeDef.name);
        setTimeout(() => enemy.dispose(), 500);
      }
    }
    this.waveManager.enemies = this.waveManager.enemies.filter(
      e => e.alive || !e._deathProcessed || e.mesh.parent
    );
  }

  processEnemyAttacks(enemies, playerPos) {
    const effects = this.skillTree.getEffects();
    const dmgReduction = effects.damageReduction || 0;

    for (const enemy of enemies) {
      if (enemy.canAttack()) {
        const dist = enemy.position.distanceTo(playerPos);
        if (dist < enemy.attackRange + 0.5) {
          const dmg = enemy.performAttack() * (1 - dmgReduction);
          this.takeDamage(dmg);
        } else {
          enemy.state = 'chase';
        }
      }
    }
  }

  updateFear(dt, enemies, playerPos) {
    let closestDist = Infinity;
    for (const enemy of enemies) {
      const dist = enemy.position.distanceTo(playerPos);
      if (dist < closestDist) closestDist = dist;
    }
    if (closestDist < 8) {
      this.fearLevel = Math.min(1, this.fearLevel + (1 - closestDist / 8) * dt * 2);
    } else {
      this.fearLevel = Math.max(0, this.fearLevel - dt * 0.3);
    }
    const fearOverlay = document.getElementById('fear-overlay');
    if (fearOverlay) {
      const v = 50 - this.fearLevel * 20;
      fearOverlay.style.background = `radial-gradient(ellipse at center, transparent ${v}%, rgba(0,0,0,${0.8 + this.fearLevel * 0.15}) 100%)`;
    }
  }

  updateEnemyAudio(dt, enemies, playerPos) {
    let closestDist = Infinity, closestEnemy = null;
    for (const enemy of enemies) {
      const dist = enemy.position.distanceTo(playerPos);
      if (dist < closestDist) { closestDist = dist; closestEnemy = enemy; }
    }
    if (closestDist < 15 && closestEnemy) {
      this.ghostPresenceTimer += dt;
      if (this.ghostPresenceTimer > (closestDist < 5 ? 1.5 : 3.0)) {
        this.ghostPresenceTimer = 0;
        this.audio.playGhostPresence3D(closestEnemy.position, 1 - closestDist / 15);
        if (Math.random() > 0.5 && closestDist < 8) {
          this.audio.playGhostWhisper3D(closestEnemy.position);
        }
      }
    }
  }

  handleWaveState(prevState) {
    const state = this.waveManager.state;
    const chapterOverlay = document.getElementById('chapter-overlay');
    const bossContainer = document.getElementById('boss-hp-container');
    const completeOverlay = document.getElementById('chapter-complete-overlay');

    if (state === 'chapter_intro') {
      const ch = this.waveManager.getChapterData();
      if (ch) {
        chapterOverlay.querySelector('.chapter-number').textContent = `CHAPTER ${ch.id}`;
        chapterOverlay.querySelector('.chapter-title').textContent = ch.title;
        chapterOverlay.querySelector('.chapter-subtitle').textContent = ch.subtitle;
        chapterOverlay.querySelector('.chapter-desc').textContent =
          ch.description + '\n— ' + getBiomeData(getBiomeForChapter(ch.id)).name + ' —';
        chapterOverlay.style.display = 'flex';
      }
    } else if (state === 'boss_intro') {
      chapterOverlay.querySelector('.chapter-number').textContent = 'BOSS';
      chapterOverlay.querySelector('.chapter-title').textContent = '';
      chapterOverlay.querySelector('.chapter-subtitle').textContent = 'Prepare yourself';
      chapterOverlay.querySelector('.chapter-desc').textContent = '';
      chapterOverlay.style.display = 'flex';
    } else {
      chapterOverlay.style.display = 'none';
    }

    if (state === 'shop' && prevState !== 'shop' && !this.shopOpen) {
      this.openShop();
    }

    if (state === 'boss_active') {
      const boss = this.waveManager.getBoss();
      if (boss) {
        bossContainer.style.display = 'block';
        document.getElementById('boss-name').textContent = boss.typeDef.name;
        document.getElementById('boss-hp-fill').style.width = (boss.hp / boss.maxHp * 100) + '%';
      }
    } else {
      bossContainer.style.display = 'none';
    }

    if (state === 'chapter_complete') {
      const info = this.waveManager.getState();
      document.getElementById('chapter-stats').innerHTML =
        `ENEMIES DEFEATED: ${info.totalKills}<br>` +
        `KARMA: ${this.skillTree.karma}<br>` +
        `FRAGMENTS: ${this.loot.getInventory().fragments}`;
      completeOverlay.style.display = 'flex';
      document.exitPointerLock();
      this.saveGame();
    } else {
      completeOverlay.style.display = 'none';
    }

    if (state === 'game_complete' && !this.gameWon) this.triggerWin();
  }

  takeDamage(amount) {
    // iFrame check
    if (this.invincibleTimer > 0) return;

    this.hp = Math.max(0, this.hp - amount);
    this.invincibleTimer = this.invincibleDuration;

    // Red blood flash
    const flash = document.getElementById('damage-flash');
    flash.style.background = 'radial-gradient(ellipse at center, rgba(120,0,0,0.6) 0%, rgba(180,0,0,0.8) 100%)';
    flash.style.opacity = '1';
    setTimeout(() => { flash.style.opacity = '0'; }, 300);

    // Pain gasp
    this.audio.playPainGasp();
  }

  useConsumable(id) {
    const effect = this.loot.useConsumable(id);
    if (!effect) return;
    if (effect.effect === 'heal') this.hp = Math.min(this.maxHp, this.hp + effect.value);
    else if (effect.effect === 'mana') this.mana = Math.min(this.maxMana, this.mana + effect.value);
    else if (effect.effect === 'shield') this.hp = Math.min(this.maxHp + 20, this.hp + effect.value);
    else if (effect.effect === 'speed') {
      this.player.moveSpeed = 5;
      setTimeout(() => { this.player.moveSpeed = 2.5; }, effect.value * 1000);
    }
  }

  applySkillEffects() {
    const effects = this.skillTree.getEffects();
    if (effects.speedBonus) this.player.moveSpeed = 2.5 * (1 + effects.speedBonus);
    if (effects.manaRegenBonus) this.manaRegen = 8 * (1 + effects.manaRegenBonus);
    if (effects.cooldownReduction) {
      for (const id of Object.keys(this.combat.stats)) {
        this.combat.stats[id].cooldownMult = Math.max(0.3,
          this.combat.stats[id].cooldownMult - effects.cooldownReduction);
      }
    }
    if (effects.damageBonus) {
      for (const id of Object.keys(this.combat.stats)) {
        this.combat.stats[id].damage += effects.damageBonus;
      }
    }
    if (effects.unlockAll) {
      for (const id of Object.keys(this.combat.elements)) {
        this.combat.elements[id].unlocked = true;
      }
    }
  }

  applyEquipmentEffects() {
    const stats = getEquipmentStatSummary(this.equipped);
    if (stats.max_hp) this.maxHp = 100 + stats.max_hp;
    if (stats.max_mp) this.maxMana = 100 + stats.max_mp;
    if (stats.hp_regen) this.manaRegen += stats.hp_regen;
    if (stats.all_dmg) {
      for (const id of Object.keys(this.combat.stats)) {
        this.combat.stats[id].damage += stats.all_dmg / 100;
      }
    }
    for (const el of ['fire', 'water', 'earth', 'wind', 'void']) {
      if (stats[el + '_dmg'] && this.combat.stats[el]) {
        this.combat.stats[el].damage += stats[el + '_dmg'] / 100;
      }
      if (stats[el + '_dmg'] && this.combat.stats[el + '_']) {
        this.combat.stats[el + '_'].damage += stats[el + '_dmg'] / 100;
      }
    }
  }

  equipItem(item) {
    const old = this.equipped[item.slot];
    this.equipped[item.slot] = item;
    const idx = this.equipmentBag.indexOf(item);
    if (idx !== -1) this.equipmentBag.splice(idx, 1);
    if (old) this.equipmentBag.push(old);
  }

  // ===== MINIMAP — Grid-based wall rendering =====
  updateMinimap() {
    if (!this.minimapCtx || !this.dungeonData) return;
    const ctx = this.minimapCtx;
    const canvas = this.minimapCanvas;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2);
    ctx.fill();

    const playerPos = this.player.position;
    const grid = this.dungeonData.grid;
    const gridW = this.dungeonData.gridW;
    const gridH = this.dungeonData.gridH;
    const cs = this.dungeon.cellSize;

    // Calculate cell size on minimap — show ~25 cells radius around player
    const viewRadius = 25;
    const cellPx = Math.min(w, h) / (viewRadius * 2);

    ctx.save();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2);
    ctx.clip();

    // Player grid position
    const pgx = playerPos.x / cs;
    const pgz = playerPos.z / cs;

    // Draw grid cells
    const startX = Math.floor(pgx - viewRadius);
    const endX = Math.ceil(pgx + viewRadius);
    const startZ = Math.floor(pgz - viewRadius);
    const endZ = Math.ceil(pgz + viewRadius);

    for (let gz = startZ; gz <= endZ; gz++) {
      for (let gx = startX; gx <= endX; gx++) {
        if (gx < 0 || gx >= gridW || gz < 0 || gz >= gridH) continue;
        const cellType = grid[gz * gridW + gx];
        if (cellType === 0) continue; // wall/void — don't draw

        const sx = (gx - pgx) * cellPx + w / 2;
        const sz = (gz - pgz) * cellPx + h / 2;

        if (cellType === 1) {
          // Room floor
          ctx.fillStyle = 'rgba(40,50,65,0.4)';
        } else {
          // Corridor
          ctx.fillStyle = 'rgba(35,45,55,0.3)';
        }
        ctx.fillRect(sx, sz, cellPx + 0.5, cellPx + 0.5);
      }
    }

    // Draw save shrines
    if (this.dungeonData.saveShrines) {
      for (const shrine of this.dungeonData.saveShrines) {
        const sx = (shrine.position.x / cs - pgx) * cellPx + w / 2;
        const sz = (shrine.position.z / cs - pgz) * cellPx + h / 2;
        ctx.fillStyle = '#ffcc44';
        ctx.beginPath();
        ctx.arc(sx, sz, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw enemies
    const enemies = this.waveManager.getAliveEnemies();
    for (const enemy of enemies) {
      const ex = (enemy.position.x / cs - pgx) * cellPx + w / 2;
      const ez = (enemy.position.z / cs - pgz) * cellPx + h / 2;
      ctx.fillStyle = '#ff3333';
      ctx.beginPath();
      ctx.arc(ex, ez, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player (center dot)
    ctx.fillStyle = '#44ff44';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2);
    ctx.fill();

    // Player direction indicator
    const cam = this.camera.threeCamera;
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    ctx.strokeStyle = '#44ff44';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2, h / 2);
    ctx.lineTo(w / 2 + dir.x * 10, h / 2 + dir.z * 10);
    ctx.stroke();

    ctx.restore();

    // Border
    ctx.strokeStyle = 'rgba(150,160,180,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2 - 1, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Full map rendering
  drawFullMap() {
    const canvas = document.getElementById('fullmap-canvas');
    if (!canvas || !this.dungeonData) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0a0a15';
    ctx.fillRect(0, 0, w, h);

    const rooms = this.dungeonData.rooms;
    if (rooms.length === 0) return;

    // Calculate bounds
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const r of rooms) {
      minX = Math.min(minX, r.x); maxX = Math.max(maxX, r.x + r.w);
      minZ = Math.min(minZ, r.z); maxZ = Math.max(maxZ, r.z + r.h);
    }
    const mapW = maxX - minX;
    const mapH = maxZ - minZ;
    const scale = Math.min((w - 40) / mapW, (h - 40) / mapH);
    const offX = (w - mapW * scale) / 2;
    const offZ = (h - mapH * scale) / 2;

    // Rooms
    for (const room of rooms) {
      const rx = (room.x - minX) * scale + offX;
      const rz = (room.z - minZ) * scale + offZ;
      ctx.fillStyle = 'rgba(50,60,80,0.6)';
      ctx.fillRect(rx, rz, room.w * scale, room.h * scale);
      ctx.strokeStyle = 'rgba(100,120,160,0.8)';
      ctx.strokeRect(rx, rz, room.w * scale, room.h * scale);
    }

    // Save shrines
    if (this.dungeonData.saveShrines) {
      for (const shrine of this.dungeonData.saveShrines) {
        const sx = (shrine.position.x - minX) * scale + offX;
        const sz = (shrine.position.z - minZ) * scale + offZ;
        ctx.fillStyle = '#ffcc44';
        ctx.beginPath();
        ctx.arc(sx, sz, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffcc44';
        ctx.font = '10px monospace';
        ctx.fillText('⛩', sx - 5, sz - 7);
      }
    }

    // Player
    const px = (this.player.position.x - minX) * scale + offX;
    const pz = (this.player.position.z - minZ) * scale + offZ;
    ctx.fillStyle = '#44ff44';
    ctx.beginPath();
    ctx.arc(px, pz, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#44ff44';
    ctx.font = '12px monospace';
    ctx.fillText('YOU', px - 12, pz - 10);
  }

  // ===== UI =====

  buildElementBar() {
    const bar = document.getElementById('element-bar');
    bar.innerHTML = '';
    const elements = [
      { id: 'earth', key: '1', name: 'CHI', color: '#d4a017' },
      { id: 'water', key: '2', name: 'SUI', color: '#4a90d9' },
      { id: 'fire', key: '3', name: 'KA', color: '#e8531e' },
      { id: 'wind', key: '4', name: 'FU', color: '#3dcc5c' },
      { id: 'void_', key: '5', name: 'KU', color: '#8b00c9' },
    ];
    for (const el of elements) {
      const slot = document.createElement('div');
      slot.className = 'element-slot';
      slot.dataset.element = el.id;
      slot.innerHTML = `<div class="cd-overlay"></div>
        <div class="dot" style="background:${el.color}"></div>
        <div class="key">${el.key}</div><div class="name">${el.name}</div>`;
      bar.appendChild(slot);
    }
    this.updateElementBar();
  }

  updateElementBar() {
    const slots = document.querySelectorAll('.element-slot');
    slots.forEach(slot => {
      const id = slot.dataset.element;
      const el = this.combat.elements[id];
      slot.classList.toggle('active', id === this.combat.activeElement);
      slot.classList.toggle('locked', !el.unlocked);
      const cd = this.combat.cooldowns[id];
      const maxCd = el.cooldown * this.combat.stats[id].cooldownMult;
      slot.querySelector('.cd-overlay').style.height = cd > 0 ? (cd / maxCd * 100) + '%' : '0%';
    });
  }

  updateHUD() {
    document.getElementById('hp-fill').style.width = (this.hp / this.maxHp * 100) + '%';
    document.getElementById('mana-fill').style.width = (this.mana / this.maxMana * 100) + '%';
    document.getElementById('fragments-display').textContent =
      `FRAGMENTS: ${this.loot.getInventory().fragments}  |  KARMA: ${this.skillTree.karma}`;
    this.updateElementBar();

    const info = this.waveManager.getState();
    document.getElementById('wave-chapter').textContent =
      `CHAPTER ${info.chapter} — ${info.chapterTitle}`;
    document.getElementById('wave-number').textContent =
      `WAVE ${info.wave} / ${info.totalWaves}`;
    document.getElementById('enemies-remaining').textContent =
      info.enemiesRemaining > 0 ? `ENEMIES: ${info.enemiesRemaining}` : '';

    // Quest tracker — i18n enhanced objectives
    const qt = document.getElementById('quest-text');
    if (qt) {
      const s = this.waveManager.state;
      if (s === 'wave_active') {
        qt.textContent = this.t('surviveWave', {
          wave: info.wave, total: info.totalWaves, remaining: info.enemiesRemaining
        });
      } else if (s === 'boss_active') {
        const boss = this.waveManager.getBoss();
        qt.textContent = this.t('defeatBossName', { name: boss ? boss.typeDef.name : 'Boss' });
      } else if (s === 'shop') {
        qt.textContent = this.t('visitShop');
      } else if (s === 'chapter_intro') {
        const biomeWings = { moss: 'wingNorth', fire: 'wingEast', void: 'wingWest' };
        const wingKey = biomeWings[this.dungeonData?.biomeId] || 'wingNorth';
        qt.textContent = this.t('findExit', { wing: this.t(wingKey) });
      } else {
        qt.textContent = this.t('exploreTemple');
      }
    }

    // Pulse/controls indicator
    const indicator = document.getElementById('pulse-indicator');
    const modeLabel = this.flashlightMode === 'normal' ? this.t('normal') : this.t('uv');
    indicator.textContent = `F — ${this.t('lightMode')} [${modeLabel}]  |  ${this.t('heal')}  |  ${this.t('manaKey')}`;

    // iFrame indicator
    if (this.invincibleTimer > 0) {
      indicator.textContent += `  |  ${this.t('invincible')}`;
    }

    // Save indicator
    const saveEl = document.getElementById('save-indicator');
    if (saveEl) {
      saveEl.style.opacity = this.saveIndicatorTimer > 0 ? '1' : '0';
      saveEl.textContent = this.t('saved');
    }

    // Interaction prompt (contextual, i18n)
    const interactEl = document.getElementById('interaction-prompt');
    if (interactEl) {
      if (this.isHiding) {
        interactEl.style.display = 'block';
        interactEl.textContent = this.t('exitHiding');
      } else if (this.nearShrine) {
        interactEl.style.display = 'block';
        interactEl.textContent = this.t('saveShrine');
      } else if (this.nearDoor) {
        interactEl.style.display = 'block';
        interactEl.textContent = this.nearDoor.isOpen ? this.t('closeDoor') : this.t('openDoor');
      } else if (this.nearHidingSpot) {
        interactEl.style.display = 'block';
        interactEl.textContent = this.t('hide');
      } else {
        interactEl.style.display = 'none';
      }
    }
  }

  addKillFeed(text) {
    const feed = document.getElementById('kill-feed');
    const entry = document.createElement('div');
    entry.className = 'kill-entry';
    entry.textContent = `+ ${text}`;
    feed.prepend(entry);
    setTimeout(() => { entry.style.opacity = '0'; }, 2000);
    setTimeout(() => { entry.remove(); }, 2500);
    while (feed.children.length > 6) feed.removeChild(feed.lastChild);
  }

  // ===== SHOP =====

  openShop() {
    this.shopOpen = true;
    document.exitPointerLock();
    document.getElementById('shop-overlay').style.display = 'flex';
    this.refreshShop();
  }

  refreshShop() {
    const inv = this.loot.getInventory();
    document.getElementById('shop-fragments').textContent =
      `SPIRIT FRAGMENTS: ${inv.fragments}  |  KARMA: ${this.skillTree.karma}`;

    const upgradesDiv = document.getElementById('shop-upgrades');
    upgradesDiv.innerHTML = '';
    for (const up of getUpgrades()) {
      const affordable = canAffordUpgrade(up, inv);
      const item = document.createElement('div');
      item.className = 'shop-item' + (affordable ? '' : ' disabled');
      const artReq = up.artifact ? ` + ${up.artCount}x ${up.artifact.replace('_', ' ')}` : '';
      item.innerHTML = `<div class="item-info"><div class="item-name">${up.label}</div>
        <div class="item-desc">${up.element} — ${up.stat === 'unlock' ? 'Unlock element' : up.stat + ' +' + Math.abs(up.increment * 100).toFixed(0) + '%'}</div></div>
        <div class="item-cost">${up.cost}F${artReq}</div>`;
      item.addEventListener('click', () => {
        if (canAffordUpgrade(up, inv)) {
          applyUpgrade(up, inv, this.combat);
          this.refreshShop();
          this.buildElementBar();
        }
      });
      upgradesDiv.appendChild(item);
    }

    const consDiv = document.getElementById('shop-consumables');
    consDiv.innerHTML = '';
    for (const c of this.loot.getConsumables()) {
      const affordable = inv.fragments >= c.cost;
      const item = document.createElement('div');
      item.className = 'shop-item' + (affordable ? '' : ' disabled');
      item.innerHTML = `<div class="item-info"><div class="item-name">${c.name} (${inv.consumables[c.id] || 0})</div>
        <div class="item-desc">${c.description}</div></div><div class="item-cost">${c.cost}F</div>`;
      item.addEventListener('click', () => {
        if (this.loot.buyConsumable(c.id)) this.refreshShop();
      });
      consDiv.appendChild(item);
    }

    const skillsDiv = document.getElementById('shop-skills');
    if (skillsDiv) {
      skillsDiv.innerHTML = '';
      for (const skill of this.skillTree.getSkills()) {
        const owned = this.skillTree.has(skill.id);
        const canBuy = this.skillTree.canUnlock(skill.id);
        const item = document.createElement('div');
        item.className = 'shop-item' + (owned ? ' disabled' : canBuy ? '' : ' disabled');
        item.innerHTML = `<div class="item-info"><div class="item-name">${skill.name}${owned ? ' [OWNED]' : ''}</div>
          <div class="item-desc">[${skill.branch}] ${skill.description}</div></div>
          <div class="item-cost">${skill.cost} Karma</div>`;
        if (!owned) {
          item.addEventListener('click', () => {
            if (this.skillTree.unlock(skill.id)) {
              this.applySkillEffects();
              this.refreshShop();
            }
          });
        }
        skillsDiv.appendChild(item);
      }
    }

    const equipDiv = document.getElementById('shop-equipment');
    if (equipDiv) {
      equipDiv.innerHTML = '';
      for (const slot of getSlots()) {
        const eq = this.equipped[slot];
        const item = document.createElement('div');
        item.className = 'shop-item';
        if (eq) {
          item.innerHTML = `<div class="item-info"><div class="item-name" style="color:${getRarityColor(eq.rarity)}">[${slot.toUpperCase()}] ${eq.name}</div>
            <div class="item-desc">${eq.stats.map(s => s.label).join(', ')}</div></div>
            <div class="item-cost">Equipped</div>`;
        } else {
          item.innerHTML = `<div class="item-info"><div class="item-name">[${slot.toUpperCase()}] Empty</div>
            <div class="item-desc">No equipment</div></div><div class="item-cost">—</div>`;
        }
        equipDiv.appendChild(item);
      }
      for (const eq of this.equipmentBag) {
        const item = document.createElement('div');
        item.className = 'shop-item';
        item.innerHTML = `<div class="item-info"><div class="item-name" style="color:${getRarityColor(eq.rarity)}">${eq.name} (${eq.slot})</div>
          <div class="item-desc">${eq.stats.map(s => s.label).join(', ')}</div></div>
          <div class="item-cost" style="cursor:pointer;color:#aaa">EQUIP</div>`;
        item.addEventListener('click', () => {
          this.equipItem(eq);
          this.applyEquipmentEffects();
          this.refreshShop();
        });
        equipDiv.appendChild(item);
      }
    }
  }

  closeShop() {
    this.shopOpen = false;
    document.getElementById('shop-overlay').style.display = 'none';
    this.waveManager.closeShop();
    this.input.requestPointerLock(this.renderer.domElement);
  }

  advanceChapter() {
    document.getElementById('chapter-complete-overlay').style.display = 'none';
    this.waveManager.advanceChapter();

    if (this.waveManager.state !== 'game_complete') {
      const chapter = this.waveManager.currentChapter + 1;
      this.generateDungeon(chapter);
      this.input.requestPointerLock(this.renderer.domElement);
    }
  }

  triggerGameOver() {
    this.gameOver = true;

    // === VIOLENT DEATH JUMPSCARE SEQUENCE ===

    // 1. Play bone crunch + scream
    this.audio.playDeathCrunch();

    // 2. Camera shake (0.5 seconds)
    const cam = this.camera.threeCamera;
    const origQ = cam.quaternion.clone();
    let shakeTime = 0;
    const shakeInterval = setInterval(() => {
      shakeTime += 16;
      if (shakeTime > 500) {
        clearInterval(shakeInterval);
        cam.quaternion.copy(origQ);
        return;
      }
      const intensity = 0.08 * (1 - shakeTime / 500);
      cam.quaternion.copy(origQ);
      cam.rotateX((Math.random() - 0.5) * intensity);
      cam.rotateY((Math.random() - 0.5) * intensity);
      cam.rotateZ((Math.random() - 0.5) * intensity * 0.5);
    }, 16);

    // 3. Show jumpscare overlay with zoom effect
    const overlay = document.getElementById('jumpscare-overlay');
    if (overlay) {
      overlay.style.display = 'flex';
      const scareText = overlay.querySelector('.scare-text');
      if (scareText) {
        scareText.style.transform = 'scale(3)';
        scareText.style.transition = 'transform 0.5s ease-out';
        setTimeout(() => { scareText.style.transform = 'scale(1)'; }, 50);
      }
    }

    // 4. After 1.5s, show game over screen
    setTimeout(() => {
      if (overlay) overlay.style.display = 'none';
      document.getElementById('game-over').style.display = 'flex';
      document.getElementById('hud').classList.remove('active');
      document.exitPointerLock();
    }, 1500);
  }

  respawnFromSave() {
    document.getElementById('game-over').style.display = 'none';
    this.gameOver = false;
    this.hp = this.maxHp;
    this.mana = this.maxMana;
    this.fearLevel = 0;
    this.invincibleTimer = 2.0; // 2s grace period

    // Try to load last save
    const chapter = this.loadSave();
    if (chapter) {
      this.generateDungeon(chapter);
      this.waveManager.startChapter(chapter - 1);
    } else {
      // No save — restart
      this.generateDungeon(1);
      this.waveManager.startChapter(0);
    }

    document.getElementById('hud').classList.add('active');
    this.input.requestPointerLock(this.renderer.domElement);
    this.applySkillEffects();
    this.applyEquipmentEffects();
  }

  triggerWin() {
    this.gameWon = true;
    document.getElementById('win-screen').style.display = 'flex';
    document.getElementById('hud').classList.remove('active');
    document.exitPointerLock();
    this.waveManager.clearEnemies();
    SaveSystem.deleteSave();
  }

  render() {
    if (this.postProcessing) this.postProcessing.render();
    else this.renderer.render(this.scene, this.camera.threeCamera);
  }
}
