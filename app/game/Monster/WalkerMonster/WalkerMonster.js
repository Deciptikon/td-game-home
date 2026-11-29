import { Monster } from "../Monster.js";

export class WalkerMonster extends Monster {
  constructor(x, y) {
    super(x, y, 50, 50); // 50 хп, 50 скорость
    this.radius = 20; // Побольше
  }

  render(ctx) {
    ctx.fillStyle = "#b91c1c"; // Тёмно-красный
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    if (this.hp < this.maxHp) {
      const w = this.radius * 2;
      const p = this.hp / this.maxHp;
      ctx.fillStyle = "#400";
      ctx.fillRect(this.x - this.radius, this.y - this.radius - 10, w, 4);
      ctx.fillStyle = "#0f0";
      ctx.fillRect(this.x - this.radius, this.y - this.radius - 10, w * p, 4);
    }
  }
}
