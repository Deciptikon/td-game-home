import { L } from "../layout.js";
import { theme } from "../theme.js";
import { go } from "../game.js";
import { BattleScene } from "./battle.js";

const battleConfig = {
  location: "ice",
  castle: "stone",
  weapon: "cannon", //"machinegun",//"cannon"
  weaponCount: 3,
  spawnInterval: 1.2,
  monsterPool: ["walker", "runner"],
};

export class MenuScene {
  constructor() {
    this.btn = { x: L.w / 2 - 150, y: L.h / 2 - 40, w: 300, h: 80 };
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
    ctx.fillText("TAVER DEFENSE", L.w / 2, L.h / 2 - 160);

    const b = this.btn;
    ctx.fillStyle = this.hover ? theme.panelHi : theme.panel;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);

    ctx.fillStyle = theme.fg;
    ctx.font = "28px ui-monospace, monospace";
    ctx.fillText("Играть", L.w / 2, b.y + b.h / 2);
  }

  onPointerMove(x, y) {
    this.hover = this.isInBtn(x, y);
  }

  onPointerDown(x, y) {
    if (this.isInBtn(x, y)) go(new BattleScene(battleConfig));
  }
}
