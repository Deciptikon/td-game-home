import { L } from "../layout.js";
import { theme } from "../theme.js";
import { log } from "../debug.js";

export class MenuScene {
  constructor() {
    this.taps = [];
  }

  enter() {
    log("menu: enter");
  }

  exit() {
    log("menu: exit");
  }

  update(dt) {
    for (const t of this.taps) t.life -= dt;
    this.taps = this.taps.filter((t) => t.life > 0);
  }

  render(ctx) {
    ctx.fillStyle = theme.dim;
    ctx.font = "18px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("тапни в любом месте", L.w / 2, L.h / 2);

    for (const t of this.taps) {
      const a = Math.min(1, t.life / 1.5);
      ctx.fillStyle = `rgba(139,92,246,${a})`;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 40, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  onPointerDown(x, y) {
    log("tap", x.toFixed(0), y.toFixed(0));
    this.taps.push({ x, y, life: 1.5 });
  }
}
