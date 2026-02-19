import * as THREE from 'three';
import { createDungeonMaterial } from '../shaders/echolocation.js';

// ===== BIOME DEFINITIONS =====
const BIOMES = {
  moss: {
    name: 'Mossy Stone', wallColor: 0x4a6a4a, floorColor: 0x3a5a3a,
    ceilingColor: 0x2a4a2a, propColor: 0x5a7a5a, accentColor: 0x6a8a4a,
    fogColor: 0x0a150a, fogDensity: 0.012, ambientColor: 0x0a150a, ambientIntensity: 0.65,
    candleColor: 0xffaa44, candleIntensity: 1.5,
  },
  fire: {
    name: 'Burning Temple', wallColor: 0x6a3020, floorColor: 0x4a2515,
    ceilingColor: 0x3a1a0a, propColor: 0x8a4530, accentColor: 0xaa5520,
    fogColor: 0x150500, fogDensity: 0.01, ambientColor: 0x150a05, ambientIntensity: 0.7,
    candleColor: 0xff5500, candleIntensity: 2.0,
  },
  void: {
    name: 'The Void', wallColor: 0x2a1a4a, floorColor: 0x1a0a3a,
    ceilingColor: 0x100a2a, propColor: 0x3a2a5a, accentColor: 0x5a3a8a,
    fogColor: 0x050010, fogDensity: 0.008, ambientColor: 0x0a0515, ambientIntensity: 0.6,
    candleColor: 0x8844ff, candleIntensity: 1.8,
  },
};

export function getBiomeForChapter(chapter) {
  if (chapter <= 3) return 'moss';
  if (chapter <= 6) return 'fire';
  return 'void';
}

export function getBiomeData(biomeId) {
  return BIOMES[biomeId] || BIOMES.moss;
}

// ===== BSP DUNGEON GENERATION =====

class BSPNode {
  constructor(x, z, w, h) {
    this.x = x; this.z = z; this.w = w; this.h = h;
    this.left = null; this.right = null;
    this.room = null;
  }

  split(depth, maxDepth, minSize) {
    if (depth >= maxDepth || this.w < minSize * 2 || this.h < minSize * 2) {
      this.createRoom(minSize);
      return;
    }

    const splitH = this.w > this.h ? false : this.h > this.w ? true : Math.random() > 0.5;

    if (splitH) {
      const split = this.z + minSize + Math.floor(Math.random() * (this.h - minSize * 2));
      this.left = new BSPNode(this.x, this.z, this.w, split - this.z);
      this.right = new BSPNode(this.x, split, this.w, this.z + this.h - split);
    } else {
      const split = this.x + minSize + Math.floor(Math.random() * (this.w - minSize * 2));
      this.left = new BSPNode(this.x, this.z, split - this.x, this.h);
      this.right = new BSPNode(split, this.z, this.x + this.w - split, this.h);
    }

    this.left.split(depth + 1, maxDepth, minSize);
    this.right.split(depth + 1, maxDepth, minSize);
  }

  createRoom(minSize) {
    const padW = Math.max(1, Math.floor((this.w - minSize) * 0.3));
    const padH = Math.max(1, Math.floor((this.h - minSize) * 0.3));
    const rw = minSize + Math.floor(Math.random() * padW);
    const rh = minSize + Math.floor(Math.random() * padH);
    const rx = this.x + Math.floor(Math.random() * Math.max(1, this.w - rw));
    const rz = this.z + Math.floor(Math.random() * Math.max(1, this.h - rh));
    this.room = { x: rx, z: rz, w: rw, h: rh };
  }

  getLeaves() {
    if (!this.left && !this.right) return [this];
    let leaves = [];
    if (this.left) leaves = leaves.concat(this.left.getLeaves());
    if (this.right) leaves = leaves.concat(this.right.getLeaves());
    return leaves;
  }

  getRoom() {
    if (this.room) return this.room;
    if (this.left) { const r = this.left.getRoom(); if (r) return r; }
    if (this.right) { const r = this.right.getRoom(); if (r) return r; }
    return null;
  }
}

