export const L = {
  canvas: null,
  ctx: null,
  w: 1600,
  h: 900,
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
    const s = Math.min(vw / this.w, vh / this.h);

    const cw = Math.floor(this.w * s);
    const ch = Math.floor(this.h * s);

    this.canvas.style.width = cw + "px";
    this.canvas.style.height = ch + "px";

    this.canvas.width = Math.floor(cw * this.dpr);
    this.canvas.height = Math.floor(ch * this.dpr);

    const scale = (cw * this.dpr) / this.w;
    this.ctx.setTransform(scale, 0, 0, scale, 0, 0);
    this.ctx.imageSmoothingEnabled = true;
  },
};
