import * as THREE from 'three';
import { createEnemyMaterial } from '../shaders/echolocation.js';

// ===== HORROR ENEMY ARCHETYPE: screamer / shade / butcher =====

function getHorrorArchetype(typeDef) {
  switch (typeDef.category) {
    case 'stalker': return 'screamer';
    case 'caster':
    case 'special': return 'shade';
    case 'tank':
    case 'elite': return 'butcher';
    case 'boss': return typeDef.speed > 2.5 ? 'screamer' : 'butcher';
    default: return 'screamer';
  }
}

// ===== ENEMY TYPE DEFINITIONS =====
export const ENEMY_TYPES = {
  shadow_crawler: {
    name: 'Shadow Crawler', category: 'stalker', hp: 30, damage: 8, speed: 4.5,
    color: 0x333344, scale: 0.7, xp: 10, lootChance: 0.3,
    behavior: 'rush', description: 'Scuttles along the ground',
  },
  wall_spider: {
    name: 'Wall Spider', category: 'stalker', hp: 20, damage: 12, speed: 5.5,
    color: 0x443355, scale: 0.6, xp: 15, lootChance: 0.35,
    behavior: 'flank', description: 'Crawls walls and leaps',
  },
  phase_wraith: {
    name: 'Phase Wraith', category: 'stalker', hp: 25, damage: 10, speed: 6,
    color: 0x555577, scale: 0.8, xp: 20, lootChance: 0.4,
    behavior: 'teleport', description: 'Blinks in and out of existence',
  },
  kodama_imp: {
    name: 'Kodama Imp', category: 'stalker', hp: 15, damage: 6, speed: 5,
    color: 0x446644, scale: 0.5, xp: 8, lootChance: 0.25,
    behavior: 'swarm', description: 'Tiny forest spirits that attack in groups',
  },
  armored_samurai: {
    name: 'Armored Samurai', category: 'tank', hp: 150, damage: 25, speed: 1.5,
    color: 0x880000, scale: 1.4, xp: 40, lootChance: 0.6,
    behavior: 'advance', description: 'Heavy spirit warrior with armor',
  },
  stone_guardian: {
    name: 'Stone Guardian', category: 'tank', hp: 200, damage: 20, speed: 1.0,
    color: 0x666655, scale: 1.6, xp: 50, lootChance: 0.7,
    behavior: 'guard', description: 'Living stone that guards an area',
  },
  iron_oni: {
    name: 'Iron Oni', category: 'tank', hp: 180, damage: 30, speed: 1.8,
    color: 0x994422, scale: 1.5, xp: 45, lootChance: 0.65,
    behavior: 'charge', description: 'Massive demon with iron clubs',
  },
  cursed_monk: {
    name: 'Cursed Monk', category: 'tank', hp: 120, damage: 15, speed: 2.0,
    color: 0x554433, scale: 1.2, xp: 35, lootChance: 0.55,
    behavior: 'advance', description: 'Corrupted temple monk',
  },
  onibi_flame: {
    name: 'Onibi', category: 'caster', hp: 40, damage: 15, speed: 2.5,
    color: 0x4488ff, scale: 0.5, xp: 25, lootChance: 0.5,
    behavior: 'kite', description: 'Floating spirit fire that shoots',
  },
  yuki_onna: {
    name: 'Yuki-Onna', category: 'caster', hp: 60, damage: 18, speed: 2.0,
    color: 0xaaccee, scale: 1.1, xp: 30, lootChance: 0.55,
    behavior: 'kite', description: 'Ice woman that freezes the air',
  },
  jorougumo: {
    name: 'Jorogumo', category: 'caster', hp: 50, damage: 12, speed: 3.0,
    color: 0x662266, scale: 0.9, xp: 28, lootChance: 0.5,
    behavior: 'trap', description: 'Spider demon that sets web traps',
  },
  ghost_mage: {
    name: 'Ghost Mage', category: 'caster', hp: 45, damage: 20, speed: 2.2,
    color: 0x6666aa, scale: 1.0, xp: 32, lootChance: 0.5,
    behavior: 'kite', description: 'Spectral sorcerer',
  },
  gashadokuro: {
    name: 'Gashadokuro', category: 'elite', hp: 300, damage: 35, speed: 2.5,
    color: 0xeeeecc, scale: 2.0, xp: 80, lootChance: 0.8,
    behavior: 'advance', description: 'Giant skeleton spirit',
  },
  tengu: {
    name: 'Tengu', category: 'elite', hp: 200, damage: 28, speed: 4.0,
    color: 0xcc2222, scale: 1.3, xp: 70, lootChance: 0.75,
    behavior: 'divebomb', description: 'Winged mountain demon',
  },
  nure_onna: {
    name: 'Nure-Onna', category: 'elite', hp: 250, damage: 22, speed: 3.0,
    color: 0x226644, scale: 1.4, xp: 75, lootChance: 0.8,
    behavior: 'constrict', description: 'Snake-woman water demon',
  },
  kappa: {
    name: 'Kappa', category: 'elite', hp: 160, damage: 18, speed: 3.5,
    color: 0x338833, scale: 1.0, xp: 55, lootChance: 0.65,
    behavior: 'rush', description: 'River demon with shell armor',
  },
  hitodama: {
    name: 'Hitodama', category: 'special', hp: 10, damage: 5, speed: 3,
    color: 0x88ccff, scale: 0.3, xp: 5, lootChance: 0.9,
    behavior: 'drift', description: 'Soul flame — easy kill, high loot',
  },
  nurikabe: {
    name: 'Nurikabe', category: 'special', hp: 400, damage: 5, speed: 0.5,
    color: 0x888877, scale: 2.0, xp: 30, lootChance: 0.5,
    behavior: 'block', description: 'Living wall that blocks paths',
  },
  doppelganger: {
    name: 'Doppelganger', category: 'special', hp: 80, damage: 20, speed: 3.5,
    color: 0xdddddd, scale: 1.0, xp: 60, lootChance: 0.7,
    behavior: 'mimic', description: 'Copies your movement',
  },
  obake_lantern: {
    name: 'Chouchin-Obake', category: 'special', hp: 35, damage: 10, speed: 2.5,
    color: 0xffaa33, scale: 0.7, xp: 18, lootChance: 0.45,
    behavior: 'patrol', description: 'Haunted lantern that lures',
  },
  boss_shinigami: {
    name: 'Shinigami', category: 'boss', hp: 800, damage: 40, speed: 3.0,
    color: 0x110022, scale: 2.5, xp: 300, lootChance: 1.0,
    behavior: 'boss_phase', description: 'Death god — Chapter 1 Boss',
    phases: 3,
  },
  boss_orochi: {
    name: 'Yamata no Orochi', category: 'boss', hp: 1500, damage: 50, speed: 2.0,
    color: 0x003322, scale: 3.0, xp: 500, lootChance: 1.0,
    behavior: 'boss_phase', description: '8-headed serpent — Chapter 3 Boss',
    phases: 4,
  },
  boss_izanami: {
    name: 'Izanami', category: 'boss', hp: 2500, damage: 60, speed: 3.5,
    color: 0x220033, scale: 2.5, xp: 1000, lootChance: 1.0,
    behavior: 'boss_phase', description: 'Goddess of Death — Final Boss',
    phases: 5,
  },
};