function connectBSP(node, grid, gridW) {
  if (!node.left || !node.right) return;
  connectBSP(node.left, grid, gridW);
  connectBSP(node.right, grid, gridW);

  const roomA = node.left.getRoom();
  const roomB = node.right.getRoom();
  if (!roomA || !roomB) return;

  const ax = Math.floor(roomA.x + roomA.w / 2);
  const az = Math.floor(roomA.z + roomA.h / 2);
  const bx = Math.floor(roomB.x + roomB.w / 2);
  const bz = Math.floor(roomB.z + roomB.h / 2);

  const corridorWidth = 2;
  if (Math.random() > 0.5) {
    carveHCorridor(grid, gridW, ax, bx, az, corridorWidth);
    carveVCorridor(grid, gridW, bx, az, bz, corridorWidth);
  } else {
    carveVCorridor(grid, gridW, ax, az, bz, corridorWidth);
    carveHCorridor(grid, gridW, ax, bx, bz, corridorWidth);
  }
}

function carveHCorridor(grid, gridW, x1, x2, z, width) {
  const minX = Math.min(x1, x2);
  const maxX = Math.max(x1, x2);
  for (let x = minX; x <= maxX; x++) {
    for (let dz = 0; dz < width; dz++) {
      const idx = (z + dz) * gridW + x;
      if (idx >= 0 && idx < grid.length) grid[idx] = 2;
    }
  }
}

function carveVCorridor(grid, gridW, x, z1, z2, width) {
  const minZ = Math.min(z1, z2);
  const maxZ = Math.max(z1, z2);
  for (let z = minZ; z <= maxZ; z++) {
    for (let dx = 0; dx < width; dx++) {
      const idx = z * gridW + (x + dx);
      if (idx >= 0 && idx < grid.length) grid[idx] = 2;
    }
  }
}

// ===== ROOM TYPES =====
const ROOM_TYPES = ['tatami', 'corridor', 'storage'];

function assignRoomType() {
  return ROOM_TYPES[Math.floor(Math.random() * ROOM_TYPES.length)];
}

// ===== PROP DEFINITIONS =====

function createJizoStatue(scene, x, z, mat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.8, 6), mat);
  body.position.y = 0.4;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), mat);
  head.position.y = 0.95;
  g.add(head);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.15, 6), mat);
  hat.position.y = 1.15;
  g.add(hat);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createBrokenShrine(scene, x, z, mat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.3, 0.8), mat);
  base.position.y = 0.15;
  g.add(base);
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 0.6), mat);
  top.position.y = 0.55;
  top.rotation.z = 0.1;
  g.add(top);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 0.9), mat);
  roof.position.y = 0.85;
  roof.rotation.z = -0.05;
  g.add(roof);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createDebris(scene, x, z, mat) {
  const g = new THREE.Group();
  for (let i = 0; i < 4 + Math.floor(Math.random() * 4); i++) {
    const s = 0.1 + Math.random() * 0.2;
    const piece = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.6, s * 0.8), mat);
    piece.position.set((Math.random() - 0.5) * 1.2, s * 0.3, (Math.random() - 0.5) * 1.2);
    piece.rotation.set(Math.random(), Math.random(), Math.random());
    g.add(piece);
  }
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createSkeleton(scene, x, z, mat) {
  const g = new THREE.Group();
  const ribcage = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.6), mat);
  ribcage.position.set(0, 0.15, 0);
  ribcage.rotation.z = 0.3;
  g.add(ribcage);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.12, 5, 5), mat);
  skull.position.set(0.25, 0.2, 0);
  g.add(skull);
  for (let i = 0; i < 3; i++) {
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 4), mat);
    bone.position.set((Math.random() - 0.5) * 0.6, 0.05, (Math.random() - 0.5) * 0.4);
    bone.rotation.z = Math.random() * Math.PI;
    g.add(bone);
  }
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createLantern(scene, x, z, mat, accentMat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.3, 6), mat);
  base.position.y = 0.15;
  g.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 6), mat);
  post.position.y = 0.8;
  g.add(post);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), accentMat);
  lamp.position.y = 1.45;
  g.add(lamp);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.2, 4), mat);
  roof.position.y = 1.72;
  roof.rotation.y = Math.PI / 4;
  g.add(roof);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

// === NEW PROPS ===

