import { L } from "../../layout.js";

export class Castle {
  constructor(config) {
    this.width = config.width;
    this.hp = config.hp;
    this.maxHp = config.hp;
    this.armor = config.armor;
  }

  takeDamage(amount) {
    const actualDamage = Math.max(1, amount - this.armor);
    this.hp -= actualDamage;
    if (this.hp < 0) this.hp = 0;
  }

  render(ctx) {
    // Основа базы (всегда слева, во всю высоту)
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, 0, this.width, L.h);

    // Тень/утолщение на правом краю стены
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(this.width - 10, 0, 10, L.h);

    // Геометрическая текстура по умолчанию (сетка из ромбов)
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1;
    const step = 40;

    for (let y = 0; y < L.h; y += step) {
      for (let x = 0; x < this.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + step / 2, y);
        ctx.lineTo(x + step, y + step / 2);
        ctx.lineTo(x + step / 2, y + step);
        ctx.lineTo(x, y + step / 2);
        ctx.closePath();
        ctx.stroke();
      }
    }
  }
}
