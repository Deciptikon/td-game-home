import { L } from "../../../layout.js";
import { Location } from "../Location.js";
import { iceConfig } from "./config.js";

export class IceLocation extends Location {
  constructor(config) {
    config = config || {}; // Защита, если конфиг не передали вообще

    // Задаем цвета для льда, только если их не передали в конфиге боя
    config.bgColor = config.bgColor || iceConfig.bgColor;
    config.groundColor = config.groundColor || iceConfig.groundColor;

    // Передаем весь конфиг в базовый класс
    super(config);
  }

  renderBackground(ctx) {
    super.renderBackground(ctx);

    // Полоски «льда» на земле
    ctx.strokeStyle = "rgba(147,197,253,0.15)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const x = (i * L.vw) / 12;
      ctx.beginPath();
      ctx.moveTo(x, L.h * 0.1);
      ctx.lineTo(x + 60, L.h * 0.9);
      ctx.stroke();
    }
  }
}
