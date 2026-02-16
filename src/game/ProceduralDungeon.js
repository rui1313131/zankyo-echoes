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

// ===== PROP DEFINITIONS =====

function createToriiGate(scene, x, z, mat, accentMat) {
  const g = new THREE.Group();
  const pillarGeo = new THREE.CylinderGeometry(0.15, 0.15, 3.0, 6);
  g.add(new THREE.Mesh(pillarGeo, accentMat));
  g.children[0].position.set(-1, 1.5, 0);
  const p2 = new THREE.Mesh(pillarGeo, accentMat);
  p2.position.set(1, 1.5, 0);
  g.add(p2);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.15, 0.2), accentMat);
  beam.position.set(0, 3.0, 0);
  g.add(beam);
  const beam2 = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.15), accentMat);
  beam2.position.set(0, 2.7, 0);
  g.add(beam2);
  g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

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

    // Build 3D geometry
    this.buildFloorAndCeiling(grid, gridW, gridH, floorMat, ceilMat);
    this.buildWalls(grid, gridW, gridH, wallMat);
    this.placeProps(biome, propMat, accentMat);
    this.placeCandles(biome);
    this.placeSaveShrines();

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

  placeProps(biome, propMat, accentMat) {
    const propCreators = [
      (s, x, z) => createToriiGate(s, x, z, propMat, accentMat),
      (s, x, z) => createJizoStatue(s, x, z, propMat),
      (s, x, z) => createBrokenShrine(s, x, z, propMat),
      (s, x, z) => createDebris(s, x, z, propMat),
      (s, x, z) => createSkeleton(s, x, z, propMat),
      (s, x, z) => createLantern(s, x, z, propMat, accentMat),
    ];

    for (let i = 0; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      const area = room.w * room.h;
      const numProps = Math.min(8, Math.max(3, Math.floor(area / 20)));

      for (let p = 0; p < numProps; p++) {
        const px = room.x + 2 + Math.random() * (room.w - 4);
        const pz = room.z + 2 + Math.random() * (room.h - 4);
        const creator = propCreators[Math.floor(Math.random() * propCreators.length)];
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

  // Place save shrines in safe rooms (every 3rd room, and first room)
  placeSaveShrines() {
    if (this.rooms.length === 0) return;

    // Always one in the spawn room
    const spawnRoom = this.rooms[0];
    const shrine0 = createSaveShrine(this.scene, spawnRoom.cx + 2, spawnRoom.cz);
    this.meshes.push(shrine0);
    this.saveShrines.push({
      position: new THREE.Vector3(spawnRoom.cx + 2, 0, spawnRoom.cz),
      mesh: shrine0,
    });

    // Additional shrines every ~3 rooms
    for (let i = 3; i < this.rooms.length; i += 3) {
      const room = this.rooms[i];
      const shrine = createSaveShrine(this.scene, room.cx, room.cz);
      this.meshes.push(shrine);
      this.saveShrines.push({
        position: new THREE.Vector3(room.cx, 0, room.cz),
        mesh: shrine,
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
