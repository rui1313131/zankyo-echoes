import * as THREE from 'three';

export class Camera {
  constructor() {
    this.camera = new THREE.PerspectiveCamera(
      70, // slightly wide FOV for horror
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    this.camera.position.set(0, 1.6, 0); // eye height

    // Head bob parameters
    this.bobTime = 0;
    this.bobIntensity = 0;
    this.baseFov = 70;

    // Fear effect
    this.fearIntensity = 0;

    window.addEventListener('resize', () => this.onResize());
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
  }

  update(dt, isMoving, fearLevel) {
    // Head bob when walking
    if (isMoving) {
      this.bobIntensity = Math.min(this.bobIntensity + dt * 3, 1);
    } else {
      this.bobIntensity = Math.max(this.bobIntensity - dt * 3, 0);
    }

    this.bobTime += dt * 6 * this.bobIntensity;
    const bobY = Math.sin(this.bobTime) * 0.03 * this.bobIntensity;
    const bobX = Math.cos(this.bobTime * 0.5) * 0.015 * this.bobIntensity;

    this.camera.position.y = 1.6 + bobY;

    // Fear effect - subtle FOV changes
    this.fearIntensity = THREE.MathUtils.lerp(this.fearIntensity, fearLevel, dt * 2);
    this.camera.fov = this.baseFov + this.fearIntensity * 5 + Math.sin(Date.now() * 0.003) * this.fearIntensity * 2;
    this.camera.updateProjectionMatrix();
  }

  get threeCamera() {
    return this.camera;
  }
}
