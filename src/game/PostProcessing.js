import * as THREE from 'three';

export class PostProcessing {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.fear = 0;
    this.pulseFlash = 0; // bright flash on pulse

    // Render target
    this.renderTarget = new THREE.WebGLRenderTarget(
      window.innerWidth,
      window.innerHeight,
      {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
      }
    );

    // Fullscreen post-process
    this.postScene = new THREE.Scene();
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.postMaterial = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        time: { value: 0 },
        fear: { value: 0 },
        pulseFlash: { value: 0 },
        resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float time;
        uniform float fear;
        uniform float pulseFlash;
        uniform vec2 resolution;
        varying vec2 vUv;

        // --- Noise functions for film grain ---
        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float hash13(vec3 p3) {
          p3 = fract(p3 * 0.1031);
          p3 += dot(p3, p3.zyx + 31.32);
          return fract((p3.x + p3.y) * p3.z);
        }

        // Improved film grain — photographic noise pattern
        float filmGrain(vec2 uv, float t) {
          // Temporal variation
          float seed = dot(uv, vec2(12.9898, 78.233)) + t;
          float g1 = hash12(uv * resolution + floor(t * 24.0));
          float g2 = hash12(uv * resolution * 1.5 + floor(t * 24.0) + 100.0);
          // Mix two octaves for more organic grain
          return (g1 * 0.7 + g2 * 0.3) - 0.5;
        }

        void main() {
          vec2 uv = vUv;
          vec2 center = uv - 0.5;

          // === LENS DISTORTION (subtle barrel) ===
          float distortAmount = 0.02 + fear * 0.03;
          float r2 = dot(center, center);
          vec2 distortedUv = uv + center * r2 * distortAmount;

          // === CHROMATIC ABERRATION ===
          // Radial CA — stronger at edges, increases with fear
          float caDist = length(center);
          float caBase = 0.0015 + fear * 0.006 + pulseFlash * 0.003;
          float caAmount = caBase * (1.0 + caDist * 3.0);
          vec2 caDir = normalize(center + 0.0001);

          float r = texture2D(tDiffuse, distortedUv + caDir * caAmount).r;
          float g = texture2D(tDiffuse, distortedUv).g;
          float b = texture2D(tDiffuse, distortedUv - caDir * caAmount).b;
          vec3 color = vec3(r, g, b);

          // === BLOOM (fake) — bright areas bleed ===
          vec3 bloom = vec3(0.0);
          float bloomSize = 0.003;
          for (int i = 0; i < 6; i++) {
            float angle = float(i) * 1.0472; // 60 degrees
            vec2 offset = vec2(cos(angle), sin(angle)) * bloomSize;
            bloom += texture2D(tDiffuse, distortedUv + offset).rgb;
          }
          bloom = bloom / 6.0;
          // Only bloom bright areas
          float brightness = dot(bloom, vec3(0.299, 0.587, 0.114));
          float bloomMask = smoothstep(0.15, 0.5, brightness);
          color += bloom * bloomMask * 0.3;

          // === VIGNETTE (dynamic, fear-responsive) ===
          float vignetteRadius = 0.45 - fear * 0.12;
          float vignetteSoft = 0.55 + fear * 0.15;
          float vignette = 1.0 - smoothstep(vignetteRadius, vignetteRadius + vignetteSoft, length(center) * 1.6);
          // Asymmetric vignette — slightly shifted for unease
          float vignetteShift = sin(time * 0.3) * fear * 0.03;
          float vignette2 = 1.0 - smoothstep(vignetteRadius, vignetteRadius + vignetteSoft,
            length(center + vec2(vignetteShift, vignetteShift * 0.5)) * 1.6);
          vignette = min(vignette, vignette2);
          color *= vignette;

          // === FILM GRAIN (photographic, temporal) ===
          float grainStrength = 0.06 + fear * 0.06;
          float grain = filmGrain(uv, time) * grainStrength;
          // Grain is stronger in dark areas (like real film)
          float luma = dot(color, vec3(0.299, 0.587, 0.114));
          float grainLumaScale = mix(1.5, 0.5, luma);
          color += grain * grainLumaScale;

          // === SCANLINES (CRT / PS3 output) ===
          float scanlineIntensity = 0.03 + fear * 0.02;
          float scanline = sin(uv.y * resolution.y * 0.8) * scanlineIntensity;
          // Horizontal scanlines with slight variation
          float scanline2 = sin(uv.y * resolution.y * 1.6 + time * 2.0) * 0.01;
          color -= scanline + scanline2;

          // === COLOR GRADING (cold, horror palette) ===
          // Shadows pull to deep blue
          color.b += (1.0 - luma) * 0.03;
          // Midtones slightly desaturated
          float gray = dot(color, vec3(0.299, 0.587, 0.114));
          color = mix(color, vec3(gray), 0.15 + fear * 0.35);
          // Highlights slightly warm (contrast)
          color.r += luma * 0.01;

          // === FEAR EFFECTS ===
          // Red tint bleeds in from edges
          float fearEdge = smoothstep(0.3, 0.8, length(center) * 1.5) * fear;
          color.r += fearEdge * 0.08;
          color.g -= fearEdge * 0.02;
          color.b -= fearEdge * 0.02;

          // Fear flicker — random brightness drops
          float fearFlicker = 1.0 - step(0.98, hash13(vec3(floor(time * 12.0), 0.0, 0.0))) * fear * 0.3;
          color *= fearFlicker;

          // === PULSE FLASH ===
          color += pulseFlash * vec3(0.08, 0.09, 0.12);

          // === FINAL CLAMP ===
          color = clamp(color, 0.0, 1.0);

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    const quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      this.postMaterial
    );
    this.postScene.add(quad);

    window.addEventListener('resize', () => {
      this.renderTarget.setSize(window.innerWidth, window.innerHeight);
      this.postMaterial.uniforms.resolution.value.set(window.innerWidth, window.innerHeight);
    });
  }

  setFear(level) {
    this.fear = level;
  }

  triggerPulseFlash() {
    this.pulseFlash = 1.0;
  }

  render() {
    // Decay pulse flash
    this.pulseFlash = Math.max(0, this.pulseFlash - 0.03);

    // Render scene to texture
    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);

    // Apply post-processing
    this.postMaterial.uniforms.tDiffuse.value = this.renderTarget.texture;
    this.postMaterial.uniforms.time.value = performance.now() * 0.001;
    this.postMaterial.uniforms.fear.value = this.fear;
    this.postMaterial.uniforms.pulseFlash.value = this.pulseFlash;

    this.renderer.render(this.postScene, this.postCamera);
  }
}
