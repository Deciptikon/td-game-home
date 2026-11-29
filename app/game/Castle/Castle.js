export class Castle {
  constructor(x, y, hp, armor = 0) {
    this.x = x;
    this.y = y;
    this.width = 100;
    this.height = 240;
    this.hp = hp;
    this.maxHp = hp;
    this.armor = armor; // Броня снижает получаемый урон
  }

  takeDamage(amount) {
    // Формула: урон минус броня, но не меньше 1
    const actualDamage = Math.max(1, amount - this.armor);
    this.hp -= actualDamage;
    if (this.hp < 0) this.hp = 0;
  }

  render(ctx) {
    // Основание базы
    ctx.fillStyle = "#334155";
    ctx.fillRect(
      this.x - this.width / 2,
      this.y - this.height / 2,
      this.width,
      this.height,
    );

    // Полоска HP над базой
    const barW = this.width;
    const p = this.hp / this.maxHp;
    ctx.fillStyle = "#400";
    ctx.fillRect(this.x - barW / 2, this.y - this.height / 2 - 20, barW, 8);
    ctx.fillStyle = p > 0.3 ? "#22c55e" : "#ef4444";
    ctx.fillRect(this.x - barW / 2, this.y - this.height / 2 - 20, barW * p, 8);

    // Текст HP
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
