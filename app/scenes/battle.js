import { go } from "../game.js";
import { createLocation } from "../game/Location/index.js";
import { theme } from "../theme.js";
import { L } from "../layout.js";

export class BattleScene {
  constructor(config) {
    this.config = config;
  }

  enter() {
    // Передаем ВЕСЬ объект конфига (location, castle, weaponCount и т.д.)
    this.location = createLocation(this.config);
  }

  update(dt) {
    this.location.update(dt);
  }

  render(ctx) {
    // Рендерим весь мир (фон, база, пушки, монстры, пули)
    this.location.render(ctx);

    // HUD
    ctx.fillStyle = theme.fg;
    ctx.font = "20px ui-monospace, monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`Убийств: ${this.location.kills}`, 20, L.h - 40);

    // Экран Game Over
    if (this.location.gameOver) {
      ctx.fillStyle = "rgba(0,0,0,0.7)";
      ctx.fillRect(0, 0, L.w, L.h);

      ctx.fillStyle = theme.danger;
      ctx.font = "48px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("GAME OVER", L.w / 2, L.h / 2 - 40);

      ctx.fillStyle = theme.fg;
      ctx.font = "20px ui-monospace, monospace";
      ctx.fillText(
        `Убито: ${this.location.kills} · нажми чтобы играть заново`,
        L.w / 2,
        L.h / 2 + 20,
      );
    }
  }

  onPointerDown(x, y) {
    if (this.location.gameOver) {
      // Перезапускаем с тем же конфигом
      go(new BattleScene(this.config));
      return;
    }
    this.location.onPointerDown(x, y);
  }

  onPointerMove(x, y) {
    this.location.onPointerMove(x, y);
  }

  onPointerUp() {
    this.location.onPointerUp();
  }
}
