import { Weapon } from "../Weapon.js";
import { HeavyBullet } from "./HeavyBullet.js";

export class Cannon extends Weapon {
  constructor(x, y) {
    super(x, y, 1.2, 40); // fireRate, damage
  }

  fire(bullets) {
    const speed = 450;
    const vx = Math.cos(this.angle) * speed;
    const vy = Math.sin(this.angle) * speed;
    bullets.push(new HeavyBullet(this.x, this.y, vx, vy, this.damage));
  }
}
