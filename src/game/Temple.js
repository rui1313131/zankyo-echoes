import * as THREE from 'three';
import { createEchoMaterial } from '../shaders/echolocation.js';

export class Temple {
  constructor(scene) {
    this.scene = scene;
    this.colliders = [];
    this.materials = [];
    this.interactables = [];
    this.spiritSpawnPoints = [];
    this.talismanPositions = [];
  }

  build() {
    this.buildEntranceHall();
    this.buildMainCorridor();
    this.buildShrineRoom();
    this.buildLeftWing();
    this.buildRightWing();
    this.placeTalismans();
    this.placeDetails();

    return {
      colliders: this.colliders,
      materials: this.materials,
      spiritSpawnPoints: this.spiritSpawnPoints,
      talismanPositions: this.talismanPositions,
      interactables: this.interactables,
    };
  }

  createWall(x, z, width, depth, height, yOffset) {
    const mat = createEchoMaterial(0x8890a0);
    this.materials.push(mat);
    const h = height || 3.5;
    const geo = new THREE.BoxGeometry(width, h, depth);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, (yOffset || 0) + h / 2, z);
    this.scene.add(mesh);
    mesh.updateMatrixWorld();
    this.colliders.push(new THREE.Box3().setFromObject(mesh));
    return mesh;
  }

  createFloor(x, z, width, depth, y) {
    const mat = createEchoMaterial(0x606878);
    this.materials.push(mat);
    const geo = new THREE.BoxGeometry(width, 0.2, depth);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, (y || 0) - 0.1, z);
    this.scene.add(mesh);
    return mesh;
  }

  createCeiling(x, z, width, depth, height) {
    const mat = createEchoMaterial(0x505060);
    this.materials.push(mat);
    const geo = new THREE.BoxGeometry(width, 0.15, depth);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, height || 3.5, z);
    this.scene.add(mesh);
    return mesh;
  }

  createPillar(x, z, radius, height, yOffset) {
    const mat = createEchoMaterial(0x9098a8);
    this.materials.push(mat);
    const h = height || 3.5;
    const r = radius || 0.2;
    const geo = new THREE.CylinderGeometry(r, r, h, 8);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, (yOffset || 0) + h / 2, z);
    this.scene.add(mesh);
    this.colliders.push(new THREE.Box3().setFromCenterAndSize(
      new THREE.Vector3(x, (yOffset || 0) + h / 2, z),
      new THREE.Vector3(r * 2, h, r * 2)
    ));
    return mesh;
  }

  buildEntranceHall() {
    // Player starts at (0, 1.6, 0). Hall: x=-4..4, z=-7..3
    this.createFloor(0, -2, 8, 10);
    this.createCeiling(0, -2, 8, 10);

    this.createWall(-4, -2, 0.4, 10, 3.5);
    this.createWall(4, -2, 0.4, 10, 3.5);
    this.createWall(0, -7, 8.4, 0.4, 3.5);

    // Front wall with 2-unit opening leading to corridor
    this.createWall(-3, 3, 2, 0.4, 3.5);
    this.createWall(3, 3, 2, 0.4, 3.5);

    this.createPillar(-1.5, -5, 0.25);
    this.createPillar(1.5, -5, 0.25);
    this.createPillar(-3.5, 1, 0.15);
    this.createPillar(3.5, 1, 0.15);
  }

  buildMainCorridor() {
    // Corridor z: 3..25, x: -2..2
    // Left opening at z=9..11 for left wing
    // Right opening at z=15..17 for right wing
    this.createFloor(0, 14, 4, 22);
    this.createCeiling(0, 14, 4, 22);

    // LEFT wall segments (gap at z=9..11)
    this.createWall(-2, 6, 0.3, 6, 3.5);     // z=3..9
    this.createWall(-2, 18, 0.3, 14, 3.5);   // z=11..25

    // RIGHT wall segments (gap at z=15..17)
    this.createWall(2, 9, 0.3, 12, 3.5);     // z=3..15
    this.createWall(2, 21, 0.3, 8, 3.5);     // z=17..25

    // Corridor pillars (skip near openings)
    for (let z = 5; z <= 23; z += 3) {
      if (z >= 9 && z <= 11) continue;
      if (z >= 15 && z <= 17) continue;
      this.createPillar(-1.5, z, 0.12);
      this.createPillar(1.5, z, 0.12);
    }

    this.spiritSpawnPoints.push(new THREE.Vector3(0, 1.5, 18));
  }

  buildShrineRoom() {
    // z: 25..37, x: -7..7, taller ceiling
    this.createFloor(0, 31, 14, 12);
    this.createCeiling(0, 31, 14, 12, 4);

    this.createWall(-7, 31, 0.4, 12, 4);
    this.createWall(7, 31, 0.4, 12, 4);
    this.createWall(0, 37, 14.4, 0.4, 4);

    // Front wall with corridor opening (2-unit gap at center)
    this.createWall(-5, 25, 4, 0.4, 4);
    this.createWall(5, 25, 4, 0.4, 4);

    // Altar
    const altarMat = createEchoMaterial(0xa0a8b8);
    this.materials.push(altarMat);
    const altar = new THREE.Mesh(new THREE.BoxGeometry(2, 1.2, 1), altarMat);
    altar.position.set(0, 0.6, 35);
    this.scene.add(altar);
    this.colliders.push(new THREE.Box3().setFromObject(altar));

    // Torii gate
    this.createPillar(-2, 28, 0.2, 4);
    this.createPillar(2, 28, 0.2, 4);
    const toriiMat = createEchoMaterial(0xc04040);
    this.materials.push(toriiMat);
    const toriiTop = new THREE.Mesh(new THREE.BoxGeometry(5, 0.2, 0.3), toriiMat);
    toriiTop.position.set(0, 3.5, 28);
    this.scene.add(toriiTop);

    // Corner pillars
    this.createPillar(-5, 28, 0.25, 4);
    this.createPillar(5, 28, 0.25, 4);
    this.createPillar(-5, 34, 0.25, 4);
    this.createPillar(5, 34, 0.25, 4);

    this.spiritSpawnPoints.push(new THREE.Vector3(0, 1.5, 33));
    this.spiritSpawnPoints.push(new THREE.Vector3(-5, 1.5, 30));
  }

  buildLeftWing() {
    // Passage from corridor opening at z=9..11, going left (x: -2..-10)
    // Then room at x=-10..-18, z=7..13

    // Passage
    this.createFloor(-6, 10, 8, 2);
    this.createCeiling(-6, 10, 8, 2);
    this.createWall(-6, 9, 8, 0.3, 3.5);
    this.createWall(-6, 11, 8, 0.3, 3.5);

    // Room
    this.createFloor(-14, 10, 8, 8);
    this.createCeiling(-14, 10, 8, 8);
    this.createWall(-18, 10, 0.4, 8, 3.5);
    this.createWall(-14, 6, 8.4, 0.4, 3.5);
    this.createWall(-14, 14, 8.4, 0.4, 3.5);

    // Connection walls with 2-unit opening
    this.createWall(-10, 7.5, 0.3, 3, 3.5);
    this.createWall(-10, 12.5, 0.3, 3, 3.5);

    // Shelves
    const shelfMat = createEchoMaterial(0x707880);
    this.materials.push(shelfMat);
    for (let i = 0; i < 3; i++) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2, 1.5), shelfMat);
      shelf.position.set(-17, 1, 8 + i * 2);
      this.scene.add(shelf);
      this.colliders.push(new THREE.Box3().setFromObject(shelf));
    }

    this.spiritSpawnPoints.push(new THREE.Vector3(-15, 1.5, 10));
  }

  buildRightWing() {
    // Passage from corridor opening at z=15..17, going right (x: 2..10)
    // Then room at x=10..18, z=13..19

    // Passage
    this.createFloor(6, 16, 8, 2);
    this.createCeiling(6, 16, 8, 2);
    this.createWall(6, 15, 8, 0.3, 3.5);
    this.createWall(6, 17, 8, 0.3, 3.5);

    // Room
    this.createFloor(14, 16, 8, 8);
    this.createCeiling(14, 16, 8, 8);
    this.createWall(18, 16, 0.4, 8, 3.5);
    this.createWall(14, 12, 8.4, 0.4, 3.5);
    this.createWall(14, 20, 8.4, 0.4, 3.5);

    // Connection walls with 2-unit opening
    this.createWall(10, 13.5, 0.3, 3, 3.5);
    this.createWall(10, 18.5, 0.3, 3, 3.5);

    // Stone lanterns
    this.createPillar(12, 14, 0.15, 1.5);
    this.createPillar(16, 14, 0.15, 1.5);
    this.createPillar(12, 18, 0.15, 1.5);
    this.createPillar(16, 18, 0.15, 1.5);

    this.spiritSpawnPoints.push(new THREE.Vector3(15, 1.5, 16));
  }

  placeTalismans() {
    const positions = [
      new THREE.Vector3(-15, 1.0, 10),   // Left wing
      new THREE.Vector3(14, 1.0, 16),    // Right wing
      new THREE.Vector3(0, 1.0, 20),     // Corridor
      new THREE.Vector3(0, 1.2, 33),     // Near shrine
      new THREE.Vector3(0, 1.0, 8),      // Early corridor
    ];

    const talismanMat = createEchoMaterial(0xffcc44);
    this.materials.push(talismanMat);

    positions.forEach((pos, i) => {
      const geo = new THREE.BoxGeometry(0.15, 0.4, 0.02);
      const talisman = new THREE.Mesh(geo, talismanMat);
      talisman.position.copy(pos);
      talisman.userData.type = 'talisman';
      talisman.userData.id = i;
      talisman.userData.collected = false;
      this.scene.add(talisman);
      this.interactables.push(talisman);
      this.talismanPositions.push(pos);
    });
  }

  placeDetails() {
    // Ceiling beams in corridor
    const beamMat = createEchoMaterial(0x706050);
    this.materials.push(beamMat);
    for (let z = 4; z <= 24; z += 2) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(4, 0.15, 0.15), beamMat);
      beam.position.set(0, 3.3, z);
      this.scene.add(beam);
    }

    // Tatami lines in entrance
    const lineMat = createEchoMaterial(0x707860);
    this.materials.push(lineMat);
    for (let x = -3; x <= 3; x += 2) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.01, 8), lineMat);
      line.position.set(x, 0.01, -2);
      this.scene.add(line);
    }

    // Hanging scrolls in shrine room
    const scrollMat = createEchoMaterial(0x908070);
    this.materials.push(scrollMat);
    for (const x of [-4, 4]) {
      const scroll = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.5, 0.05), scrollMat);
      scroll.position.set(x, 2.5, 36.5);
      this.scene.add(scroll);
    }

    // Floor markings in shrine
    const markMat = createEchoMaterial(0x884444);
    this.materials.push(markMat);
    const circle = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 1.7, 32),
      markMat
    );
    circle.rotation.x = -Math.PI / 2;
    circle.position.set(0, 0.01, 31);
    this.scene.add(circle);

    // Small offering boxes in left wing
    const boxMat = createEchoMaterial(0x605040);
    this.materials.push(boxMat);
    for (let i = 0; i < 4; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), boxMat);
      box.position.set(-12 + i * 1.5, 0.15, 13);
      this.scene.add(box);
      this.colliders.push(new THREE.Box3().setFromObject(box));
    }
  }
}
