export const L = {
  canvas: null,
  ctx: null,
  w: 1800, // Виртуальная ширина "мира"
  h: 900, // Виртуальная высота (всегда вписывается по высоте экрана)
  vw: 1800, // Видимая ширина (зависит от пропорций экрана)
  dpr: 1,

  init(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize();
    window.addEventListener("resize", () => this.resize());
  },

  resize() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 1. Канвас на весь экран
    this.canvas.style.width = vw + "px";
    this.canvas.style.height = vh + "px";
    this.canvas.width = Math.floor(vw * this.dpr);
    this.canvas.height = Math.floor(vh * this.dpr);

    // 2. Скейл строго по высоте. Привязка к левому краю (x=0)
    const scale = (vh * this.dpr) / this.h;
    this.ctx.setTransform(scale, 0, 0, scale, 0, 0);
    this.ctx.imageSmoothingEnabled = true;

    // 3. Вычисляем, сколько виртуальных пикселей влезает по ширине
    this.vw = (vw * this.dpr) / scale;
  },
};