// ===== "THE WOMAN" — Screamer Archetype =====
// Long black hair, white kimono, pale face with dark eye sockets
function buildScreamerMesh(typeDef, mat) {
  const group = new THREE.Group();
  const matArr = [mat];

  // Skin material — pale, corpse-like
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe8ddd0, roughness: 0.85, metalness: 0.0,
    emissive: 0x0a0505, emissiveIntensity: 0.1,
  });
  matArr.push(skinMat);

  // White kimono material
  const kimonoMat = new THREE.MeshStandardMaterial({
    color: 0xddddcc, roughness: 0.9, metalness: 0.0,
    transparent: true, opacity: 0.85,
    side: THREE.DoubleSide,
  });
  matArr.push(kimonoMat);

  // === BODY — White kimono cone ===
  const body = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.8, 8), kimonoMat
  );
  body.position.y = 0.9;
  body.castShadow = true;
  group.add(body);

  // Kimono sleeves — hanging arms
  for (const side of [-1, 1]) {
    const sleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.12, 0.9, 6), kimonoMat
    );
    sleeve.position.set(side * 0.35, 1.3, -0.15);
    sleeve.rotation.z = side * 0.4;
    sleeve.rotation.x = -0.6;
    sleeve.castShadow = true;
    group.add(sleeve);

    // Pale hands reaching forward
    const hand = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 5, 5), skinMat
    );
    hand.position.set(side * 0.55, 0.95, -0.45);
    group.add(hand);

    // Fingers — 4 thin cylinders per hand
    for (let f = 0; f < 4; f++) {
      const finger = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.006, 0.12, 3), skinMat
      );
      finger.position.set(
        side * 0.55 + (f - 1.5) * 0.015,
        0.92,
        -0.52 - f * 0.01
      );
      finger.rotation.x = -1.3;
      group.add(finger);
    }
  }

  // === HEAD — Pale sphere ===
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8), skinMat
  );
  head.position.y = 2.0;
  head.castShadow = true;
  group.add(head);

  // Slight head tilt
  head.rotation.z = -0.15;

  // === FACE — Dark eye sockets ===
  const socketMat = new THREE.MeshStandardMaterial({
    color: 0x050005, roughness: 1.0, metalness: 0.0,
  });
  matArr.push(socketMat);
  for (const side of [-1, 1]) {
    const socket = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 5, 5), socketMat
    );
    socket.position.set(side * 0.07, 2.03, -0.16);
    socket.scale.set(1, 1.3, 0.5);
    group.add(socket);
  }

  // Faint red pupils deep inside
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x880000, emissive: 0x880000, emissiveIntensity: 3.0,
  });
  matArr.push(pupilMat);
  for (const side of [-1, 1]) {
    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.015, 4, 4), pupilMat
    );
    pupil.position.set(side * 0.07, 2.03, -0.14);
    group.add(pupil);
  }

  // Open mouth — dark slit with red inside
  const mouthMat = new THREE.MeshStandardMaterial({
    color: 0x220000, emissive: 0x330000, emissiveIntensity: 1.5,
  });
  matArr.push(mouthMat);
  const mouth = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.04, 0.03), mouthMat
  );
  mouth.position.set(0, 1.92, -0.17);
  group.add(mouth);

  // === LONG BLACK HAIR — 25 hanging strands ===
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a, roughness: 1.0, metalness: 0.0,
  });
  matArr.push(hairMat);

  for (let i = 0; i < 25; i++) {
    const angle = (i / 25) * Math.PI * 2;
    const radius = 0.16 + Math.random() * 0.06;
    const length = 0.6 + Math.random() * 0.4;
    const strand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.006, 0.003, length, 3), hairMat
    );
    strand.position.set(
      Math.cos(angle) * radius,
      2.05 - length / 2,
      Math.sin(angle) * radius
    );
    // Slight random tilt for natural fall
    strand.rotation.x = Math.sin(angle) * 0.15;
    strand.rotation.z = Math.cos(angle) * 0.15;
    strand.userData.hairStrand = true;
    strand.userData.hairIndex = i;
    group.add(strand);
  }

  // Front hair — covers face partially
  for (let i = 0; i < 8; i++) {
    const strand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.007, 0.003, 0.7 + Math.random() * 0.3, 3), hairMat
    );
    strand.position.set(
      (i - 3.5) * 0.025,
      1.72,
      -0.18
    );
    strand.rotation.x = -0.2;
    strand.userData.hairStrand = true;
    strand.userData.hairIndex = 25 + i;
    group.add(strand);
  }

  group.scale.setScalar(typeDef.scale);
  group.userData.archetype = 'screamer';
  return { group, materials: matArr };
}

