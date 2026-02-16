import * as THREE from 'three';
import { createEnemyMaterial } from '../shaders/echolocation.js';

// ===== ENEMY TYPE DEFINITIONS (20+ types) =====
export const ENEMY_TYPES = {
  // --- STALKERS (Fast, weak) ---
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

  // --- TANKS (Slow, armored) ---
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

  // --- CASTERS (Ranged, magical) ---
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

  // --- ELITES (Powerful mid-tier) ---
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

  // --- SPECIALS ---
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

  // --- BOSSES ---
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

// Build mesh based on enemy category — using MeshStandardMaterial
export function buildEnemyMesh(typeDef) {
  const group = new THREE.Group();
  const mat = createEnemyMaterial(typeDef.color);
  const matArr = [mat];

  switch (typeDef.category) {
    case 'stalker': {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 4), mat);
      body.scale.set(1, 0.5, 1.3);
      body.position.y = 0.3;
      group.add(body);
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), mat);
        leg.position.set(Math.cos(angle) * 0.3, 0.15, Math.sin(angle) * 0.3);
        leg.rotation.z = Math.cos(angle) * 0.5;
        group.add(leg);
      }
      // Glowing eyes
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: 3.0 });
      matArr.push(eyeMat);
      for (const side of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 4, 4), eyeMat);
        eye.position.set(side * 0.08, 0.35, -0.25);
        group.add(eye);
      }
      break;
    }
    case 'tank': {
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.6), mat);
      torso.position.y = 1.4;
      group.add(torso);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), mat);
      head.position.y = 2.2;
      group.add(head);
      for (const side of [-1, 1]) {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.5), mat);
        pad.position.set(side * 0.6, 1.8, 0);
        group.add(pad);
      }
      for (const side of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 1.0, 6), mat);
        leg.position.set(side * 0.25, 0.5, 0);
        group.add(leg);
      }
      // Glowing eyes
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0xff3300, emissive: 0xff3300, emissiveIntensity: 2.0 });
      matArr.push(eyeMat);
      for (const side of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 4), eyeMat);
        eye.position.set(side * 0.1, 2.25, -0.2);
        group.add(eye);
      }
      break;
    }
    case 'caster': {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), mat);
      core.position.y = 1.5;
      group.add(core);
      const robe = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.5, 6), mat);
      robe.position.y = 0.6;
      group.add(robe);
      const orbMat = createEnemyMaterial(typeDef.color + 0x222222);
      orbMat.emissiveIntensity = 2.0;
      matArr.push(orbMat);
      for (let i = 0; i < 3; i++) {
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 4, 4), orbMat);
        orb.position.y = 1.5;
        orb.userData.orbAngle = (i / 3) * Math.PI * 2;
        orb.userData.orbRadius = 0.6;
        group.add(orb);
      }
      break;
    }
    case 'elite': {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 2.0, 8), mat);
      body.position.y = 1.2;
      group.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 6), mat);
      head.position.y = 2.4;
      group.add(head);
      for (const side of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.4, 4), mat);
        horn.position.set(side * 0.2, 2.7, 0);
        horn.rotation.z = side * 0.3;
        group.add(horn);
      }
      for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 1.2, 4), mat);
        arm.position.set(side * 0.55, 1.5, 0);
        arm.rotation.z = side * 0.2;
        group.add(arm);
      }
      // Glowing eyes
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffff00, emissive: 0xffff00, emissiveIntensity: 3.0 });
      matArr.push(eyeMat);
      for (const side of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 4, 4), eyeMat);
        eye.position.set(side * 0.12, 2.5, -0.2);
        group.add(eye);
      }
      break;
    }
    case 'special': {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), mat);
      core.position.y = 1.0;
      group.add(core);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.05, 6, 12), mat);
      ring.position.y = 1.0;
      group.add(ring);
      break;
    }
    case 'boss': {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 10), mat);
      core.position.y = 2.0;
      group.add(core);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 2.5, 8), mat);
      body.position.y = 1.0;
      group.add(body);
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.8, 4), mat);
        spike.position.set(Math.cos(angle) * 0.4, 2.8, Math.sin(angle) * 0.4);
        spike.rotation.z = Math.cos(angle) * 0.3;
        group.add(spike);
      }
      for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 1.8, 6), mat);
        arm.position.set(side * 0.9, 1.8, 0);
        arm.rotation.z = side * 0.4;
        group.add(arm);
      }
      // Boss eyes — big and menacing
      const eyeMat = new THREE.MeshStandardMaterial({ color: 0xff00ff, emissive: 0xff00ff, emissiveIntensity: 4.0 });
      matArr.push(eyeMat);
      for (const side of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), eyeMat);
        eye.position.set(side * 0.2, 2.15, -0.4);
        group.add(eye);
      }
      break;
    }
  }

  group.scale.setScalar(typeDef.scale);
  return { group, materials: matArr };
}
