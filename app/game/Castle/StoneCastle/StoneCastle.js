import { Castle } from "../Castle.js";

export class StoneCastle extends Castle {
  constructor(x, y) {
    super(x, y, 150, 5); // 150 HP, 5 брони
    this.width = 120; // Шире базовой
  }

  render(ctx) {
    // Рисуем свою каменную текстуру
    ctx.fillStyle = "#475569";
    ctx.fillRect(
      this.x - this.width / 2,
      this.y - this.height / 2,
      this.width,
      this.height,
    );

    // Полоска HP (копируем из базы)
    const barW = this.width;
    const p = this.hp / this.maxHp;
    ctx.fillStyle = "#400";
    ctx.fillRect(this.x - barW / 2, this.y - this.height / 2 - 20, barW, 8);
    ctx.fillStyle = p > 0.3 ? "#22c55e" : "#ef4444";
    ctx.fillRect(this.x - barW / 2, this.y - this.height / 2 - 20, barW * p, 8);

    ctx.fillStyle = "#fff";
    ctx.font = "14px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      `${Math.ceil(this.hp)}/${this.maxHp}`,
      this.x,
      this.y - this.height / 2 - 32,
    );
  }
}