// ===== "THE MONK" — Butcher Archetype =====
// Massive robed figure, hood hiding face, glowing red eyes, kanabo weapon, prayer beads
function buildButcherMesh(typeDef, mat) {
  const group = new THREE.Group();
  const matArr = [mat];

  // Dark robe material
  const robeMat = new THREE.MeshStandardMaterial({
    color: 0x2a1a0a, roughness: 0.95, metalness: 0.0,
    side: THREE.DoubleSide,
  });
  matArr.push(robeMat);

  // === MASSIVE ROBED BODY ===
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.7, 2.2, 8), robeMat
  );
  body.position.y = 1.1;
  body.castShadow = true;
  group.add(body);

  // Shoulder bulk
  const shoulders = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.4, 0.7), robeMat
  );
  shoulders.position.y = 2.1;
  shoulders.castShadow = true;
  group.add(shoulders);

  // === HOOD — hemisphere over head, dark void inside ===
  const hoodMat = new THREE.MeshStandardMaterial({
    color: 0x1a0f05, roughness: 1.0, metalness: 0.0,
  });
  matArr.push(hoodMat);

  const hood = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2), hoodMat
  );
  hood.position.y = 2.5;
  hood.castShadow = true;
  group.add(hood);

  // Hood front drape
  const hoodFront = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.5, 0.15), hoodMat
  );
  hoodFront.position.set(0, 2.45, -0.2);
  group.add(hoodFront);

  // Dark void inside hood (no face visible)
  const voidMat = new THREE.MeshStandardMaterial({
    color: 0x020002, roughness: 1.0, metalness: 0.0,
  });
  matArr.push(voidMat);
  const innerVoid = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 6, 6), voidMat
  );
  innerVoid.position.set(0, 2.45, -0.1);
  group.add(innerVoid);

  // === GLOWING RED EYES — deep inside hood ===
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0xff1100, emissive: 0xff1100, emissiveIntensity: 6.0,
  });
  matArr.push(eyeMat);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 4, 4), eyeMat
    );
    eye.position.set(side * 0.08, 2.5, -0.22);
    group.add(eye);
  }

  // === MASSIVE ARMS with HUGE FISTS ===
  for (const side of [-1, 1]) {
    // Upper arm
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.09, 1.0, 6), robeMat
    );
    arm.position.set(side * 0.7, 1.7, 0);
    arm.rotation.z = side * 0.3;
    arm.castShadow = true;
    group.add(arm);

    // Large fist
    const fistMat = new THREE.MeshStandardMaterial({
      color: 0x4a3a2a, roughness: 0.8, metalness: 0.1,
    });
    matArr.push(fistMat);
    const fist = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.15, 0.2), fistMat
    );
    fist.position.set(side * 0.85, 1.1, -0.05);
    fist.castShadow = true;
    group.add(fist);
  }

  // === KANABO (spiked club) in right hand ===
  const weaponMat = new THREE.MeshStandardMaterial({
    color: 0x3a3a3a, metalness: 0.7, roughness: 0.4,
  });
  matArr.push(weaponMat);

  // Handle
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.035, 1.4, 6), weaponMat
  );
  handle.position.set(0.9, 1.4, -0.1);
  handle.rotation.z = 0.2;
  handle.castShadow = true;
  group.add(handle);

  // Club head (wider top)
  const clubHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.06, 0.5, 6), weaponMat
  );
  clubHead.position.set(0.95, 0.65, -0.15);
  clubHead.rotation.z = 0.2;
  group.add(clubHead);

  // Spikes on club
  const spikeMat = new THREE.MeshStandardMaterial({
    color: 0x555555, metalness: 0.8, roughness: 0.3,
  });
  matArr.push(spikeMat);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const spike = new THREE.Mesh(
      new THREE.ConeGeometry(0.02, 0.12, 4), spikeMat
    );
    spike.position.set(
      0.95 + Math.cos(angle) * 0.1,
      0.6 + (i % 2) * 0.15,
      -0.15 + Math.sin(angle) * 0.1
    );
    spike.rotation.z = Math.cos(angle) * Math.PI / 2;
    spike.rotation.x = Math.sin(angle) * Math.PI / 2;
    group.add(spike);
  }

  // === PRAYER BEADS around neck ===
  const beadMat = new THREE.MeshStandardMaterial({
    color: 0x8b6914, roughness: 0.6, metalness: 0.2,
  });
  matArr.push(beadMat);
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 4, 4), beadMat
    );
    bead.position.set(
      Math.cos(angle) * 0.4,
      2.2 + Math.sin(angle) * 0.15,
      Math.sin(angle) * 0.3
    );
    group.add(bead);
  }

  // === CHAIN LINKS hanging from arms ===
  const chainMat = new THREE.MeshStandardMaterial({
    color: 0x555555, metalness: 0.8, roughness: 0.3,
  });
  matArr.push(chainMat);
  for (const side of [-1, 1]) {
    for (let c = 0; c < 4; c++) {
      const link = new THREE.Mesh(
        new THREE.TorusGeometry(0.04, 0.012, 4, 6), chainMat
      );
      link.position.set(side * 0.8, 0.9 - c * 0.12, 0.05 * c);
      link.rotation.x = c * 0.3;
      group.add(link);
    }
  }

  // Thick legs
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.12, 1.0, 6), robeMat
    );
    leg.position.set(side * 0.25, 0.4, 0);
    leg.castShadow = true;
    group.add(leg);
  }

  group.scale.setScalar(typeDef.scale);
  group.userData.archetype = 'butcher';
  return { group, materials: matArr };
}

