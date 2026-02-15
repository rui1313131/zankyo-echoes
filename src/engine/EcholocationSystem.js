import * as THREE from 'three';

const MAX_PARTICLES = 800;
const PARTICLE_LIFETIME = 5.0;

export class EcholocationSystem {
  constructor(scene) {
    this.scene = scene;
    this.pulses = [];
    this.cooldown = 0;
    this.cooldownMax = 1.5;
    this.pulseSpeed = 12;
    this.maxRadius = 25;

    this.revealMaterials = [];

    // --- Particle system for lingering echo dots ---
    this.particleCount = 0;
    this.particlePositions = new Float32Array(MAX_PARTICLES * 3);
    this.particleAlphas = new Float32Array(MAX_PARTICLES);
    this.particleBirthTimes = new Float32Array(MAX_PARTICLES);
    this.particleSizes = new Float32Array(MAX_PARTICLES);
    this.nextParticleIndex = 0;

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(this.particlePositions, 3));
    particleGeo.setAttribute('alpha', new THREE.BufferAttribute(this.particleAlphas, 1));
    particleGeo.setAttribute('size', new THREE.BufferAttribute(this.particleSizes, 1));

    const particleMat = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color(0.6, 0.7, 0.9) },
      },
      vertexShader: `
        attribute float alpha;
        attribute float size;
        varying float vAlpha;
        void main() {
          vAlpha = alpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (200.0 / -mvPosition.z);
          gl_PointSize = clamp(gl_PointSize, 1.0, 8.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        varying float vAlpha;
        void main() {
          // Soft circular particle
          float dist = length(gl_PointCoord - 0.5) * 2.0;
          float softEdge = 1.0 - smoothstep(0.3, 1.0, dist);
          if (softEdge < 0.01) discard;
          gl_FragColor = vec4(color, vAlpha * softEdge);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.particles = new THREE.Points(particleGeo, particleMat);
    this.particles.frustumCulled = false;
    this.scene.add(this.particles);
    this.particleGeometry = particleGeo;
    this.particleMaterial = particleMat;

    // Collision geometry references for raycasting particle placement
    this.colliders = [];
  }

  setColliders(meshes) {
    this.colliders = meshes;
  }

  registerMaterial(material) {
    this.revealMaterials.push(material);
  }

  canPulse() {
    return this.cooldown <= 0;
  }

  getCooldownPercent() {
    return Math.max(0, this.cooldown / this.cooldownMax);
  }

  emitPulse(origin) {
    if (this.cooldown > 0) return false;

    this.cooldown = this.cooldownMax;

    const pulse = {
      origin: origin.clone(),
      radius: 0,
      maxRadius: this.maxRadius,
      alive: true,
      age: 0,
      lastParticleRadius: 0,
    };

    this.pulses.push(pulse);

    // Visual pulse ring on ground
    const ringGeo = new THREE.RingGeometry(0.1, 0.3, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xcccccc,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(origin);
    ring.position.y = 0.01;
    this.scene.add(ring);
    pulse.ring = ring;
    pulse.ringMat = ringMat;

    // Spawn initial burst of particles near origin
    this.spawnParticleBurst(origin, 1.0, 15);

    return true;
  }

  spawnParticleBurst(center, radius, count) {
    const now = performance.now() * 0.001;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * radius;
      const x = center.x + Math.cos(angle) * r;
      const z = center.z + Math.sin(angle) * r;
      const y = Math.random() * 2.5 + 0.1;

      this.addParticle(x, y, z, now, 2.0 + Math.random() * 3.0);
    }
  }

  spawnParticlesAlongWavefront(pulse) {
    const now = performance.now() * 0.001;
    const count = 8;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = pulse.radius + (Math.random() - 0.5) * 1.5;

      const x = pulse.origin.x + Math.cos(angle) * r;
      const z = pulse.origin.z + Math.sin(angle) * r;
      const y = Math.random() * 3.0 + 0.05;

      this.addParticle(x, y, z, now, 1.5 + Math.random() * 2.5);
    }
  }

  addParticle(x, y, z, birthTime, size) {
    const idx = this.nextParticleIndex;
    const i3 = idx * 3;

    this.particlePositions[i3] = x;
    this.particlePositions[i3 + 1] = y;
    this.particlePositions[i3 + 2] = z;
    this.particleBirthTimes[idx] = birthTime;
    this.particleSizes[idx] = size;
    this.particleAlphas[idx] = 1.0;

    this.nextParticleIndex = (this.nextParticleIndex + 1) % MAX_PARTICLES;
    this.particleCount = Math.min(this.particleCount + 1, MAX_PARTICLES);
  }

  update(dt) {
    this.cooldown = Math.max(0, this.cooldown - dt);
    const now = performance.now() * 0.001;

    // Update pulses
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const pulse = this.pulses[i];
      pulse.radius += this.pulseSpeed * dt;
      pulse.age += dt;

      // Spawn particles along wavefront at intervals
      if (pulse.radius - pulse.lastParticleRadius > 1.5) {
        pulse.lastParticleRadius = pulse.radius;
        this.spawnParticlesAlongWavefront(pulse);
      }

      // Update ring visual
      if (pulse.ring) {
        const scale = pulse.radius * 2;
        pulse.ring.scale.set(scale, scale, scale);
        pulse.ringMat.opacity = Math.max(0, 0.25 * (1 - pulse.radius / pulse.maxRadius));
      }

      if (pulse.radius >= pulse.maxRadius) {
        pulse.alive = false;
        if (pulse.ring) {
          this.scene.remove(pulse.ring);
          pulse.ring.geometry.dispose();
          pulse.ringMat.dispose();
        }
        this.pulses.splice(i, 1);
      }
    }

    // Update particle alphas (fade over lifetime)
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const age = now - this.particleBirthTimes[i];
      if (age < 0 || age > PARTICLE_LIFETIME) {
        this.particleAlphas[i] = 0;
      } else {
        // Fade in quickly, linger, then fade out
        const fadeIn = Math.min(1.0, age * 5.0);
        const fadeOut = Math.max(0, 1.0 - (age / PARTICLE_LIFETIME));
        this.particleAlphas[i] = fadeIn * fadeOut * fadeOut; // quadratic fade out

        // Subtle drift upward
        this.particlePositions[i * 3 + 1] += dt * 0.02;
      }
    }

    // Mark geometry as needing update
    this.particleGeometry.attributes.position.needsUpdate = true;
    this.particleGeometry.attributes.alpha.needsUpdate = true;

    // Update particle material time
    this.particleMaterial.uniforms.time.value = now;
  }

  getRevealIntensity(worldPos) {
    let maxIntensity = 0;
    for (const pulse of this.pulses) {
      if (!pulse.alive) continue;
      const dist = worldPos.distanceTo(pulse.origin);
      const waveFront = pulse.radius;
      const waveWidth = 3.0;
      const distFromWave = Math.abs(dist - waveFront);
      if (distFromWave < waveWidth) {
        const falloff = 1 - (distFromWave / waveWidth);
        const ageFade = Math.max(0, 1 - pulse.age * 0.3);
        maxIntensity = Math.max(maxIntensity, falloff * ageFade);
      }
      if (dist < waveFront && dist < waveFront - waveWidth) {
        const linger = Math.max(0, 0.15 * (1 - pulse.age * 0.5));
        maxIntensity = Math.max(maxIntensity, linger);
      }
    }
    return maxIntensity;
  }

  getPulseData() {
    const data = [];
    for (const pulse of this.pulses) {
      if (pulse.alive) {
        data.push({
          origin: pulse.origin,
          radius: pulse.radius,
          maxRadius: pulse.maxRadius,
          age: pulse.age,
        });
      }
    }
    return data;
  }
}
