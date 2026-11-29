export class Weapon {
  constructor(x, y, fireRate, damage) {
    this.x = x;
    this.y = y;
    this.fireRate = fireRate;
    this.damage = damage;

    this.angle = 0;
    this.aim = null;
    this.cooldown = 0;
  }

  onPointerDown(x, y, bullets) {
    this.aim = { x, y };
    this.updateAngle();
    this.cooldown = 0; // Сброс кулдауна для мгновенного выстрела
    this.tryFire(bullets);
  }

  onPointerMove(x, y) {
    if (!this.aim) return;
    this.aim.x = x;
    this.aim.y = y;
    this.updateAngle();
  }

  onPointerUp() {
    this.aim = null;
  }

  update(dt, bullets) {
    if (this.cooldown > 0) this.cooldown -= dt;
    if (!this.aim) return;
    this.tryFire(bullets);
  }

  tryFire(bullets) {
    if (this.cooldown > 0) return;
    this.fire(bullets);
    this.cooldown = 1 / this.fireRate;
  }

  // Наследники переопределяют это
  fire(bullets) {
    console.warn("Weapon.fire() must be implemented");
  }

  updateAngle() {
    this.angle = Math.atan2(this.aim.y - this.y, this.aim.x - this.x);
  }

  // Общая отрисовка корпуса и прицела
  render(ctx) {
    // Корпус
    ctx.fillStyle = "#6d28d9";
    ctx.beginPath();
    ctx.arc(this.x, this.y, 20, 0, Math.PI * 2);
    ctx.fill();

    // Ствол
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillStyle = "#a78bfa";
    ctx.fillRect(0, -5, 40, 10);
    ctx.restore();

    // Линия прицела
    if (this.aim) {
      ctx.strokeStyle = "rgba(167,139,250,0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.aim.x, this.aim.y);
      ctx.stroke();

      ctx.fillStyle = "rgba(167,139,250,0.9)";
      ctx.beginPath();
      ctx.arc(this.aim.x, this.aim.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
