export class Monster {
  constructor(x, y, hp, speed) {
    this.x = x;
    this.y = y;
    this.hp = hp;
    this.maxHp = hp;
    this.speed = speed;
    this.radius = 16;
    this.dead = false;
  }

  update(dt) {
    this.x -= this.speed * dt;
  }

  takeDamage(amount) {
    this.hp -= amount;
    if (this.hp <= 0) this.dead = true;
  }

  render(ctx) {
    // Отрисовка кружка
    ctx.fillStyle = "#ef4444"; // По умолчанию красный
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Отрисовка полоски HP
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
