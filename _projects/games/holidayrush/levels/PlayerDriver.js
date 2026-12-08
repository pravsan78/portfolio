import Player from '@assets/js/GameEnginev1.1/essentials/Player.js';

class PlayerDriver extends Player {
  constructor(data = null, gameEnv = null) {
    super(data, gameEnv);
    this.heading = data?.heading ?? 0;
    this.rotateWithHeading = data?.rotateWithHeading ?? true;
    this.maxSpeed = data?.driverPhysics?.maxSpeed ?? 6;
    this.acceleration = data?.driverPhysics?.acceleration ?? 0.3;
    this.speed = 0;
    this.turnRate = 0.055;
  }

  update() {
    const left = this.pressedKeys?.[this.keypress?.left];
    const right = this.pressedKeys?.[this.keypress?.right];
    const up = this.pressedKeys?.[this.keypress?.up];
    const down = this.pressedKeys?.[this.keypress?.down];

    if (left) this.heading -= this.turnRate;
    if (right) this.heading += this.turnRate;

    if (up) {
      this.speed = Math.min(this.maxSpeed, this.speed + this.acceleration);
    } else if (down) {
      this.speed = Math.max(-this.maxSpeed * 0.5, this.speed - this.acceleration);
    } else {
      // Gentle coast/friction
      this.speed *= 0.94;
      if (Math.abs(this.speed) < 0.05) this.speed = 0;
    }

    this.velocity.x = Math.cos(this.heading) * this.speed;
    this.velocity.y = Math.sin(this.heading) * this.speed;

    super.update();

    // Rotate sprite on canvas if supported by the renderer
    if (this.rotateWithHeading && this.canvas) {
      this.canvas.style.transformOrigin = 'center center';
      this.canvas.style.transform = `rotate(${this.heading}rad)`;
    }
  }
}

export default PlayerDriver;