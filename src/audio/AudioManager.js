export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.initialized = false;
    this.listener = null; // for spatial audio
  }

  async init() {
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.7;
    this.masterGain.connect(this.ctx.destination);

    // Set up listener for 3D audio (HRTF)
    this.listener = this.ctx.listener;
    if (this.listener.positionX) {
      this.listener.positionX.value = 0;
      this.listener.positionY.value = 1.6;
      this.listener.positionZ.value = 0;
      this.listener.forwardX.value = 0;
      this.listener.forwardY.value = 0;
      this.listener.forwardZ.value = -1;
      this.listener.upX.value = 0;
      this.listener.upY.value = 1;
      this.listener.upZ.value = 0;
    }

    this.initialized = true;
  }

  // Update listener position/orientation to match camera
  updateListener(position, forward, up) {
    if (!this.initialized || !this.listener) return;

    if (this.listener.positionX) {
      this.listener.positionX.value = position.x;
      this.listener.positionY.value = position.y;
      this.listener.positionZ.value = position.z;
      this.listener.forwardX.value = forward.x;
      this.listener.forwardY.value = forward.y;
      this.listener.forwardZ.value = forward.z;
      this.listener.upX.value = up.x;
      this.listener.upY.value = up.y;
      this.listener.upZ.value = up.z;
    } else {
      // Fallback for older browsers
      this.listener.setPosition(position.x, position.y, position.z);
      this.listener.setOrientation(forward.x, forward.y, forward.z, up.x, up.y, up.z);
    }
  }

  // Create a 3D spatial panner node at a world position
  createSpatialPanner(x, y, z) {
    const panner = this.ctx.createPanner();
    panner.panningModel = 'HRTF';
    panner.distanceModel = 'inverse';
    panner.refDistance = 1;
    panner.maxDistance = 30;
    panner.rolloffFactor = 1.5;
    panner.coneInnerAngle = 360;
    panner.coneOuterAngle = 360;
    panner.coneOuterGain = 0.4;

    if (panner.positionX) {
      panner.positionX.value = x;
      panner.positionY.value = y;
      panner.positionZ.value = z;
    } else {
      panner.setPosition(x, y, z);
    }

    return panner;
  }

  // Echolocation pulse sound
  playPulse() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    // Main pulse — low thud
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.3);
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);

    // High click
    const click = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(2000, now);
    click.frequency.exponentialRampToValueAtTime(400, now + 0.08);
    clickGain.gain.setValueAtTime(0.15, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    click.connect(clickGain);
    clickGain.connect(this.masterGain);
    click.start(now);
    click.stop(now + 0.1);

    // Reverb echoes
    for (let i = 0; i < 4; i++) {
      const echo = this.ctx.createOscillator();
      const echoGain = this.ctx.createGain();
      echo.type = 'sine';
      const delay = 0.12 + i * 0.1;
      echo.frequency.setValueAtTime(60 - i * 8, now + delay);
      echo.frequency.exponentialRampToValueAtTime(20, now + delay + 0.3);
      echoGain.gain.setValueAtTime(0.12 / (i + 1), now + delay);
      echoGain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.4);
      echo.connect(echoGain);
      echoGain.connect(this.masterGain);
      echo.start(now + delay);
      echo.stop(now + delay + 0.4);
    }

    // Metallic ring (temple bell quality)
    const ring = this.ctx.createOscillator();
    const ringGain = this.ctx.createGain();
    ring.type = 'sine';
    ring.frequency.setValueAtTime(440, now);
    ring.frequency.exponentialRampToValueAtTime(220, now + 0.6);
    ringGain.gain.setValueAtTime(0.04, now);
    ringGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    const ringFilter = this.ctx.createBiquadFilter();
    ringFilter.type = 'bandpass';
    ringFilter.frequency.setValueAtTime(350, now);
    ringFilter.Q.setValueAtTime(8, now);
    ring.connect(ringFilter);
    ringFilter.connect(ringGain);
    ringGain.connect(this.masterGain);
    ring.start(now);
    ring.stop(now + 0.8);
  }

  // Ambient drone — continuous eerie background
  startAmbientDrone() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    // Low drone
    this.drone = this.ctx.createOscillator();
    this.droneGain = this.ctx.createGain();
    this.drone.type = 'sawtooth';
    this.drone.frequency.setValueAtTime(35, now);
    this.droneGain.gain.setValueAtTime(0.03, now);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(100, now);
    filter.Q.setValueAtTime(2, now);
    this.drone.connect(filter);
    filter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
    this.drone.start(now);

    // Second drone — detuned
    this.drone2 = this.ctx.createOscillator();
    this.drone2Gain = this.ctx.createGain();
    this.drone2.type = 'sine';
    this.drone2.frequency.setValueAtTime(36.5, now);
    this.drone2Gain.gain.setValueAtTime(0.02, now);
    const filter2 = this.ctx.createBiquadFilter();
    filter2.type = 'lowpass';
    filter2.frequency.setValueAtTime(80, now);
    this.drone2.connect(filter2);
    filter2.connect(this.drone2Gain);
    this.drone2Gain.connect(this.masterGain);
    this.drone2.start(now);

    // Third drone — sub-bass pulse
    this.drone3 = this.ctx.createOscillator();
    this.drone3Gain = this.ctx.createGain();
    this.drone3.type = 'sine';
    this.drone3.frequency.setValueAtTime(22, now);
    this.drone3Gain.gain.setValueAtTime(0.015, now);
    this.drone3.connect(this.drone3Gain);
    this.drone3Gain.connect(this.masterGain);
    this.drone3.start(now);

    this.startWhispers();
  }

  startWhispers() {
    this.whisperInterval = setInterval(() => {
      if (Math.random() > 0.3) return;
      this.playWhisper();
    }, 4000 + Math.random() * 6000);
  }

  playWhisper() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const duration = 1 + Math.random() * 2;

    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(800 + Math.random() * 2000, now);
    bandpass.Q.setValueAtTime(5 + Math.random() * 10, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.3);
    gain.gain.linearRampToValueAtTime(0.02, now + duration * 0.7);
    gain.gain.linearRampToValueAtTime(0, now + duration);

    const panner = this.ctx.createStereoPanner();
    panner.pan.setValueAtTime(Math.random() * 2 - 1, now);

    source.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(panner);
    panner.connect(this.masterGain);
    source.start(now);
    source.stop(now + duration);
  }

  // --- 3D SPATIAL ghost presence sound ---
  // ghostPos: {x, y, z} world position of the ghost
  playGhostPresence3D(ghostPos, intensity) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    const panner = this.createSpatialPanner(ghostPos.x, ghostPos.y, ghostPos.z);

    // Eerie dissonant tone
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 180 + Math.random() * 100;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.linearRampToValueAtTime(baseFreq + (Math.random() - 0.5) * 60, now + 2);
    gain.gain.setValueAtTime(0.08 * intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 2);

    // Secondary — detuned for beating/dissonance
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(baseFreq + 3, now); // 3Hz detune
    gain2.gain.setValueAtTime(0.06 * intensity, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 2);
    osc2.connect(gain2);
    gain2.connect(panner);
    osc2.start(now);
    osc2.stop(now + 2);

    // Breathy noise at ghost position
    const noiseDur = 1.5;
    const noiseSize = this.ctx.sampleRate * noiseDur;
    const noiseBuf = this.ctx.createBuffer(1, noiseSize, this.ctx.sampleRate);
    const noiseData = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseSize; i++) {
      noiseData[i] = (Math.random() * 2 - 1) * 0.3;
    }
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuf;
    const noiseBand = this.ctx.createBiquadFilter();
    noiseBand.type = 'bandpass';
    noiseBand.frequency.setValueAtTime(600, now);
    noiseBand.Q.setValueAtTime(3, now);
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(0.05 * intensity, now + 0.2);
    noiseGain.gain.linearRampToValueAtTime(0, now + noiseDur);
    noiseSource.connect(noiseBand);
    noiseBand.connect(noiseGain);
    noiseGain.connect(panner);
    noiseSource.start(now);
    noiseSource.stop(now + noiseDur);
  }

  // 3D spatial ghost whisper (directional)
  playGhostWhisper3D(ghostPos) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const duration = 0.8 + Math.random() * 1.0;

    const panner = this.createSpatialPanner(ghostPos.x, ghostPos.y, ghostPos.z);

    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1200 + Math.random() * 1500, now);
    bp.Q.setValueAtTime(8 + Math.random() * 8, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.1);
    gain.gain.linearRampToValueAtTime(0, now + duration);
    source.connect(bp);
    bp.connect(gain);
    gain.connect(panner);
    panner.connect(this.masterGain);
    source.start(now);
    source.stop(now + duration);
  }

  // 3D spatial ghost footstep
  playGhostStep3D(ghostPos) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    const panner = this.createSpatialPanner(ghostPos.x, ghostPos.y, ghostPos.z);

    const bufferSize = this.ctx.sampleRate * 0.12;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / this.ctx.sampleRate;
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 40);
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(200, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    source.connect(lp);
    lp.connect(gain);
    gain.connect(panner);
    panner.connect(this.masterGain);
    source.start(now);
    source.stop(now + 0.15);
  }

  // Jump scare sound (non-spatial — overwhelming)
  playJumpScare() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    for (let i = 0; i < 5; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i < 2 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(200 + i * 150 + Math.random() * 100, now);
      osc.frequency.linearRampToValueAtTime(100 + Math.random() * 50, now + 0.8);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6 + i * 0.1);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.8 + i * 0.1);
    }

    // Noise burst
    const bufferSize = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.3, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    source.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    source.start(now);
    source.stop(now + 0.3);
  }

  playCollect() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const notes = [523, 659, 784];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.1);
      gain.gain.setValueAtTime(0.1, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.5);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.5);
    });
  }

  playFootstep() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.1;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / this.ctx.sampleRate;
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 30);
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300 + Math.random() * 200, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start(now);
    source.stop(now + 0.15);
  }

  playHeartbeat(rate) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    for (let beat = 0; beat < 2; beat++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const offset = beat * 0.15;
      osc.frequency.setValueAtTime(beat === 0 ? 50 : 40, now + offset);
      gain.gain.setValueAtTime(0.15 * rate, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.2);
    }
  }

  // Pain gasp — plays when player takes damage
  playPainGasp() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    // Breathy gasp (filtered noise)
    const dur = 0.35;
    const bufSize = this.ctx.sampleRate * dur;
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const t = i / this.ctx.sampleRate;
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 6) * 0.8;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(900, now);
    bp.Q.setValueAtTime(2, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.2, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + dur);

    // Low grunt undertone
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.25);
    og.gain.setValueAtTime(0.12, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(og);
    og.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  // === ARCHETYPE ENEMY SOUNDS ===

  // Screamer — high-pitched shriek burst
  playScreamerShriek(pos) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const panner = pos ? this.createSpatialPanner(pos.x, pos.y || 1.0, pos.z) : null;
    const dest = panner || this.masterGain;
    if (panner) panner.connect(this.masterGain);

    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1800 + i * 400 + Math.random() * 300, now);
      osc.frequency.linearRampToValueAtTime(2500 + Math.random() * 500, now + 0.15);
      osc.frequency.linearRampToValueAtTime(800, now + 0.4);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(g); g.connect(dest);
      osc.start(now); osc.stop(now + 0.4);
    }
    // Noise burst
    const dur = 0.2;
    const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000;
    const ng = this.ctx.createGain(); ng.gain.setValueAtTime(0.12, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(hp); hp.connect(ng); ng.connect(dest);
    src.start(now); src.stop(now + dur);
  }

  // Shade — low, persistent hum/drone
  playShadeHum(pos) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const panner = pos ? this.createSpatialPanner(pos.x, pos.y || 1.5, pos.z) : null;
    const dest = panner || this.masterGain;
    if (panner) panner.connect(this.masterGain);

    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(60 + Math.random() * 20, now);
    g.gain.setValueAtTime(0.06, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.5);
    g.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    osc.connect(g); g.connect(dest);
    osc.start(now); osc.stop(now + 2.0);

    // Detuned second tone for dissonance
    const osc2 = this.ctx.createOscillator();
    const g2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(63 + Math.random() * 10, now);
    g2.gain.setValueAtTime(0.04, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    osc2.connect(g2); g2.connect(dest);
    osc2.start(now); osc2.stop(now + 2.0);
  }

  // Butcher — metallic chain drag rhythm
  playButcherChains(pos) {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const panner = pos ? this.createSpatialPanner(pos.x, pos.y || 1.0, pos.z) : null;
    const dest = panner || this.masterGain;
    if (panner) panner.connect(this.masterGain);

    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.15;
      const dur = 0.12;
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let j = 0; j < d.length; j++) {
        const tt = j / this.ctx.sampleRate;
        d[j] = (Math.random() * 2 - 1) * Math.exp(-tt * 25) * 0.5;
      }
      const src = this.ctx.createBufferSource(); src.buffer = buf;
      const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2000 + Math.random() * 3000, t);
      bp.Q.setValueAtTime(4, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(bp); bp.connect(g); g.connect(dest);
      src.start(t); src.stop(t + dur);
    }
    // Heavy thud undertone
    const osc = this.ctx.createOscillator(); const og = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(40, now);
    og.gain.setValueAtTime(0.15, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(og); og.connect(dest);
    osc.start(now); osc.stop(now + 0.5);
  }

  // Death jumpscare — bone crunch + scream (plays before game over)
  playDeathCrunch() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;

    // Bone crunch (layered noise + impacts)
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.08;
      const dur = 0.15;
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let j = 0; j < d.length; j++) {
        const tt = j / this.ctx.sampleRate;
        d[j] = (Math.random() * 2 - 1) * Math.exp(-tt * 15);
      }
      const src = this.ctx.createBufferSource(); src.buffer = buf;
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass';
      lp.frequency.setValueAtTime(800 + i * 300, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.3, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(lp); lp.connect(g); g.connect(this.masterGain);
      src.start(t); src.stop(t + dur);
    }

    // Scream — multi-oscillator dissonant shriek
    for (let i = 0; i < 4; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = i < 2 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(300 + i * 200 + Math.random() * 150, now);
      osc.frequency.linearRampToValueAtTime(100, now + 1.5);
      g.gain.setValueAtTime(0.2, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc.connect(g); g.connect(this.masterGain);
      osc.start(now); osc.stop(now + 1.5);
    }

    // Heavy impact bass
    const bass = this.ctx.createOscillator();
    const bg = this.ctx.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(30, now);
    bg.gain.setValueAtTime(0.4, now);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    bass.connect(bg); bg.connect(this.masterGain);
    bass.start(now); bass.stop(now + 0.8);
  }

  // Door creak
  playDoorCreak() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    const dur = 0.6;
    const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / this.ctx.sampleRate;
      d[i] = Math.sin(t * 400 + Math.sin(t * 50) * 3) * Math.exp(-t * 3) * 0.3;
    }
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass';
    bp.frequency.setValueAtTime(600, now); bp.Q.setValueAtTime(3, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp); bp.connect(g); g.connect(this.masterGain);
    src.start(now); src.stop(now + dur);
  }

  // Heartbeat loop (used when hiding)
  playHidingHeartbeat() {
    if (!this.initialized) return;
    const now = this.ctx.currentTime;
    // 4 beats
    for (let b = 0; b < 4; b++) {
      const t = now + b * 0.8;
      for (let beat = 0; beat < 2; beat++) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const offset = beat * 0.15;
        osc.frequency.setValueAtTime(beat === 0 ? 55 : 42, t + offset);
        g.gain.setValueAtTime(0.25, t + offset);
        g.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.18);
        osc.connect(g); g.connect(this.masterGain);
        osc.start(t + offset); osc.stop(t + offset + 0.25);
      }
    }
  }

  dispose() {
    if (this.whisperInterval) clearInterval(this.whisperInterval);
    if (this.drone) this.drone.stop();
    if (this.drone2) this.drone2.stop();
    if (this.drone3) this.drone3.stop();
    if (this.ctx) this.ctx.close();
  }
}