function createBrokenVase(scene, x, z, mat) {
  const g = new THREE.Group();
  // Bulb bottom using lathe-like shape (cylinder + sphere)
  const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 4, 0, Math.PI * 2, 0, Math.PI * 0.6), mat);
  bottom.position.y = 0.12;
  g.add(bottom);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.15, 0.25, 6), mat);
  neck.position.y = 0.35;
  g.add(neck);
  // Broken top — jagged edge (tilted small boxes)
  for (let i = 0; i < 4; i++) {
    const shard = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.03), mat);
    const angle = (i / 4) * Math.PI * 2;
    shard.position.set(Math.cos(angle) * 0.07, 0.5, Math.sin(angle) * 0.07);
    shard.rotation.z = (Math.random() - 0.5) * 0.5;
    g.add(shard);
  }
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createHangingScroll(scene, x, z, wallMat) {
  const g = new THREE.Group();
  const scrollMat = new THREE.MeshStandardMaterial({
    color: 0x2a2015, roughness: 0.95, metalness: 0.0,
    emissive: 0x0a0805, emissiveIntensity: 0.2,
    side: THREE.DoubleSide,
  });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.8), scrollMat);
  paper.position.y = 2.2;
  g.add(paper);
  // Wooden rods top and bottom
  const rodMat = new THREE.MeshStandardMaterial({ color: 0x5a4a30, roughness: 0.8 });
  const topRod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 4), rodMat);
  topRod.rotation.z = Math.PI / 2;
  topRod.position.y = 2.6;
  g.add(topRod);
  const botRod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 4), rodMat);
  botRod.rotation.z = Math.PI / 2;
  botRod.position.y = 1.8;
  g.add(botRod);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createOldTV(scene, x, z, mat) {
  const g = new THREE.Group();
  // TV body
  const tvMat = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.7, metalness: 0.3 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.45, 0.4), tvMat);
  body.position.y = 0.45;
  g.add(body);
  // Screen — flickering static
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x222233, emissive: 0x334455, emissiveIntensity: 0.8,
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.35), screenMat);
  screen.position.set(0, 0.47, -0.21);
  g.add(screen);
  // Antenna rods
  for (const side of [-1, 1]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.005, 0.4, 3), tvMat);
    ant.position.set(side * 0.15, 0.85, 0.1);
    ant.rotation.z = side * 0.4;
    g.add(ant);
  }
  // Stand
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 0.35), mat);
  stand.position.y = 0.15;
  g.add(stand);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createScatteredPapers(scene, x, z) {
  const g = new THREE.Group();
  const paperMat = new THREE.MeshStandardMaterial({
    color: 0xddddcc, roughness: 0.95, metalness: 0.0, side: THREE.DoubleSide,
  });
  const count = 4 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.25), paperMat);
    paper.position.set(
      (Math.random() - 0.5) * 1.0,
      0.02,
      (Math.random() - 0.5) * 1.0
    );
    paper.rotation.x = -Math.PI / 2;
    paper.rotation.z = Math.random() * Math.PI;
    g.add(paper);
  }
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createWoodenCrate(scene, x, z, mat) {
  const g = new THREE.Group();
  const crateMat = new THREE.MeshStandardMaterial({ color: 0x6a5030, roughness: 0.9, metalness: 0.0 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.6), crateMat);
  body.position.y = 0.25;
  body.castShadow = true;
  g.add(body);
  // Cross planks
  const plankMat = new THREE.MeshStandardMaterial({ color: 0x5a4020, roughness: 0.95 });
  const plankH = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.06), plankMat);
  plankH.position.set(0, 0.25, -0.31);
  g.add(plankH);
  const plankV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.06), plankMat);
  plankV.position.set(0, 0.25, -0.31);
  g.add(plankV);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

function createBarrel(scene, x, z, mat) {
  const g = new THREE.Group();
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x5a4530, roughness: 0.85, metalness: 0.05 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.7, 8), barrelMat);
  body.position.y = 0.35;
  body.castShadow = true;
  g.add(body);
  // Metal band rings
  const bandMat = new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.6, roughness: 0.4 });
  for (const h of [0.15, 0.35, 0.55]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.012, 4, 12), bandMat);
    band.position.y = h;
    band.rotation.x = Math.PI / 2;
    g.add(band);
  }
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

// Save shrine (glowing statue with light)
function createSaveShrine(scene, x, z) {
  const g = new THREE.Group();
  g.userData.isSaveShrine = true;

  const shrineMat = new THREE.MeshStandardMaterial({
    color: 0xddcc88, roughness: 0.4, metalness: 0.3,
    emissive: 0xffcc44, emissiveIntensity: 0.8,
  });

  // Base pedestal
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 0.3, 8), shrineMat);
  base.position.y = 0.15;
  g.add(base);
  // Main statue body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.2, 6), shrineMat);
  body.position.y = 0.9;
  g.add(body);
  // Head (Buddha-like)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), shrineMat);
  head.position.y = 1.6;
  g.add(head);
  // Halo ring
  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xffdd66, emissive: 0xffaa00, emissiveIntensity: 2.0,
    transparent: true, opacity: 0.6,
  });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.03, 8, 24), haloMat);
  halo.position.y = 1.7;
  g.add(halo);

  // Save shrine light
  const shrineLight = new THREE.PointLight(0xffcc44, 3.0, 12, 1.5);
  shrineLight.position.y = 1.5;
  g.add(shrineLight);

  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

