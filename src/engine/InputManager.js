export class InputManager {
  constructor() {
    this.keys = {};
    this.mouseMovement = { x: 0, y: 0 };
    this.isLocked = false;
    this.pulsePressed = false;
    this.interactPressed = false;
    this.mouseDown = false;

    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'Space') {
        e.preventDefault();
        this.pulsePressed = true;
      }
      if (e.code === 'KeyE') {
        this.interactPressed = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener('mousedown', (e) => {
      if (this.isLocked && e.button === 0) {
        this.mouseDown = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouseDown = false;
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (this.isLocked) {
        this.mouseMovement.x += e.movementX;
        this.mouseMovement.y += e.movementY;
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.isLocked = document.pointerLockElement !== null;
    });
  }

  requestPointerLock(element) {
    element.requestPointerLock();
  }

  consumeMouseMovement() {
    const m = { x: this.mouseMovement.x, y: this.mouseMovement.y };
    this.mouseMovement.x = 0;
    this.mouseMovement.y = 0;
    return m;
  }

  // Non-consuming peek for weapon sway (reads current accumulated movement)
  peekMouseMovement() {
    return { x: this.mouseMovement.x, y: this.mouseMovement.y };
  }

  consumePulse() {
    if (this.pulsePressed) {
      this.pulsePressed = false;
      return true;
    }
    return false;
  }

  consumeInteract() {
    if (this.interactPressed) {
      this.interactPressed = false;
      return true;
    }
    return false;
  }

  get forward() { return this.keys['KeyW'] || this.keys['ArrowUp']; }
  get backward() { return this.keys['KeyS'] || this.keys['ArrowDown']; }
  get left() { return this.keys['KeyA'] || this.keys['ArrowLeft']; }
  get right() { return this.keys['KeyD'] || this.keys['ArrowRight']; }
  get sprint() { return this.keys['ShiftLeft'] || this.keys['ShiftRight']; }
  get isMoving() { return this.forward || this.backward || this.left || this.right; }
}
