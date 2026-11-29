import { Castle } from "../Castle.js";
import { L } from "../../../layout.js";

export class WoodFort extends Castle {
  constructor(config) {
    super(config);
  }

  render(ctx) {
    // Основа
    ctx.fillStyle = "#78350f";
    ctx.fillRect(0, 0, this.width, L.h);

    // Тень на правом краю
    ctx.fillStyle = "#451a03";
    ctx.fillRect(this.width - 10, 0, 10, L.h);

    // Текстура досок (вертикальные полосы)
    ctx.strokeStyle = "#92400e";
    ctx.lineWidth = 2;
    for (let x = 20; x < this.width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, L.h);
      ctx.stroke();
    }
  }
}