// ===== MAIN DUNGEON CLASS =====

export class ProceduralDungeon {
  constructor(scene) {
    this.scene = scene;
    this.meshes = [];
    this.colliders = [];
    this.materials = [];
    this.rooms = [];
    this.spawnPoints = [];
    this.playerSpawn = new THREE.Vector3(0, 1.6, 0);
    this.cellSize = 2;
    this.candleLights = []; // for flicker updates
    this.saveShrines = []; // save shrine positions
    this.doors = []; // interactive doors
    this.hidingSpots = []; // closets/baskets for hiding
  }

  clear() {
    for (const m of this.meshes) {
      this.scene.remove(m);
      m.traverse(c => {
        if (c.geometry) c.geometry.dispose();
        if (c.material && c.material.dispose) c.material.dispose();
      });
    }
    // Remove candle lights
    for (const cl of this.candleLights) {
      this.scene.remove(cl);
    }
    this.meshes = [];
    this.colliders = [];
    this.materials = [];
    this.rooms = [];
    this.spawnPoints = [];
    this.candleLights = [];
    this.saveShrines = [];
    this.doors = [];
    this.hidingSpots = [];
  }

  generate(chapter, seed) {
    this.clear();

    const biomeId = getBiomeForChapter(chapter);
    const biome = BIOMES[biomeId];

    // Dungeon size scales with chapter
    let gridW, gridH, maxDepth;
    if (chapter <= 3) { gridW = 40; gridH = 40; maxDepth = 4; }
    else if (chapter <= 6) { gridW = 50; gridH = 50; maxDepth = 5; }
    else if (chapter <= 9) { gridW = 60; gridH = 60; maxDepth = 5; }
    else { gridW = 35; gridH = 35; maxDepth = 3; } // Boss arena

    const minRoomSize = 5;
    const grid = new Array(gridW * gridH).fill(0);

    // BSP split
    const root = new BSPNode(0, 0, gridW, gridH);
    root.split(0, maxDepth, minRoomSize);

    // Carve rooms
    const leaves = root.getLeaves();
    for (const leaf of leaves) {
      if (!leaf.room) continue;
      const r = leaf.room;
      for (let z = r.z; z < r.z + r.h && z < gridH; z++) {
        for (let x = r.x; x < r.x + r.w && x < gridW; x++) {
          grid[z * gridW + x] = 1;
        }
      }
      this.rooms.push({
        x: r.x * this.cellSize, z: r.z * this.cellSize,
        w: r.w * this.cellSize, h: r.h * this.cellSize,
        cx: (r.x + r.w / 2) * this.cellSize,
        cz: (r.z + r.h / 2) * this.cellSize,
        type: assignRoomType(),
      });
    }

    // Connect rooms
    connectBSP(root, grid, gridW);

    // Create materials (MeshStandardMaterial now)
    const wallMat = createDungeonMaterial(biome.wallColor);
    const floorMat = createDungeonMaterial(biome.floorColor, { roughness: 0.95 });
    const ceilMat = createDungeonMaterial(biome.ceilingColor);
    const propMat = createDungeonMaterial(biome.propColor);
    const accentMat = createDungeonMaterial(biome.accentColor, { metalness: 0.15 });
    this.materials.push(wallMat, floorMat, ceilMat, propMat, accentMat);

    // Room-type-specific materials
    const tatamiFloorMat = createDungeonMaterial(0x4a6a3a, { roughness: 0.95 });
    const tatamiWallMat = createDungeonMaterial(0x8a7a5a);
    const corridorFloorMat = createDungeonMaterial(0x5a4530, { roughness: 0.9 });
    const storageFloorMat = createDungeonMaterial(0x555555, { roughness: 0.95 });
    this.materials.push(tatamiFloorMat, tatamiWallMat, corridorFloorMat, storageFloorMat);

    // Build 3D geometry
    this.buildFloorAndCeiling(grid, gridW, gridH, floorMat, ceilMat);
    this.buildWalls(grid, gridW, gridH, wallMat);
    this.placeRoomDecorations(biome, tatamiFloorMat, corridorFloorMat, storageFloorMat, propMat);
    this.placeProps(biome, propMat, accentMat);
    this.placeCandles(biome);
    this.placeSaveShrines();
    this.placeDoors(grid, gridW, gridH, wallMat);
    this.placeHidingSpots(biome);

    // Player spawn at first room center
    if (this.rooms.length > 0) {
      this.playerSpawn.set(this.rooms[0].cx, 1.6, this.rooms[0].cz);
    }

    // Enemy spawn points in rooms (skip first 2 rooms = player spawn + safe room)
    for (let i = 2; i < this.rooms.length; i++) {
      this.spawnPoints.push(new THREE.Vector3(
        this.rooms[i].cx, 0, this.rooms[i].cz
      ));
    }

    return {
      colliders: this.colliders,
      materials: this.materials,
      rooms: this.rooms,
      spawnPoints: this.spawnPoints,
      playerSpawn: this.playerSpawn,
      biome: biome,
      biomeId: biomeId,
      saveShrines: this.saveShrines,
      doors: this.doors,
      hidingSpots: this.hidingSpots,
      grid: grid,
      gridW: gridW,
      gridH: gridH,
    };
  }

