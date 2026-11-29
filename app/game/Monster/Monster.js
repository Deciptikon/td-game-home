export class Monster {
  constructor(config, x, y) {
    this.x = x;
    this.y = y;
    this.hp = config.hp;
    this.maxHp = config.hp;
    this.speed = config.speed;
    this.radius = config.radius;
    this.color = config.color;
    this.attackDamage = config.attackDamage;
    this.attackInterval = config.attackInterval;

    this.attackCooldown = 0;
    this.dead = false;
  }

  update(dt) {
    this.x -= this.speed * dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
  }

  takeDamage(amount) {
    this.hp -= amount;
    if (this.hp <= 0) this.dead = true;
  }

  render(ctx) {
    ctx.fillStyle = this.color;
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
