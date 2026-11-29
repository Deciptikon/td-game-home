import { L } from "../layout.js";
import { theme } from "../theme.js";
import { go } from "../game.js";
import { BattleScene } from "./battle.js";

const battleConfig = {
  location: {
    type: "forest",
    spawnInterval: 0.6,
    monsterPool: ["walker", "runner"],
    bgColor: "#0d1a0d",
    groundColor: "#1e3a1e",
  },
  castle: {
    type: "stone",
    width: 160,
    hp: 200,
    armor: 5,
    weaponCount: 3,
  },
  weapon: {
    type: "machinegun",
    fireRate: 8,
    damage: 4,
  },
};

export class MenuScene {
  constructor() {
    this.btn = { x: L.vw / 2 - 150, y: L.h / 2 - 40, w: 300, h: 80 };
    this.hover = false;
  }

  isInBtn(x, y) {
    const b = this.btn;
    return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  }

  enter() {}

  exit() {}

  update(dt) {}

  render(ctx) {
    ctx.fillStyle = theme.fg;
    ctx.font = "48px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("TAVER DEFENSE", L.vw / 2, L.h / 2 - 160);

    const b = this.btn;
    ctx.fillStyle = this.hover ? theme.panelHi : theme.panel;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);

    ctx.fillStyle = theme.fg;
    ctx.font = "28px ui-monospace, monospace";
    ctx.fillText("Играть", L.vw / 2, b.y + b.h / 2);
  }

  onPointerMove(x, y) {
    this.hover = this.isInBtn(x, y);
  }

  onPointerDown(x, y) {
    if (this.isInBtn(x, y)) go(new BattleScene(battleConfig));
  }
}
