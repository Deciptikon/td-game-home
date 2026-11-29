import { Bullet } from "../Bullet.js";

export class LightBullet extends Bullet {
  constructor(x, y, vx, vy, damage) {
    super(x, y, vx, vy, damage);
    this.radius = 5;
    this.color = "#60a5fa";
  }
}
