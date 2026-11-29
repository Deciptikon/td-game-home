import { Location } from "../Location.js";
import { forestConfig } from "./config.js";

export class ForestLocation extends Location {
  constructor(config) {
    config = config || {};

    // Задаем цвета для леса
    config.bgColor = config.bgColor || forestConfig.bgColor;
    config.groundColor = config.groundColor || forestConfig.groundColor;

    super(config);
  }

  renderBackground(ctx) {
    super.renderBackground(ctx);

    // «Деревья» — тёмные круги
    ctx.fillStyle = "rgba(34,80,34,0.4)";
    for (let i = 0; i < 8; i++) {
      const x = (i * 197 + 50) % 1600;
      const y = 220 + ((i * 71) % 360);
      ctx.beginPath();
      ctx.arc(x, y, 40 + ((i * 13) % 20), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
