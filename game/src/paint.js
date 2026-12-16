// paint.js — small canvas painting helpers shared by every scene.
// Every scene is drawn from code: gradients, silhouettes and seeded detail
// strokes, so the two panels render identically except for the differences.

export const SCENE_W = 560;
export const SCENE_H = 600;

// Deterministic PRNG (mulberry32). Scenes reseed before each panel so the
// scattered detail — stars, sparkles, cobbles — lands in the same place.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function lerp(a, b, t) { return a + (b - a) * t; }
export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

// Vertical gradient fill over a rectangle. stops: [[offset, color], ...]
export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [o, c] of stops) g.addColorStop(o, c);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

// Radial glow centred on (x, y).
export function glow(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// A soft painterly cloud: overlapping ellipses with a lit top and shaded base.
export function cloud(ctx, x, y, s, lit, shade) {
  ellipse(ctx, x, y + 6 * s, 52 * s, 15 * s, shade);
  ellipse(ctx, x - 34 * s, y + 2 * s, 34 * s, 16 * s, shade);
  ellipse(ctx, x + 36 * s, y + 3 * s, 36 * s, 15 * s, shade);
  ellipse(ctx, x - 14 * s, y - 8 * s, 32 * s, 19 * s, lit);
  ellipse(ctx, x + 18 * s, y - 6 * s, 28 * s, 16 * s, lit);
  ellipse(ctx, x + 2 * s, y - 14 * s, 24 * s, 15 * s, lit);
}

// A distant gull: two arcs meeting at the body. flap in [-1, 1] bends wings.
export function gull(ctx, x, y, s, color, flap) {
  const lift = flap * 5 * s;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y + 3 * s - lift);
  ctx.quadraticCurveTo(x - 6 * s, y - 5 * s - lift, x, y);
  ctx.quadraticCurveTo(x + 6 * s, y - 5 * s - lift, x + 13 * s, y + 3 * s - lift);
  ctx.stroke();
}

// Four-point sparkle star, used for finds and fireflies.
export function sparkle(ctx, x, y, r, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
}

// Layered pine silhouette with a trunk; sway shifts the tip sideways.
export function pine(ctx, x, baseY, h, color, trunkColor, sway) {
  const w = h * 0.42;
  ctx.fillStyle = trunkColor;
  ctx.fillRect(x - h * 0.022, baseY - h * 0.16, h * 0.045, h * 0.16);
  ctx.fillStyle = color;
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const tierY = baseY - h * 0.1 - t * h * 0.72;
    const tierW = w * (1 - t * 0.62);
    const tipX = x + sway * (t + 0.4);
    ctx.beginPath();
    ctx.moveTo(tipX, tierY - h * 0.3);
    ctx.lineTo(x + tierW / 2, tierY);
    ctx.quadraticCurveTo(x, tierY + h * 0.045, x - tierW / 2, tierY);
    ctx.closePath();
    ctx.fill();
  }
}

// A hanging lantern with a warm glass core; lit=false leaves it dark.
export function lantern(ctx, x, y, s, lit, t) {
  line(ctx, x, y - 16 * s, x, y - 6 * s, '#2c2118', 2 * s);
  if (lit) {
    const flicker = 0.9 + 0.1 * Math.sin(t * 7 + x);
    glow(ctx, x, y + 4 * s, 30 * s * flicker, 'rgba(255,196,96,0.55)', 'rgba(255,196,96,0)');
  }
  rrect(ctx, x - 7 * s, y - 7 * s, 14 * s, 4 * s, 2 * s, '#3a2a18');
  rrect(ctx, x - 6 * s, y - 3 * s, 12 * s, 14 * s, 3 * s, lit ? '#ffca6a' : '#4a4238');
  if (lit) disc(ctx, x, y + 4 * s, 3.4 * s, '#fff3c4');
  rrect(ctx, x - 7 * s, y + 11 * s, 14 * s, 3.5 * s, 1.5 * s, '#3a2a18');
  line(ctx, x - 6 * s, y - 3 * s, x - 6 * s, y + 11 * s, '#3a2a18', 1.6 * s);
  line(ctx, x + 6 * s, y - 3 * s, x + 6 * s, y + 11 * s, '#3a2a18', 1.6 * s);
}

// Painted wooden sign board with centred text.
export function signBoard(ctx, x, y, w, h, text, board, ink, fontPx) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 4, board);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - w / 2 + 3, y - h / 2 + 3, w - 6, h - 6, 3);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = `700 ${fontPx}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}

// A simple standing figure silhouette with a coat colour and hat.
export function figure(ctx, x, groundY, h, coat, skin, hat) {
  const headR = h * 0.11;
  const headY = groundY - h + headR;
  // legs
  line(ctx, x - h * 0.05, groundY - h * 0.34, x - h * 0.07, groundY, '#2e2a33', h * 0.09);
  line(ctx, x + h * 0.05, groundY - h * 0.34, x + h * 0.08, groundY, '#2e2a33', h * 0.09);
  // coat body, slightly tapered
  poly(ctx, [
    [x - h * 0.17, groundY - h * 0.3],
    [x - h * 0.13, groundY - h * 0.78],
    [x + h * 0.13, groundY - h * 0.78],
    [x + h * 0.17, groundY - h * 0.3],
  ], coat);
  // arms
  line(ctx, x - h * 0.13, groundY - h * 0.74, x - h * 0.21, groundY - h * 0.42, coat, h * 0.085);
  line(ctx, x + h * 0.13, groundY - h * 0.74, x + h * 0.21, groundY - h * 0.42, coat, h * 0.085);
  disc(ctx, x, headY, headR, skin);
  if (hat) {
    ellipse(ctx, x, headY - headR * 0.55, headR * 1.55, headR * 0.42, hat);
    rrect(ctx, x - headR * 0.95, headY - headR * 1.7, headR * 1.9, headR * 1.25, headR * 0.4, hat);
  }
}

// Soft vignette to make each panel feel like a framed painting.
export function vignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.86);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,8,20,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
