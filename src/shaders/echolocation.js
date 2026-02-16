import * as THREE from 'three';

// ===== STANDARD MATERIAL SYSTEM (replaces echo shader) =====
// All materials now use MeshStandardMaterial for proper light/shadow response

export function createEchoMaterial(color) {
  const c = new THREE.Color(color || 0x556677);
  const mat = new THREE.MeshStandardMaterial({
    color: c,
    roughness: 0.85,
    metalness: 0.1,
    emissive: c.clone().multiplyScalar(0.03),
    emissiveIntensity: 0.5,
  });
  return mat;
}

// Create a visually distinct material for dungeon surfaces
export function createDungeonMaterial(color, opts = {}) {
  const c = new THREE.Color(color || 0x333340);
  return new THREE.MeshStandardMaterial({
    color: c,
    roughness: opts.roughness || 0.9,
    metalness: opts.metalness || 0.05,
    emissive: c.clone().multiplyScalar(0.02),
    emissiveIntensity: 0.3,
    side: opts.side || THREE.FrontSide,
  });
}

// Enemy material — slightly emissive so they're visible in flashlight
export function createEnemyMaterial(color) {
  const c = new THREE.Color(color);
  return new THREE.MeshStandardMaterial({
    color: c,
    roughness: 0.6,
    metalness: 0.2,
    emissive: c.clone().multiplyScalar(0.08),
    emissiveIntensity: 1.0,
  });
}