// ===== "THE SPIRIT" — Shade Archetype =====
// Double-layered transparency, cracked porcelain mask face, trailing wisps, pulsing core
function buildShadeMesh(typeDef, mat) {
  const group = new THREE.Group();

  // Outer veil — semi-transparent
  const shadeMat = createEnemyMaterial(typeDef.color);
  shadeMat.transparent = true;
  shadeMat.opacity = 0.25;
  shadeMat.side = THREE.DoubleSide;
  const matArr = [shadeMat];

  // Outer ethereal body
  const outerVeil = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 2.4, 8, 1, true), shadeMat
  );
  outerVeil.position.y = 1.2;
  group.add(outerVeil);

  // Inner body — slightly smaller, different opacity (depth illusion)
  const innerMat = createEnemyMaterial(typeDef.color);
  innerMat.transparent = true;
  innerMat.opacity = 0.15;
  innerMat.side = THREE.DoubleSide;
  matArr.push(innerMat);
  const innerVeil = new THREE.Mesh(
    new THREE.ConeGeometry(0.48, 2.1, 8, 1, true), innerMat
  );
  innerVeil.position.y = 1.25;
  group.add(innerVeil);

  // === PULSING CORE — inner fire ===
  const coreMat = new THREE.MeshStandardMaterial({
    color: typeDef.color,
    emissive: typeDef.color,
    emissiveIntensity: 2.5,
    transparent: true,
    opacity: 0.7,
  });
  matArr.push(coreMat);
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 8, 8), coreMat
  );
  core.position.y = 1.6;
  core.userData.isPulsingCore = true;
  group.add(core);

  // === PORCELAIN MASK FACE ===
  const maskMat = new THREE.MeshStandardMaterial({
    color: 0xeeeeee, roughness: 0.3, metalness: 0.1,
    emissive: 0x111111, emissiveIntensity: 0.3,
  });
  matArr.push(maskMat);

  // Mask — flat oval
  const mask = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 6), maskMat
  );
  mask.scale.set(1, 1.2, 0.5);
  mask.position.set(0, 1.8, -0.12);
  group.add(mask);

  // Hollow eye sockets (dark)
  const socketMat = new THREE.MeshStandardMaterial({
    color: 0x000000, emissive: 0x000000, emissiveIntensity: 0,
  });
  matArr.push(socketMat);
  for (const side of [-1, 1]) {
    const socket = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 4, 4), socketMat
    );
    socket.position.set(side * 0.07, 1.83, -0.2);
    group.add(socket);
  }

  // Glowing pupils
  const pupilMat = new THREE.MeshStandardMaterial({
    color: 0x4488ff, emissive: 0x4488ff, emissiveIntensity: 5.0,
  });
  matArr.push(pupilMat);
  for (const side of [-1, 1]) {
    const pupil = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 4, 4), pupilMat
    );
    pupil.position.set(side * 0.07, 1.83, -0.23);
    group.add(pupil);
  }

  // === CRACKED FACE — jagged white emissive lines across mask ===
  const crackMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 2.0,
  });
  matArr.push(crackMat);
  // Main diagonal crack
  const crackPositions = [
    { x: -0.08, y: 1.88, z: -0.22, rx: 0, ry: 0, rz: 0.6, len: 0.12 },
    { x: -0.02, y: 1.82, z: -0.23, rx: 0, ry: 0, rz: 0.3, len: 0.1 },
    { x: 0.04, y: 1.77, z: -0.22, rx: 0, ry: 0, rz: 0.8, len: 0.08 },
    { x: 0.06, y: 1.85, z: -0.22, rx: 0, ry: 0, rz: -0.4, len: 0.06 },
    { x: -0.04, y: 1.75, z: -0.21, rx: 0, ry: 0, rz: 1.0, len: 0.07 },
  ];
  for (const c of crackPositions) {
    const crack = new THREE.Mesh(
      new THREE.BoxGeometry(0.005, c.len, 0.005), crackMat
    );
    crack.position.set(c.x, c.y, c.z);
    crack.rotation.set(c.rx, c.ry, c.rz);
    group.add(crack);
  }

  // === TRAILING WISPS — 8 tendrils ===
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const length = 0.6 + Math.random() * 0.4;
    const tendril = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.003, length, 3), shadeMat
    );
    tendril.position.set(
      Math.cos(angle) * 0.3,
      0.1,
      Math.sin(angle) * 0.3
    );
    tendril.rotation.z = Math.cos(angle) * 0.4;
    tendril.rotation.x = Math.sin(angle) * 0.3;
    tendril.userData.tendrilIndex = i;
    group.add(tendril);
  }

  // === ORBITING WISPS for casters ===
  if (typeDef.category === 'caster') {
    const wispMat = new THREE.MeshStandardMaterial({
      color: typeDef.color, emissive: typeDef.color,
      emissiveIntensity: 3.0, transparent: true, opacity: 0.8,
    });
    matArr.push(wispMat);
    for (let i = 0; i < 4; i++) {
      const wisp = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 4, 4), wispMat
      );
      wisp.position.y = 1.5;
      wisp.userData.orbAngle = (i / 4) * Math.PI * 2;
      wisp.userData.orbRadius = 0.6;
      group.add(wisp);
    }
  }

  group.scale.setScalar(typeDef.scale);
  group.userData.archetype = 'shade';
  return { group, materials: matArr };
}

