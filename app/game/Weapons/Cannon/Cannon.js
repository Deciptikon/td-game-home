import { Weapon } from "../Weapon.js";
import { HeavyBullet } from "./HeavyBullet.js";

export class Cannon extends Weapon {
  constructor(config, x, y) {
    super(config, x, y);
  }

  fire(bullets) {
    const speed = 450;
    const vx = Math.cos(this.angle) * speed;
    const vy = Math.sin(this.angle) * speed;
    bullets.push(new HeavyBullet(this.x, this.y, vx, vy, this.damage));
  }
}
