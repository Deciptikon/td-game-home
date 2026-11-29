import { L } from "../../layout.js";

export class Bullet {
  constructor(x, y, vx, vy, damage) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.damage = damage;
    this.radius = 6;
    this.color = "#fff";
    this.dead = false;
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (
      this.x < -100 ||
      this.x > L.w + 200 ||
      this.y < -100 ||
      this.y > L.h + 100
    ) {
      this.dead = true;
    }
  }

  // allMonsters передается из локации, чтобы пули могли делать АоЕ
  onHit(monster, allMonsters) {
    monster.takeDamage(this.damage);
    this.dead = true;
  }

  render(ctx) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
