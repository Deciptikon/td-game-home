import { L } from "../../layout.js";
import { createCastle } from "../Castle/index.js";
import { createWeapon } from "../Weapons/index.js";
import { createMonster } from "../Monster/index.js";
import { monsterConfigs } from "../Monster/configs.js";

export class Location {
  constructor(config) {
    this.config = config;

    this.spawnInterval = config.location.spawnInterval;
    this.monsterPool = config.location.monsterPool;

    this.castle = createCastle(config.castle);

    const weaponCount = config.castle.weaponCount;
    const spacing = 80;
    const startY = L.h / 2 - ((weaponCount - 1) * spacing) / 2;

    this.weapons = [];
    for (let i = 0; i < weaponCount; i++) {
      this.weapons.push(createWeapon(config.weapon, 220, startY + i * spacing));
    }

    this.monsters = [];
    this.bullets = [];
    this.spawnTimer = 0;
    this.kills = 0;
    this.gameOver = false;
  }

  update(dt) {
    if (this.gameOver) return;

    this.spawnTimer += dt;
    if (this.spawnTimer >= this.spawnInterval) {
      this.spawnTimer = 0;
      this.spawnMonster();
    }

    for (const m of this.monsters) m.update(dt);
    for (const w of this.weapons) w.update(dt, this.bullets);
    for (const b of this.bullets) b.update(dt);

    this.checkCollisions();

    this.monsters = this.monsters.filter((m) => !m.dead);
    this.bullets = this.bullets.filter((b) => !b.dead);

    if (this.castle.hp <= 0) this.gameOver = true;
  }

  checkCollisions() {
    for (const b of this.bullets) {
      if (b.dead) continue;
      for (const m of this.monsters) {
        if (m.dead) continue;
        const dx = m.x - b.x;
        const dy = m.y - b.y;
        const r = m.radius + b.radius;
        if (dx * dx + dy * dy < r * r) {
          b.onHit(m, this.monsters);
          if (m.dead) this.kills++;
          break;
        }
      }
    }

    for (const m of this.monsters) {
      if (m.dead) continue;

      if (m.x - m.radius < this.castle.width) {
        m.x = this.castle.width + m.radius;

        if (m.attackCooldown <= 0) {
          this.castle.takeDamage(m.attackDamage);
          m.attackCooldown = m.attackInterval;
        }
      }
    }
  }

  spawnMonster() {
    const y = L.h / 2 + (Math.random() - 0.5) * 300;
    const type =
      this.monsterPool[Math.floor(Math.random() * this.monsterPool.length)];

    const base = monsterConfigs[type];

    const config = {
      type: type,
      hp: base.hp,
      speed: base.speed,
      radius: base.radius,
      color: base.color,
      attackDamage: base.attackDamage,
      attackInterval: base.attackInterval,
    };

    this.monsters.push(createMonster(config, L.vw + 40, y));
  }

  render(ctx) {
    this.renderBackground(ctx);
    this.castle.render(ctx);
    for (const w of this.weapons) w.render(ctx);
    for (const m of this.monsters) m.render(ctx);
    for (const b of this.bullets) b.render(ctx);
  }

  renderBackground(ctx) {
    ctx.fillStyle = this.config.location.bgColor;
    ctx.fillRect(0, 0, L.vw, L.h);
    ctx.fillStyle = this.config.location.groundColor;
    ctx.fillRect(0, L.h / 2 - 200, L.vw, 400);
  }

  onPointerDown(x, y) {
    for (const w of this.weapons) w.onPointerDown(x, y, this.bullets);
  }

  onPointerMove(x, y) {
    for (const w of this.weapons) w.onPointerMove(x, y);
  }

  onPointerUp() {
    for (const w of this.weapons) w.onPointerUp();
  }
}
