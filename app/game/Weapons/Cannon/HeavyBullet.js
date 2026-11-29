import { Bullet } from "../Bullet.js";

export class HeavyBullet extends Bullet {
  constructor(x, y, vx, vy, damage) {
    super(x, y, vx, vy, damage);
    this.radius = 8;
    this.color = "#ef4444";
  }

  onHit(monster, allMonsters) {
    monster.takeDamage(this.damage);

    // Взрыв по площади
    for (const m of allMonsters) {
      if (m.dead || m === monster) continue;
      const dist = Math.hypot(m.x - this.x, m.y - this.y);
      if (dist < 100) {
        m.takeDamage(this.damage * 0.5);
      }
    }
    this.dead = true;
  }
}
