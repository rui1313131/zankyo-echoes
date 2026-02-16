import * as THREE from 'three';

// ========== EARTH (Chi) — Golden crystalline geo-shaders ==========
export function createEarthShieldMesh(scene, position) {
  const group = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, opacity: { value: 1.0 } },
    vertexShader: `
      uniform float time;
      varying vec3 vNormal; varying vec3 vPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPos = position;
        vec3 p = position;
        p += normal * sin(p.y * 8.0 + time * 3.0) * 0.05;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float time; uniform float opacity;
      varying vec3 vNormal; varying vec3 vPos;
      void main() {
        float edge = pow(1.0 - abs(dot(vNormal, vec3(0,0,1))), 2.0);
        vec3 gold = vec3(0.85, 0.65, 0.13);
        vec3 crystal = vec3(1.0, 0.9, 0.5);
        float shimmer = sin(vPos.y * 20.0 + time * 5.0) * 0.5 + 0.5;
        vec3 col = mix(gold, crystal, shimmer * 0.4 + edge * 0.3);
        col += edge * vec3(1.0, 0.85, 0.3) * 0.5;
        float lines = abs(sin(vPos.y * 30.0 + time * 2.0)) * 0.15;
        col += lines;
        gl_FragColor = vec4(col, opacity * (0.5 + edge * 0.5));
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
  });
  // Hexagonal shield panels
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const geo = new THREE.BoxGeometry(0.8, 1.2, 0.08);
    const panel = new THREE.Mesh(geo, mat);
    panel.position.set(Math.cos(angle) * 1.2, 0, Math.sin(angle) * 1.2);
    panel.lookAt(0, 0, 0);
    group.add(panel);
  }
  group.position.copy(position);
  group.userData = { mat, lifetime: 3, age: 0, type: 'earth_shield' };
  scene.add(group);
  return group;
}

// ========== WATER (Sui) — Blue ice shards ==========
export function createWaterShardMesh(scene, origin, direction) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, opacity: { value: 1.0 } },
    vertexShader: `
      varying vec3 vPos; varying vec3 vNorm;
      void main() {
        vPos = position; vNorm = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform float time; uniform float opacity;
      varying vec3 vPos; varying vec3 vNorm;
      void main() {
        float fresnel = pow(1.0 - abs(dot(vNorm, vec3(0,0,1))), 3.0);
        vec3 ice = vec3(0.4, 0.7, 0.95);
        vec3 deep = vec3(0.1, 0.2, 0.5);
        vec3 col = mix(deep, ice, fresnel);
        col += vec3(0.3, 0.5, 0.8) * fresnel * 0.5;
        float sparkle = step(0.97, fract(sin(dot(vPos.xy * 50.0, vec2(12.9, 78.2))) * 43758.5));
        col += sparkle * vec3(0.8, 0.9, 1.0);
        gl_FragColor = vec4(col, opacity * (0.6 + fresnel * 0.4));
      }`,
    transparent: true, depthWrite: false,
  });
  const geo = new THREE.ConeGeometry(0.08, 0.5, 4);
  geo.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(origin);
  const target = origin.clone().add(direction);
  mesh.lookAt(target);
  mesh.userData = {
    mat, velocity: direction.clone().normalize().multiplyScalar(25),
    lifetime: 2, age: 0, type: 'water_shard', damage: 8, hit: false,
  };
  scene.add(mesh);
  return mesh;
}

// ========== FIRE (Ka) — Explosive AOE blast ==========
export function createFireBlastMesh(scene, position) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, radius: { value: 0 }, maxRadius: { value: 5.0 } },
    vertexShader: `
      uniform float time; uniform float radius;
      varying vec3 vPos; varying float vDist;
      void main() {
        vPos = position;
        vDist = length(position.xz);
        vec3 p = position;
        p.y += sin(length(p.xz) * 5.0 - time * 10.0) * 0.2 * step(vDist, radius);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float time; uniform float radius; uniform float maxRadius;
      varying vec3 vPos; varying float vDist;
      void main() {
        float ring = 1.0 - smoothstep(radius - 0.5, radius, vDist);
        float edge = smoothstep(radius - 1.0, radius, vDist) * ring;
        vec3 core = vec3(1.0, 0.95, 0.6);
        vec3 flame = vec3(1.0, 0.4, 0.05);
        vec3 outer = vec3(0.6, 0.1, 0.0);
        vec3 col = mix(outer, flame, ring);
        col = mix(col, core, edge * 0.5);
        float flicker = sin(vPos.x * 15.0 + time * 20.0) * sin(vPos.z * 15.0 + time * 18.0) * 0.2;
        col += flicker;
        float alpha = ring * (1.0 - radius / maxRadius) * 0.8;
        gl_FragColor = vec4(col, alpha);
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(12, 12, 40, 40);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(position);
  mesh.position.y = 0.05;
  mesh.userData = { mat, lifetime: 1.5, age: 0, type: 'fire_blast', damage: 25, maxRadius: 5 };
  scene.add(mesh);
  return mesh;
}

// ========== WIND (Fu) — Green trail wind blades ==========
export function createWindBladeMesh(scene, origin, direction) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, opacity: { value: 1.0 } },
    vertexShader: `
      uniform float time;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        vUv = uv; vPos = position;
        vec3 p = position;
        p.y += sin(p.x * 10.0 + time * 15.0) * 0.03;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float time; uniform float opacity;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        float trail = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x);
        float edge = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
        vec3 green = vec3(0.2, 0.9, 0.3);
        vec3 teal = vec3(0.1, 0.7, 0.6);
        vec3 col = mix(teal, green, trail);
        float streak = sin(vUv.x * 30.0 - time * 20.0) * 0.3 + 0.7;
        col *= streak;
        col += vec3(0.5, 1.0, 0.5) * pow(edge * trail, 2.0) * 0.3;
        gl_FragColor = vec4(col, opacity * trail * edge * 0.7);
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(0.6, 0.12, 8, 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(origin);
  const target = origin.clone().add(direction);
  mesh.lookAt(target);
  mesh.userData = {
    mat, velocity: direction.clone().normalize().multiplyScalar(35),
    lifetime: 1.0, age: 0, type: 'wind_blade', damage: 5, hit: false,
  };
  scene.add(mesh);
  return mesh;
}

// ========== VOID (Ku) — Gravity well distortion ==========
export function createVoidWellMesh(scene, position) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, power: { value: 0 } },
    vertexShader: `
      uniform float time; uniform float power;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        vUv = uv; vPos = position;
        vec3 p = position;
        float dist = length(p.xz);
        p.y -= power * 2.0 * exp(-dist * 0.5);
        p.y += sin(dist * 8.0 - time * 6.0) * 0.1 * power;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float time; uniform float power;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        float dist = length(vPos.xz);
        float ring = sin(dist * 6.0 - time * 8.0) * 0.5 + 0.5;
        vec3 dark = vec3(0.05, 0.0, 0.1);
        vec3 purple = vec3(0.4, 0.0, 0.6);
        vec3 edge = vec3(0.6, 0.2, 0.8);
        float fade = exp(-dist * 0.3);
        vec3 col = mix(dark, purple, ring * fade);
        col += edge * pow(fade, 3.0) * 0.4;
        float spiral = sin(atan(vPos.z, vPos.x) * 3.0 + time * 4.0 - dist * 2.0) * 0.2;
        col += spiral * purple * fade;
        gl_FragColor = vec4(col, power * fade * 0.8);
      }`,
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
  });
  const geo = new THREE.PlaneGeometry(10, 10, 30, 30);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(position);
  mesh.position.y = 0.1;
  mesh.userData = { mat, lifetime: 4, age: 0, type: 'void_well', damage: 3, pullRadius: 6, pullForce: 5 };
  scene.add(mesh);
  return mesh;
}

// Update all active ability visuals
export function updateAbilityMesh(mesh, dt) {
  const d = mesh.userData;
  d.age += dt;
  d.mat.uniforms.time.value += dt;

  if (d.type === 'earth_shield') {
    d.mat.uniforms.opacity.value = Math.max(0, 1 - d.age / d.lifetime);
    mesh.rotation.y += dt * 0.5;
  } else if (d.type === 'water_shard' || d.type === 'wind_blade') {
    mesh.position.add(d.velocity.clone().multiplyScalar(dt));
    d.mat.uniforms.opacity.value = Math.max(0, 1 - d.age / d.lifetime);
  } else if (d.type === 'fire_blast') {
    const r = (d.age / d.lifetime) * d.maxRadius;
    d.mat.uniforms.radius.value = r;
  } else if (d.type === 'void_well') {
    const ramp = Math.min(1, d.age * 2);
    const fade = Math.max(0, 1 - (d.age - d.lifetime + 1));
    d.mat.uniforms.power.value = ramp * fade;
  }
  return d.age < d.lifetime;
}
