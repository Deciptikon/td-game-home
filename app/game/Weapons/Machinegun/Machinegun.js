import { Weapon } from "../Weapon.js";
import { LightBullet } from "./LightBullet.js";

export class Machinegun extends Weapon {
  constructor(config, x, y) {
    super(config, x, y);
  }

  fire(bullets) {
    const speed = 1100;
    const vx = Math.cos(this.angle) * speed;
    const vy = Math.sin(this.angle) * speed;
    bullets.push(new LightBullet(this.x, this.y, vx, vy, this.damage));
  }
}
