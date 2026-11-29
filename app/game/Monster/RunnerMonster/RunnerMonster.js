import { Monster } from "../Monster.js";

export class RunnerMonster extends Monster {
  constructor(x, y) {
    super(x, y, 15, 160); // 15 хп, 160 скорость
    this.radius = 12; // Чуть меньше
  }

  render(ctx) {
    ctx.fillStyle = "#3b82f6"; // Синий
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
