// Custom shader material that reveals geometry based on echolocation pulses
import * as THREE from 'three';

export const EchoShaderMaterial = {
  uniforms: {
    baseColor: { value: new THREE.Color(0.08, 0.08, 0.10) },
    revealColor: { value: new THREE.Color(0.7, 0.75, 0.9) },
    pulseOrigins: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
    pulseRadii: { value: [0, 0, 0, 0] },
    pulseAges: { value: [0, 0, 0, 0] },
    pulseCount: { value: 0 },
    time: { value: 0 },
    ambientReveal: { value: 0.15 },
  },

  vertexShader: `
    varying vec3 vWorldPosition;
    varying vec3 vNormal;
    varying vec2 vUv;

    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPos.xyz;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,

  fragmentShader: `
    uniform vec3 baseColor;
    uniform vec3 revealColor;
    uniform vec3 pulseOrigins[4];
    uniform float pulseRadii[4];
    uniform float pulseAges[4];
    uniform int pulseCount;
    uniform float time;
    uniform float ambientReveal;

    varying vec3 vWorldPosition;
    varying vec3 vNormal;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      float reveal = ambientReveal;
      vec3 color = baseColor;

      for (int i = 0; i < 4; i++) {
        if (i >= pulseCount) break;

        float dist = distance(vWorldPosition, pulseOrigins[i]);
        float waveFront = pulseRadii[i];
        float waveWidth = 3.0;

        // Sharp wavefront reveal
        float distFromWave = abs(dist - waveFront);
        if (distFromWave < waveWidth) {
          float falloff = 1.0 - (distFromWave / waveWidth);
          falloff = pow(falloff, 1.5);
          float ageFade = max(0.0, 1.0 - pulseAges[i] * 0.25);
          reveal = max(reveal, falloff * ageFade);
        }

        // Wavefront edge glow
        float edgeDist = abs(dist - waveFront);
        if (edgeDist < 0.3) {
          float edgeGlow = 1.0 - edgeDist / 0.3;
          reveal = max(reveal, edgeGlow * 0.8);
          color = mix(color, vec3(0.9, 0.95, 1.0), edgeGlow * 0.5);
        }

        // Lingering reveal
        if (dist < waveFront - waveWidth) {
          float linger = max(0.0, 0.12 * (1.0 - pulseAges[i] * 0.4));
          reveal = max(reveal, linger);
        }
      }

      // Surface detail via noise
      float detail = noise(vWorldPosition.xz * 2.0 + time * 0.1) * 0.15;
      float edgeNoise = noise(vWorldPosition.xz * 8.0) * 0.05;

      // Simple lighting based on normal
      float lighting = max(0.3, dot(vNormal, normalize(vec3(0.0, 1.0, 0.2))));

      vec3 finalColor = mix(baseColor, revealColor * lighting, reveal);
      finalColor += detail * reveal;
      finalColor += edgeNoise * reveal;

      // Slight color variation based on height
      finalColor += vec3(0.02, 0.0, 0.03) * vWorldPosition.y * reveal;

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
};

export function createEchoMaterial(color) {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      baseColor: { value: new THREE.Color(0.08, 0.08, 0.10) },
      revealColor: { value: new THREE.Color(color || 0xb0b8cc) },
      pulseOrigins: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
      pulseRadii: { value: [0, 0, 0, 0] },
      pulseAges: { value: [0, 0, 0, 0] },
      pulseCount: { value: 0 },
      time: { value: 0 },
      ambientReveal: { value: 0.15 },
    },
    vertexShader: EchoShaderMaterial.vertexShader,
    fragmentShader: EchoShaderMaterial.fragmentShader,
  });
  return mat;
}

export function updateEchoMaterials(materials, pulseData, time) {
  const origins = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const radii = [0, 0, 0, 0];
  const ages = [0, 0, 0, 0];

  for (let i = 0; i < Math.min(pulseData.length, 4); i++) {
    origins[i].copy(pulseData[i].origin);
    radii[i] = pulseData[i].radius;
    ages[i] = pulseData[i].age;
  }

  for (const mat of materials) {
    mat.uniforms.pulseOrigins.value = origins;
    mat.uniforms.pulseRadii.value = radii;
    mat.uniforms.pulseAges.value = ages;
    mat.uniforms.pulseCount.value = pulseData.length;
    mat.uniforms.time.value = time;
  }
}