  buildFloorAndCeiling(grid, gridW, gridH, floorMat, ceilMat) {
    const cs = this.cellSize;
    const wallH = 3.5;

    for (let z = 0; z < gridH; z++) {
      let runStart = -1;
      for (let x = 0; x <= gridW; x++) {
        const isFloor = x < gridW && grid[z * gridW + x] > 0;
        if (isFloor && runStart === -1) {
          runStart = x;
        } else if (!isFloor && runStart !== -1) {
          const runLen = x - runStart;
          const fGeo = new THREE.BoxGeometry(runLen * cs, 0.2, cs);
          const floor = new THREE.Mesh(fGeo, floorMat);
          floor.position.set((runStart + runLen / 2) * cs, -0.1, (z + 0.5) * cs);
          floor.receiveShadow = true;
          this.scene.add(floor);
          this.meshes.push(floor);
          const cGeo = new THREE.BoxGeometry(runLen * cs, 0.15, cs);
          const ceil = new THREE.Mesh(cGeo, ceilMat);
          ceil.position.set((runStart + runLen / 2) * cs, wallH, (z + 0.5) * cs);
          this.scene.add(ceil);
          this.meshes.push(ceil);
          runStart = -1;
        }
      }
    }
  }

  buildWalls(grid, gridW, gridH, wallMat) {
    const cs = this.cellSize;
    const wallH = 3.5;
    const wallT = 0.25;

    for (let z = 0; z < gridH; z++) {
      let runStart = -1;
      for (let x = 0; x <= gridW; x++) {
        const here = x < gridW && z < gridH ? grid[z * gridW + x] > 0 : false;
        const south = z > 0 ? grid[(z - 1) * gridW + x] > 0 : false;
        const needWall = x < gridW && ((here && !south) || (!here && south));

        if (needWall && runStart === -1) {
          runStart = x;
        } else if (!needWall && runStart !== -1) {
          const len = x - runStart;
          const wall = new THREE.Mesh(
            new THREE.BoxGeometry(len * cs, wallH, wallT), wallMat
          );
          wall.position.set((runStart + len / 2) * cs, wallH / 2, z * cs);
          wall.castShadow = true;
          wall.receiveShadow = true;
          this.scene.add(wall);
          this.meshes.push(wall);
          wall.updateMatrixWorld();
          this.colliders.push(new THREE.Box3().setFromObject(wall));
          runStart = -1;
        }
      }
    }

    for (let x = 0; x < gridW; x++) {
      let runStart = -1;
      for (let z = 0; z <= gridH; z++) {
        const here = z < gridH && x < gridW ? grid[z * gridW + x] > 0 : false;
        const west = x > 0 ? grid[z * gridW + (x - 1)] > 0 : false;
        const needWall = z < gridH && ((here && !west) || (!here && west));

        if (needWall && runStart === -1) {
          runStart = z;
        } else if (!needWall && runStart !== -1) {
          const len = z - runStart;
          const wall = new THREE.Mesh(
            new THREE.BoxGeometry(wallT, wallH, len * cs), wallMat
          );
          wall.position.set(x * cs, wallH / 2, (runStart + len / 2) * cs);
          wall.castShadow = true;
          wall.receiveShadow = true;
          this.scene.add(wall);
          this.meshes.push(wall);
          wall.updateMatrixWorld();
          this.colliders.push(new THREE.Box3().setFromObject(wall));
          runStart = -1;
        }
      }
    }
  }

