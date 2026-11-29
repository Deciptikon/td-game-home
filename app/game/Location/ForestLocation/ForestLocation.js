import { Location } from "../Location.js";
import { forestConfig } from "./config.js";
import { L } from "../../../layout.js";

export class ForestLocation extends Location {
  constructor(config) {
    config = config || {};

    config.bgColor = config.bgColor || forestConfig.bgColor;
    config.groundColor = config.groundColor || forestConfig.groundColor;
    config.spawnInterval = config.spawnInterval || forestConfig.spawnInterval;

    super(config);
  }

  renderBackground(ctx) {
    super.renderBackground(ctx);

    // «Деревья» — тёмные круги, распределенные по всей видимой ширине
    ctx.fillStyle = "rgba(34,80,34,0.4)";
    const treeCount = 10;

    for (let i = 0; i < treeCount; i++) {
      // x: от 0 до L.vw
      const x = (i * L.vw) / (treeCount - 1);

      const y = L.h * 0.2 + (((i * 37) % 60) / 100) * L.h;

      const radius = L.h * 0.04 + ((i * 13) % 20);

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