// === BOSS MESH (Enhanced with extra horror elements) ===
function buildBossMesh(typeDef, mat) {
  const group = new THREE.Group();
  const matArr = [mat];

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.8, 2.8, 8), mat
  );
  body.position.y = 1.6;
  body.castShadow = true;
  group.add(body);

  const hornMat = new THREE.MeshStandardMaterial({
    color: 0x220022, emissive: 0x440044, emissiveIntensity: 1.5,
  });
  matArr.push(hornMat);
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const horn = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.8, 4), hornMat
    );
    horn.position.set(Math.cos(angle) * 0.35, 3.2, Math.sin(angle) * 0.35);
    horn.rotation.z = Math.cos(angle) * 0.4;
    horn.castShadow = true;
    group.add(horn);
  }

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 8, 8), mat
  );
  head.position.y = 2.9;
  head.castShadow = true;
  group.add(head);

  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0xff00ff, emissive: 0xff00ff, emissiveIntensity: 5.0,
  });
  matArr.push(eyeMat);
  const eyePositions = [
    [-0.18, 3.0, -0.3], [0.18, 3.0, -0.3],
    [-0.1, 2.85, -0.35], [0.1, 2.85, -0.35],
  ];
  for (const [ex, ey, ez] of eyePositions) {
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 4, 4), eyeMat
    );
    eye.position.set(ex, ey, ez);
    group.add(eye);
  }

  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.1, 2.0, 6), mat
    );
    arm.position.set(side * 1.0, 1.8, 0);
    arm.rotation.z = side * 0.4;
    arm.castShadow = true;
    group.add(arm);
  }

  group.scale.setScalar(typeDef.scale);
  group.userData.archetype = 'butcher';
  return { group, materials: matArr };
}

// === MAIN BUILD FUNCTION ===
export function buildEnemyMesh(typeDef) {
  const mat = createEnemyMaterial(typeDef.color);
  mat.roughness = 0.7;
  mat.metalness = 0.1;

  if (typeDef.category === 'boss') {
    return buildBossMesh(typeDef, mat);
  }

  const archetype = getHorrorArchetype(typeDef);
  switch (archetype) {
    case 'screamer': return buildScreamerMesh(typeDef, mat);
    case 'shade': return buildShadeMesh(typeDef, mat);
    case 'butcher': return buildButcherMesh(typeDef, mat);
    default: return buildScreamerMesh(typeDef, mat);
  }
}

export { getHorrorArchetype };
