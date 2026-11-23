const lines = [];
let enabled = true;
let maxLines = 12;

export function log(...args) {
  lines.push(args.join(" "));
  if (lines.length > maxLines) lines.shift();
}

export function setLogEnabled(v) {
  enabled = v;
}

export function drawLog(ctx) {
  if (!enabled || lines.length === 0) return;

  const lh = 16;
  const pad = 8;
  const w = 360;
  const h = lines.length * lh + pad * 2;

  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(8, 8, w, h);
  ctx.fillStyle = "#7dfc7d";
  ctx.font = "12px ui-monospace, monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], 8 + pad, 8 + pad + i * lh);
  }
  ctx.restore();
}