  // Place room-type-specific decorations (tatami mats, pillars, etc.)
  placeRoomDecorations(biome, tatamiMat, corridorMat, storageMat, propMat) {
    for (const room of this.rooms) {
      const type = room.type || 'tatami';

      if (type === 'tatami') {
        // Tatami grid overlay — thin green-tinted floor strips
        const numStrips = Math.floor(room.w / 2);
        for (let i = 0; i <= numStrips; i++) {
          const strip = new THREE.Mesh(
            new THREE.BoxGeometry(0.05, 0.02, room.h - 0.5), tatamiMat
          );
          strip.position.set(room.x + 1 + i * 2, 0.01, room.z + room.h / 2);
          this.scene.add(strip);
          this.meshes.push(strip);
        }
      } else if (type === 'corridor') {
        // Pillars every 4 units along walls
        const pillarMat = new THREE.MeshStandardMaterial({
          color: 0x5a4a3a, roughness: 0.7, metalness: 0.1,
        });
        this.materials.push(pillarMat);
        const numPillars = Math.floor(room.w / 4);
        for (let i = 0; i < numPillars; i++) {
          for (const zOff of [room.z + 0.5, room.z + room.h - 0.5]) {
            const pillar = new THREE.Mesh(
              new THREE.CylinderGeometry(0.12, 0.12, 3.5, 8), pillarMat
            );
            pillar.position.set(room.x + 2 + i * 4, 1.75, zOff);
            pillar.castShadow = true;
            this.scene.add(pillar);
            this.meshes.push(pillar);
            this.colliders.push(new THREE.Box3().setFromCenterAndSize(
              new THREE.Vector3(room.x + 2 + i * 4, 1.75, zOff),
              new THREE.Vector3(0.3, 3.5, 0.3)
            ));
          }
        }
      }
      // Storage rooms get extra crate/barrel clutter via placeProps type weighting
    }

    // AO-style corner darkening — dark planes at wall-floor junctions
    for (const room of this.rooms) {
      const aoMat = new THREE.MeshStandardMaterial({
        color: 0x000000, transparent: true, opacity: 0.25,
        side: THREE.DoubleSide, depthWrite: false,
      });
      // Place along room edges
      const edges = [
        { x: room.x + room.w / 2, z: room.z + 0.1, w: room.w, h: 0.6 },
        { x: room.x + room.w / 2, z: room.z + room.h - 0.1, w: room.w, h: 0.6 },
        { x: room.x + 0.1, z: room.z + room.h / 2, w: 0.6, h: room.h },
        { x: room.x + room.w - 0.1, z: room.z + room.h / 2, w: 0.6, h: room.h },
      ];
      for (const e of edges) {
        const aoPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(e.w, e.h), aoMat
        );
        aoPlane.rotation.x = -Math.PI / 2;
        aoPlane.position.set(e.x, 0.01, e.z);
        this.scene.add(aoPlane);
        this.meshes.push(aoPlane);
      }
    }
  }

  placeProps(biome, propMat, accentMat) {
    // Expanded prop set with room-type awareness
    const basePropCreators = [
      (s, x, z) => createJizoStatue(s, x, z, propMat),
      (s, x, z) => createBrokenShrine(s, x, z, propMat),
      (s, x, z) => createDebris(s, x, z, propMat),
      (s, x, z) => createSkeleton(s, x, z, propMat),
      (s, x, z) => createBrokenVase(s, x, z, propMat),
      (s, x, z) => createHangingScroll(s, x, z, propMat),
      (s, x, z) => createScatteredPapers(s, x, z),
    ];

    const storagePropCreators = [
      (s, x, z) => createWoodenCrate(s, x, z, propMat),
      (s, x, z) => createBarrel(s, x, z, propMat),
      (s, x, z) => createDebris(s, x, z, propMat),
    ];

    const tatamiPropCreators = [
      (s, x, z) => createHangingScroll(s, x, z, propMat),
      (s, x, z) => createBrokenVase(s, x, z, propMat),
      (s, x, z) => createScatteredPapers(s, x, z),
    ];

    for (let i = 0; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      const area = room.w * room.h;
      // Restored medium density: 2-5 props per room
      const numProps = Math.min(5, Math.max(2, Math.floor(area / 30)));

      // Pick prop creators based on room type
      let creators;
      if (room.type === 'storage') {
        creators = [...storagePropCreators, ...basePropCreators.slice(0, 3)];
      } else if (room.type === 'tatami') {
        creators = [...tatamiPropCreators, ...basePropCreators.slice(0, 4)];
      } else {
        creators = basePropCreators;
      }

      for (let p = 0; p < numProps; p++) {
        const px = room.x + 2 + Math.random() * (room.w - 4);
        const pz = room.z + 2 + Math.random() * (room.h - 4);
        const creator = creators[Math.floor(Math.random() * creators.length)];
        const prop = creator(this.scene, px, pz);
        this.meshes.push(prop);

        if (prop.children.length > 2) {
          this.colliders.push(new THREE.Box3().setFromCenterAndSize(
            new THREE.Vector3(px, 1, pz),
            new THREE.Vector3(1.2, 3, 1.2)
          ));
        }
      }
    }
  }

  // Place flickering candle lights throughout rooms
  placeCandles(biome) {
    const candleColor = biome.candleColor || 0xffaa44;
    const candleIntensity = biome.candleIntensity || 1.5;

    for (let i = 0; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      const area = room.w * room.h;
      const numCandles = Math.min(4, Math.max(1, Math.floor(area / 30)));

      for (let c = 0; c < numCandles; c++) {
        const cx = room.x + 1.5 + Math.random() * (room.w - 3);
        const cz = room.z + 1.5 + Math.random() * (room.h - 3);

        // Visual candle mesh
        const candleGroup = new THREE.Group();
        const candleMat = new THREE.MeshStandardMaterial({
          color: 0xddd8c0, roughness: 0.8, metalness: 0.0,
        });
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.25, 6), candleMat);
        stick.position.y = 0.125;
        candleGroup.add(stick);

        // Flame
        const flameMat = new THREE.MeshStandardMaterial({
          color: candleColor, emissive: candleColor, emissiveIntensity: 3.0,
          transparent: true, opacity: 0.9,
        });
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.04, 4, 4), flameMat);
        flame.scale.set(0.7, 1.5, 0.7);
        flame.position.y = 0.3;
        candleGroup.add(flame);

        candleGroup.position.set(cx, 0, cz);
        this.scene.add(candleGroup);
        this.meshes.push(candleGroup);

        // Point light for the candle
        const light = new THREE.PointLight(candleColor, candleIntensity, 8, 2);
        light.position.set(cx, 1.2, cz);
        light.userData.baseIntensity = candleIntensity;
        light.userData.flickerPhase = Math.random() * Math.PI * 2;
        this.scene.add(light);
        this.candleLights.push(light);
      }
    }
  }

  // Place SINGLE save shrine per floor (reduced frequency for horror tension)
  placeSaveShrines() {
    if (this.rooms.length === 0) return;

    // Only one shrine — in the spawn room
    const spawnRoom = this.rooms[0];
    const shrine0 = createSaveShrine(this.scene, spawnRoom.cx + 2, spawnRoom.cz);
    this.meshes.push(shrine0);
    this.saveShrines.push({
      position: new THREE.Vector3(spawnRoom.cx + 2, 0, spawnRoom.cz),
      mesh: shrine0,
    });
  }

  // Place doors at corridor-room connections
  placeDoors(grid, gridW, gridH, wallMat) {
    const cs = this.cellSize;
    const wallH = 3.5;
    const doorMat = createDungeonMaterial(0x3a2a1a, { roughness: 0.9, metalness: 0.0 });
    this.materials.push(doorMat);

    // Find corridor cells (value=2) adjacent to room cells (value=1)
    // Place doors at transitions
    const placed = new Set();
    for (let z = 1; z < gridH - 1; z++) {
      for (let x = 1; x < gridW - 1; x++) {
        const idx = z * gridW + x;
        if (grid[idx] !== 2) continue; // only corridor cells

        // Check if adjacent to a room cell
        const neighbors = [
          { dx: 0, dz: -1, axis: 'z' }, { dx: 0, dz: 1, axis: 'z' },
          { dx: -1, dz: 0, axis: 'x' }, { dx: 1, dz: 0, axis: 'x' },
        ];
        for (const n of neighbors) {
          const ni = (z + n.dz) * gridW + (x + n.dx);
          if (ni < 0 || ni >= grid.length) continue;
          if (grid[ni] !== 1) continue; // not a room cell

          const key = `${Math.min(x, x + n.dx)},${Math.min(z, z + n.dz)},${n.axis}`;
          if (placed.has(key)) continue;
          placed.add(key);

          // Place door at the boundary
          const doorX = (x + n.dx * 0.5 + 0.5) * cs;
          const doorZ = (z + n.dz * 0.5 + 0.5) * cs;

          let doorGeo, doorMesh;
          if (n.axis === 'z') {
            doorGeo = new THREE.BoxGeometry(cs * 2, wallH, 0.15);
          } else {
            doorGeo = new THREE.BoxGeometry(0.15, wallH, cs * 2);
          }
          doorMesh = new THREE.Mesh(doorGeo, doorMat);
          doorMesh.position.set(doorX, wallH / 2, doorZ);
          doorMesh.castShadow = true;
          doorMesh.receiveShadow = true;
          this.scene.add(doorMesh);
          this.meshes.push(doorMesh);

          doorMesh.updateMatrixWorld();
          const collider = new THREE.Box3().setFromObject(doorMesh);

          this.doors.push({
            mesh: doorMesh,
            collider: collider,
            isOpen: false,
            position: new THREE.Vector3(doorX, 0, doorZ),
            axis: n.axis,
          });
          this.colliders.push(collider);

          break; // one door per corridor cell
        }
      }
    }

    // Limit to ~max 8 doors to avoid over-cluttering
    while (this.doors.length > 8) {
      const removed = this.doors.pop();
      this.scene.remove(removed.mesh);
      removed.mesh.geometry.dispose();
      const cidx = this.colliders.indexOf(removed.collider);
      if (cidx !== -1) this.colliders.splice(cidx, 1);
    }
  }

  // Place hiding spots (closets) in rooms
  placeHidingSpots(biome) {
    const closetMat = createDungeonMaterial(0x2a1a0a, { roughness: 0.95 });
    this.materials.push(closetMat);

    // Skip first 2 rooms (spawn + safe)
    for (let i = 2; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      // Place against a wall (room edge)
      const side = Math.floor(Math.random() * 4);
      let hx, hz;
      switch (side) {
        case 0: hx = room.x + 1.0; hz = room.z + 1.5 + Math.random() * (room.h - 3); break;
        case 1: hx = room.x + room.w - 1.0; hz = room.z + 1.5 + Math.random() * (room.h - 3); break;
        case 2: hx = room.x + 1.5 + Math.random() * (room.w - 3); hz = room.z + 1.0; break;
        default: hx = room.x + 1.5 + Math.random() * (room.w - 3); hz = room.z + room.h - 1.0; break;
      }

      const closetGroup = new THREE.Group();
      // Main body
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 0.8), closetMat);
      body.position.y = 1.0;
      body.castShadow = true;
      closetGroup.add(body);
      // Door panel (slightly different shade)
      const panelMat = createDungeonMaterial(0x3a2510, { roughness: 0.85 });
      this.materials.push(panelMat);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 0.05), panelMat);
      panel.position.set(0, 1.0, -0.43);
      closetGroup.add(panel);
      // Handle
      const handleMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.7, roughness: 0.3 });
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 4), handleMat);
      handle.position.set(0.3, 1.0, -0.47);
      handle.rotation.x = Math.PI / 2;
      closetGroup.add(handle);

      closetGroup.position.set(hx, 0, hz);
      this.scene.add(closetGroup);
      this.meshes.push(closetGroup);

      // Collider for the closet
      const closetCollider = new THREE.Box3().setFromCenterAndSize(
        new THREE.Vector3(hx, 1.0, hz),
        new THREE.Vector3(1.2, 2.5, 1.0)
      );
      this.colliders.push(closetCollider);

      this.hidingSpots.push({
        mesh: closetGroup,
        position: new THREE.Vector3(hx, 0, hz),
      });
    }
  }

  // Update candle flicker — call each frame
  updateCandles(dt, elapsed) {
    for (const light of this.candleLights) {
      const phase = light.userData.flickerPhase;
      const flicker = 1.0 + Math.sin(elapsed * 8 + phase) * 0.15
        + Math.sin(elapsed * 13 + phase * 2.7) * 0.1
        + Math.sin(elapsed * 23 + phase * 0.3) * 0.05;
      light.intensity = light.userData.baseIntensity * Math.max(0.5, flicker);
    }
  }
}
