import * as THREE from 'three';
import { Renderer } from '../engine/Renderer.js';
import { Camera } from '../engine/Camera.js';
import { InputManager } from '../engine/InputManager.js';
import { PlayerController } from '../engine/PlayerController.js';
import { EcholocationSystem } from '../engine/EcholocationSystem.js';
import { ProceduralDungeon, getBiomeForChapter, getBiomeData } from './ProceduralDungeon.js';
import { AudioManager } from '../audio/AudioManager.js';
import { PostProcessing } from './PostProcessing.js';
import { updateEchoMaterials } from '../shaders/echolocation.js';
import { Combat } from './Combat.js';
import { WaveManager } from './WaveManager.js';
import { LootSystem } from './Loot.js';
import { getUpgrades, canAffordUpgrade, applyUpgrade } from './Loot.js';
import { SkillTree } from './SkillTree.js';
import { rollEquipmentDrop, getEquipmentStatSummary, getRarityColor, getSlots } from './Equipment.js';
import { SaveSystem } from './SaveSystem.js';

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
    this.playTime = 0;

    // Equipment
    this.equipped = { weapon: null, amulet: null, ring: null };
    this.equipmentBag = [];

    // Timers
    this.footstepTimer = 0;
    this.heartbeatTimer = 0;
    this.ghostPresenceTimer = 0;
    this.saveIndicatorTimer = 0;

    this.allMaterials = [];
    this.ambientLight = null;
    this.flashlight = null;
  }

  async init() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
    this.scene.fog = new THREE.FogExp2(0x000000, 0.01);

    this.renderer = new Renderer();
    this.camera = new Camera();
    this.input = new InputManager();
    this.player = new PlayerController(this.camera, this.input);
    this.echolocation = new EcholocationSystem(this.scene);

    this.audio = new AudioManager();
    await this.audio.init();

    this.combat = new Combat(this.scene);
    this.waveManager = new WaveManager(this.scene);
    this.loot = new LootSystem(this.scene);
    this.skillTree = new SkillTree();
    this.dungeon = new ProceduralDungeon(this.scene);

    // Ambient light
    this.ambientLight = new THREE.AmbientLight(0x1a1a2a, 0.7);
    this.scene.add(this.ambientLight);

    // Flashlight
    this.flashlight = new THREE.SpotLight(0xffffff, 5.0, 35, Math.PI / 4, 0.4, 1.5);
    this.flashlight.position.set(0, 0, 0);
    this.flashlight.target = new THREE.Object3D();
    this.camera.threeCamera.add(this.flashlight);
    this.camera.threeCamera.add(this.flashlight.target);
    this.flashlight.target.position.set(0, 0, -1);
    this.scene.add(this.camera.threeCamera);

    // Post processing
    this.postProcessing = new PostProcessing(
      this.renderer.threeRenderer, this.scene, this.camera.threeCamera
    );

    this.buildElementBar();
    this.setupKeyBindings();
    this.setupUIEvents();

    this.renderer.domElement.addEventListener('click', () => {
      if (this.running && !this.gameOver && !this.gameWon && !this.shopOpen) {
        this.input.requestPointerLock(this.renderer.domElement);
      }
    });

    // Check for save data
    if (SaveSystem.hasSave()) {
      this.showContinuePrompt();
    }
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
    SaveSystem.save({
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
    });
    this.saveIndicatorTimer = 2;
  }

  setupKeyBindings() {
    window.addEventListener('keydown', (e) => {
      if (this.gameOver || this.gameWon) return;
      if (this.shopOpen) {
        if (e.key === 'Tab' || e.key === 'Escape') { e.preventDefault(); this.closeShop(); }
        return;
      }

      if (e.key >= '1' && e.key <= '5') {
        if (this.combat.selectElement(e.key)) this.updateElementBar();
      }
      if (e.key === 'q' || e.key === 'Q') this.useConsumable('health_charm');
      if (e.key === 'r' || e.key === 'R') this.useConsumable('mana_incense');

      if (e.key === 'k' || e.key === 'K') {
        if (this.shopOpen) { this.closeShop(); }
        else { this.openShop(); }
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        if (this.waveManager.state === 'shop') this.openShop();
      }
    });
  }

  setupUIEvents() {
    document.getElementById('shop-close')?.addEventListener('click', () => this.closeShop());
    document.getElementById('next-chapter-btn')?.addEventListener('click', () => this.advanceChapter());
  }

  generateDungeon(chapter) {
    const dungeonData = this.dungeon.generate(chapter);
    this.player.setColliders(dungeonData.colliders);
    this.allMaterials = [...dungeonData.materials];
    this.player.position.copy(dungeonData.playerSpawn);

    // Apply biome atmosphere
    const biome = dungeonData.biome;
    this.scene.fog.color.set(biome.fogColor);
    this.scene.fog.density = biome.fogDensity;
    this.ambientLight.color.set(biome.ambientColor);
    this.ambientLight.intensity = biome.ambientIntensity;

    // Set wave manager spawn points from dungeon rooms
    this.waveManager.setSpawnPoints(dungeonData.spawnPoints);
    this.waveManager.setArenaBounds(dungeonData.rooms);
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

    // Spatial audio
    const cam = this.camera.threeCamera;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
    const upDir = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    this.audio.updateListener(cam.position, fwd, upDir);

    // Mana regen
    this.mana = Math.min(this.maxMana, this.mana + this.manaRegen * dt);

    // Echolocation
    if (this.input.consumePulse() && this.echolocation.canPulse()) {
      if (this.echolocation.emitPulse(playerPos.clone())) {
        this.audio.playPulse();
        this.postProcessing.triggerPulseFlash();
      }
    }
    this.echolocation.update(dt);
    updateEchoMaterials(this.allMaterials, this.echolocation.getPulseData(), elapsed);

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

    // Save indicator
    if (this.saveIndicatorTimer > 0) this.saveIndicatorTimer -= dt;

    if (this.hp <= 0) this.triggerGameOver();
  }

  processEnemyDeaths() {
    const effects = this.skillTree.getEffects();
    for (const enemy of this.waveManager.enemies) {
      if (!enemy.alive && !enemy._deathProcessed) {
        enemy._deathProcessed = true;
        this.waveManager.onEnemyKilled();

        // Loot & equipment drops
        this.loot.spawnLoot(enemy.position, enemy.lootChance, enemy.xpValue);
        const equipDrop = rollEquipmentDrop(
          this.waveManager.currentChapter + 1, enemy.lootChance
        );
        if (equipDrop) {
          this.equipmentBag.push(equipDrop);
          this.addKillFeed(`[${equipDrop.rarity}] ${equipDrop.name}`);
        }

        // Karma from kills
        this.skillTree.addKarma(Math.round(enemy.xpValue * 0.5));

        // Life on kill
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

    // Chapter intro
    if (state === 'chapter_intro') {
      const ch = this.waveManager.getChapterData();
      if (ch) {
        chapterOverlay.querySelector('.chapter-number').textContent = `CHAPTER ${ch.id}`;
        chapterOverlay.querySelector('.chapter-title').textContent = ch.title;
        chapterOverlay.querySelector('.chapter-subtitle').textContent = ch.subtitle;
        chapterOverlay.querySelector('.chapter-desc').textContent = ch.description;
        // Show biome name
        const biomeId = getBiomeForChapter(ch.id);
        const biome = getBiomeData(biomeId);
        chapterOverlay.querySelector('.chapter-desc').textContent =
          ch.description + '\n— ' + biome.name + ' —';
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

    // Shop auto-open
    if (state === 'shop' && prevState !== 'shop' && !this.shopOpen) {
      this.openShop();
    }

    // Boss HP bar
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

    // Chapter complete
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
    this.hp = Math.max(0, this.hp - amount);
    const flash = document.getElementById('damage-flash');
    flash.style.background = 'rgba(80,0,0,0.5)';
    setTimeout(() => { flash.style.background = 'rgba(80,0,0,0)'; }, 200);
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
    // Remove from bag
    const idx = this.equipmentBag.indexOf(item);
    if (idx !== -1) this.equipmentBag.splice(idx, 1);
    // Put old back in bag
    if (old) this.equipmentBag.push(old);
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

    const indicator = document.getElementById('pulse-indicator');
    if (this.echolocation.canPulse()) {
      indicator.textContent = 'SPACE - PULSE  |  Q - HEAL  |  R - MANA';
    } else {
      const pct = Math.round(this.echolocation.getCooldownPercent() * 100);
      indicator.textContent = `RECHARGING ${100 - pct}%`;
    }

    // Save indicator
    const saveEl = document.getElementById('save-indicator');
    if (saveEl) {
      saveEl.style.opacity = this.saveIndicatorTimer > 0 ? '1' : '0';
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

    // Upgrades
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

    // Consumables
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

    // Skills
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

    // Equipment
    const equipDiv = document.getElementById('shop-equipment');
    if (equipDiv) {
      equipDiv.innerHTML = '';
      // Currently equipped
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
      // Bag items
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
    this.waveManager.clearEnemies();
    SaveSystem.deleteSave();
  }

  render() {
    if (this.postProcessing) this.postProcessing.render();
    else this.renderer.render(this.scene, this.camera.threeCamera);
  }
}
