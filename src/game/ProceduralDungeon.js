import * as THREE from 'three';
import { createEchoMaterial } from '../shaders/echolocation.js';

// ===== BIOME DEFINITIONS =====
const BIOMES = {
  moss: {
    name: 'Mossy Stone', wallColor: 0x4a6a4a, floorColor: 0x3a5a3a,
    ceilingColor: 0x2a4a2a, propColor: 0x5a7a5a, accentColor: 0x6a8a4a,
    fogColor: 0x0a150a, fogDensity: 0.012, ambientColor: 0x0a150a, ambientIntensity: 0.65,
  },
  fire: {
    name: 'Burning Temple', wallColor: 0x6a3020, floorColor: 0x4a2515,
    ceilingColor: 0x3a1a0a, propColor: 0x8a4530, accentColor: 0xaa5520,
    fogColor: 0x150500, fogDensity: 0.01, ambientColor: 0x150a05, ambientIntensity: 0.7,
  },
  void: {
    name: 'The Void', wallColor: 0x2a1a4a, floorColor: 0x1a0a3a,
    ceilingColor: 0x100a2a, propColor: 0x3a2a5a, accentColor: 0x5a3a8a,
    fogColor: 0x050010, fogDensity: 0.008, ambientColor: 0x0a0515, ambientIntensity: 0.6,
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
      const splitZ = this.z + minSize + Math.floor(Math.random() * (this.h - minSize * 2));
      this.left = new BSPNode(this.x, this.z, this.w, splitZ - this.z);
      this.right = new BSPNode(this.x, splitZ, this.w, this.h - (splitZ - this.z));
    } else {
      const splitX = this.x + minSize + Math.floor(Math.random() * (this.w - minSize * 2));
      this.left = new BSPNode(this.x, this.z, splitX - this.x, this.h);
      this.right = new BSPNode(splitX, this.z, this.w - (splitX - this.x), this.h);
    }

    this.left.split(depth + 1, maxDepth, minSize);
    this.right.split(depth + 1, maxDepth, minSize);
  }

  createRoom(minSize) {
    const margin = 1;
    const rw = minSize + Math.floor(Math.random() * Math.max(1, this.w - minSize - margin * 2));
    const rh = minSize + Math.floor(Math.random() * Math.max(1, this.h - minSize - margin * 2));
    const rx = this.x + margin + Math.floor(Math.random() * Math.max(1, this.w - rw - margin * 2));
    const rz = this.z + margin + Math.floor(Math.random() * Math.max(1, this.h - rh - margin * 2));
    this.room = { x: rx, z: rz, w: Math.min(rw, this.w - margin * 2), h: Math.min(rh, this.h - margin * 2) };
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
    if (this.left) return this.left.getRoom();
    if (this.right) return this.right.getRoom();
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

  // L-shaped corridor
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
  }

  clear() {
    for (const m of this.meshes) {
      this.scene.remove(m);
      m.traverse(c => {
        if (c.geometry) c.geometry.dispose();
        if (c.material && c.material.dispose) c.material.dispose();
      });
    }
    this.meshes = [];
    this.colliders = [];
    this.materials = [];
    this.rooms = [];
    this.spawnPoints = [];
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

    // Create materials
    const wallMat = createEchoMaterial(biome.wallColor);
    const floorMat = createEchoMaterial(biome.floorColor);
    const ceilMat = createEchoMaterial(biome.ceilingColor);
    const propMat = createEchoMaterial(biome.propColor);
    const accentMat = createEchoMaterial(biome.accentColor);
    this.materials.push(wallMat, floorMat, ceilMat, propMat, accentMat);

    // Build 3D geometry
    this.buildFloorAndCeiling(grid, gridW, gridH, floorMat, ceilMat);
    this.buildWalls(grid, gridW, gridH, wallMat);
    this.placeProps(biome, propMat, accentMat);

    // Player spawn at first room center
    if (this.rooms.length > 0) {
      this.playerSpawn.set(this.rooms[0].cx, 1.6, this.rooms[0].cz);
    }

    // Enemy spawn points in rooms (skip first room = player spawn)
    for (let i = 1; i < this.rooms.length; i++) {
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
    };
  }

  buildFloorAndCeiling(grid, gridW, gridH, floorMat, ceilMat) {
    const cs = this.cellSize;
    const wallH = 3.5;

    // Merge floor tiles into row-runs for fewer meshes
    for (let z = 0; z < gridH; z++) {
      let runStart = -1;
      for (let x = 0; x <= gridW; x++) {
        const isFloor = x < gridW && grid[z * gridW + x] > 0;
        if (isFloor && runStart === -1) {
          runStart = x;
        } else if (!isFloor && runStart !== -1) {
          const runLen = x - runStart;
          // Floor
          const fGeo = new THREE.BoxGeometry(runLen * cs, 0.2, cs);
          const floor = new THREE.Mesh(fGeo, floorMat);
          floor.position.set((runStart + runLen / 2) * cs, -0.1, (z + 0.5) * cs);
          this.scene.add(floor);
          this.meshes.push(floor);
          // Ceiling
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

    // Collect wall edges and merge into segments
    // Horizontal walls (along X axis)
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
            new THREE.BoxGeometry(len * cs, wallH, wallT),
            wallMat
          );
          wall.position.set((runStart + len / 2) * cs, wallH / 2, z * cs);
          this.scene.add(wall);
          this.meshes.push(wall);
          wall.updateMatrixWorld();
          this.colliders.push(new THREE.Box3().setFromObject(wall));
          runStart = -1;
        }
      }
    }

    // Vertical walls (along Z axis)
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
            new THREE.BoxGeometry(wallT, wallH, len * cs),
            wallMat
          );
          wall.position.set(x * cs, wallH / 2, (runStart + len / 2) * cs);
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
      // Props per room: 3-8 depending on room size
      const area = room.w * room.h;
      const numProps = Math.min(8, Math.max(3, Math.floor(area / 20)));

      for (let p = 0; p < numProps; p++) {
        const px = room.x + 2 + Math.random() * (room.w - 4);
        const pz = room.z + 2 + Math.random() * (room.h - 4);
        const creator = propCreators[Math.floor(Math.random() * propCreators.length)];
        const prop = creator(this.scene, px, pz);
        this.meshes.push(prop);

        // Add collider for larger props
        if (prop.children.length > 2) {
          this.colliders.push(new THREE.Box3().setFromCenterAndSize(
            new THREE.Vector3(px, 1, pz),
            new THREE.Vector3(1.2, 3, 1.2)
          ));
        }
      }
    }
  }
}
