import * as THREE from 'three';

export class PlayerController {
  constructor(camera, inputManager) {
    this.camera = camera.threeCamera;
    this.input = inputManager;

    this.position = new THREE.Vector3(0, 1.6, 0);
    this.velocity = new THREE.Vector3();
    this.euler = new THREE.Euler(0, 0, 0, 'YXZ');

    this.moveSpeed = 2.5;
    this.sprintSpeed = 4.0;
    this.mouseSensitivity = 0.002;
    this.friction = 8;

    // Collision
    this.radius = 0.3;
    this.colliders = [];
  }

  setColliders(colliders) {
    this.colliders = colliders;
  }

  update(dt) {
    // Mouse look
    const mouse = this.input.consumeMouseMovement();
    this.euler.setFromQuaternion(this.camera.quaternion);
    this.euler.y -= mouse.x * this.mouseSensitivity;
    this.euler.x -= mouse.y * this.mouseSensitivity;
    this.euler.x = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, this.euler.x));
    this.camera.quaternion.setFromEuler(this.euler);

    // Movement
    const speed = this.input.sprint ? this.sprintSpeed : this.moveSpeed;
    const direction = new THREE.Vector3();

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    right.y = 0;
    right.normalize();

    if (this.input.forward) direction.add(forward);
    if (this.input.backward) direction.sub(forward);
    if (this.input.right) direction.add(right);
    if (this.input.left) direction.sub(right);

    if (direction.length() > 0) {
      direction.normalize();
      this.velocity.x += direction.x * speed * dt * 10;
      this.velocity.z += direction.z * speed * dt * 10;
    }

    // Friction
    this.velocity.x -= this.velocity.x * this.friction * dt;
    this.velocity.z -= this.velocity.z * this.friction * dt;

    // Apply movement with collision
    const newPos = this.position.clone();
    newPos.x += this.velocity.x * dt;
    newPos.z += this.velocity.z * dt;

    // Simple AABB collision
    if (!this.checkCollision(newPos)) {
      this.position.copy(newPos);
    } else {
      // Try sliding along walls
      const slideX = this.position.clone();
      slideX.x += this.velocity.x * dt;
      if (!this.checkCollision(slideX)) {
        this.position.x = slideX.x;
      }

      const slideZ = this.position.clone();
      slideZ.z += this.velocity.z * dt;
      if (!this.checkCollision(slideZ)) {
        this.position.z = slideZ.z;
      }
    }

    this.camera.position.x = this.position.x;
    this.camera.position.z = this.position.z;
  }

  checkCollision(pos) {
    for (const box of this.colliders) {
      const closest = new THREE.Vector3(
        Math.max(box.min.x, Math.min(pos.x, box.max.x)),
        pos.y,
        Math.max(box.min.z, Math.min(pos.z, box.max.z))
      );
      const dist = pos.distanceTo(closest);
      if (dist < this.radius) {
        return true;
      }
    }
    return false;
  }
}
