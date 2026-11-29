import { Weapon } from "../Weapon.js";
import { LightBullet } from "./LightBullet.js";

export class Machinegun extends Weapon {
  constructor(x, y) {
    super(x, y, 8, 4); // fireRate, damage
  }

  fire(bullets) {
    const speed = 1100;
    const vx = Math.cos(this.angle) * speed;
    const vy = Math.sin(this.angle) * speed;
    bullets.push(new LightBullet(this.x, this.y, vx, vy, this.damage));
  }
}
