// scene-market.js — Level 2: "Old Town Market".
// A sunlit square with a clock tower, bakery and cafe, two market stalls,
// bunting overhead and a fountain. `diffs` holds the active difference ids.

import {
  SCENE_W, SCENE_H, makeRng, vgrad, glow, disc, ellipse, poly, rrect,
  line, cloud, gull, lantern, signBoard, figure, vignette,
} from './paint.js';

function paintSky(ctx, t) {
  vgrad(ctx, 0, 0, SCENE_W, 210, [
    [0, '#7fb6d9'], [0.55, '#a8d2e8'], [1, '#dceef2'],
  ]);
  glow(ctx, 502, 52, 90, 'rgba(255,240,190,0.9)', 'rgba(255,240,190,0)');
  disc(ctx, 502, 52, 24, '#fff3c4');
  cloud(ctx, 92, 52, 0.85, '#ffffff', '#c3d9e4');
  cloud(ctx, 330, 38, 0.7, '#ffffff', '#bdd5e2');
  cloud(ctx, 452, 116, 0.6, '#f4fafc', '#c9dde8');
  const flap = Math.sin(t * 3.1);
  gull(ctx, 176, 84, 0.62, '#4a6478', flap);
  gull(ctx, 214, 64, 0.5, '#55708a', -flap);
  gull(ctx, 392, 92, 0.55, '#4a6478', -flap * 0.8);
}

function windowUnit(ctx, x, y, w, h, lit, shutters) {
  if (shutters) {
    rrect(ctx, x - 13, y, 11, h, 2, shutters);
    rrect(ctx, x + w + 2, y, 11, h, 2, shutters);
    for (let i = 0; i < 4; i++) {
      line(ctx, x - 11, y + 6 + i * (h / 4), x - 4, y + 6 + i * (h / 4), 'rgba(0,0,0,0.25)', 1.6);
      line(ctx, x + w + 4, y + 6 + i * (h / 4), x + w + 11, y + 6 + i * (h / 4), 'rgba(0,0,0,0.25)', 1.6);
    }
  }
  rrect(ctx, x - 3, y - 3, w + 6, h + 6, 3, '#f4ead2');
  rrect(ctx, x, y, w, h, 2, lit ? '#ffe2a0' : '#5d7d94');
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#f4ead2', 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#f4ead2', 3);
  if (!lit) {
    poly(ctx, [[x + 3, y + h - 4], [x + w * 0.45, y + 4], [x + w * 0.7, y + 4], [x + w * 0.3, y + h - 4]], 'rgba(255,255,255,0.28)');
  }
}

function paintTower(ctx, diffs) {
  const x = 252, w = 76;
  // stone tower body
  rrect(ctx, x, 128, w, 300, 3, '#cbb693');
  const rng = makeRng(3303);
  for (let i = 0; i < 46; i++) {
    const bx = x + 4 + rng() * (w - 22);
    const by = 140 + rng() * 276;
    ctx.strokeStyle = 'rgba(120,96,64,0.35)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(bx, by, 15, 8);
  }
  ctx.fillStyle = 'rgba(90,70,45,0.22)';
  ctx.fillRect(x + w - 16, 128, 16, 300);
  // belfry arch with a bell
  rrect(ctx, x + 22, 196, 32, 48, 14, '#4a3b2c');
  poly(ctx, [[x + 38, 206], [x + 48, 232], [x + 28, 232]], '#c9a35c');
  disc(ctx, x + 38, 236, 4, '#8a6a34');
  // spire
  poly(ctx, [[x - 8, 132], [x + w / 2, 52], [x + w + 8, 132]], '#5d7d8c');
  poly(ctx, [[x + w / 2, 52], [x + w + 8, 132], [x + w / 2, 132]], '#4d6a79');
  line(ctx, x + w / 2, 52, x + w / 2, 34, '#4a3b2c', 3);
  poly(ctx, [[x + w / 2, 34], [x + w / 2 + 20, 40], [x + w / 2, 47]], '#c0453a');
  disc(ctx, x + w / 2, 52, 4.5, '#c9a35c');
  // clock face — the twin sets it to a different hour
  const cx = x + w / 2, cy = 162, r = 27;
  disc(ctx, cx, cy, r + 4, '#8a6a34');
  disc(ctx, cx, cy, r, '#fdf6e0');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? r - 8 : r - 5;
    line(ctx, cx + Math.sin(a) * inner, cy - Math.cos(a) * inner,
      cx + Math.sin(a) * (r - 2), cy - Math.cos(a) * (r - 2), '#5d4a2c', i % 3 === 0 ? 3 : 1.8);
  }
  const hourAngle = diffs.has('clock') ? (4.65 / 12) * Math.PI * 2 : (10.17 / 12) * Math.PI * 2;
  const minAngle = diffs.has('clock') ? (39 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  line(ctx, cx, cy, cx + Math.sin(hourAngle) * 14, cy - Math.cos(hourAngle) * 14, '#3b2c18', 4.5);
  line(ctx, cx, cy, cx + Math.sin(minAngle) * 20, cy - Math.cos(minAngle) * 20, '#3b2c18', 3);
  disc(ctx, cx, cy, 3.4, '#8a6a34');
  // arched doorway at the foot
  rrect(ctx, x + 24, 372, 28, 56, 13, '#5d4030');
  disc(ctx, x + 46, 402, 2.6, '#c9a35c');
}

function paintBakery(ctx, diffs) {
  // left building: the bakery, warm ochre walls
  rrect(ctx, 0, 150, 168, 282, 0, '#e8c491');
  ctx.fillStyle = 'rgba(140,95,50,0.2)';
  ctx.fillRect(148, 150, 20, 282);
  poly(ctx, [[-6, 154], [84, 104], [174, 154]], '#9c4a38');
  poly(ctx, [[84, 104], [174, 154], [84, 154]], '#8a4030');
  rrect(ctx, 128, 96, 16, 30, 2, '#a88a6e');
  ellipse(ctx, 140, 88, 9, 6, 'rgba(255,255,255,0.65)');
  ellipse(ctx, 150, 74, 12, 7, 'rgba(255,255,255,0.45)');
  windowUnit(ctx, 26, 186, 34, 46, false, '#7a9a6b');
  windowUnit(ctx, 104, 186, 34, 46, true, '#7a9a6b');
  // the cat that the twin sends away from the sill
  rrect(ctx, 98, 234, 48, 7, 2, '#b98d5a');
  if (!diffs.has('cat')) {
    const cx = 122, cy = 234;
    ellipse(ctx, cx, cy - 12, 13, 15, '#3c3630');
    disc(ctx, cx, cy - 32, 9.5, '#3c3630');
    poly(ctx, [[cx - 8, cy - 38], [cx - 6, cy - 48], [cx - 1, cy - 40]], '#3c3630');
    poly(ctx, [[cx + 1, cy - 40], [cx + 6, cy - 48], [cx + 8, cy - 38]], '#3c3630');
    disc(ctx, cx - 3.5, cy - 33, 1.7, '#ffd98a');
    disc(ctx, cx + 3.5, cy - 33, 1.7, '#ffd98a');
    ctx.strokeStyle = '#3c3630'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 11, cy - 4);
    ctx.quadraticCurveTo(cx + 24, cy - 8, cx + 20, cy - 24);
    ctx.stroke();
    ellipse(ctx, cx, cy - 1, 14, 4, '#332d28');
  }
  // sign and striped awning — the twin repaints the stripes green
  signBoard(ctx, 84, 272, 118, 30, 'BAKERY', '#6b421d', '#ffe9bb', 20);
  const stripeA = diffs.has('awning') ? '#4a7d5a' : '#c0453a';
  const awnY = 292, awnH = 34;
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#f6ecd4' : stripeA;
    const x0 = 8 + i * 19;
    ctx.beginPath();
    ctx.moveTo(x0, awnY);
    ctx.lineTo(x0 + 19, awnY);
    ctx.lineTo(x0 + 23, awnY + awnH);
    ctx.quadraticCurveTo(x0 + 12, awnY + awnH + 8, x0 + 1, awnY + awnH);
    ctx.closePath();
    ctx.fill();
  }
  // shop window with bread on shelves, and the door
  rrect(ctx, 16, 336, 96, 84, 3, '#7a5a34');
  rrect(ctx, 21, 341, 86, 74, 2, '#ffe9bb');
  for (let shelf = 0; shelf < 2; shelf++) {
    const sy = 372 + shelf * 30;
    line(ctx, 24, sy + 12, 104, sy + 12, '#b98d5a', 4);
    for (let i = 0; i < 4; i++) {
      ellipse(ctx, 36 + i * 21, sy + 4, 9, 6.5, shelf ? '#d9a45c' : '#c98a44');
      line(ctx, 31 + i * 21, sy, 41 + i * 21, sy, '#a8742a', 1.6);
    }
  }
  rrect(ctx, 122, 340, 36, 92, 3, '#5d7d5a');
  rrect(ctx, 128, 348, 24, 34, 2, '#cfe0da');
  disc(ctx, 151, 392, 3, '#c9a35c');
}

function paintCafe(ctx, diffs) {
  // right building: the cafe, rose plaster
  rrect(ctx, 392, 158, 168, 274, 0, '#e3b7a0');
  ctx.fillStyle = 'rgba(140,85,60,0.18)';
  ctx.fillRect(392, 158, 18, 274);
  poly(ctx, [[386, 162], [476, 112], [566, 162]], '#6b5a7e');
  poly(ctx, [[476, 112], [566, 162], [476, 162]], '#5d4e6e');
  windowUnit(ctx, 414, 192, 34, 46, false, '#5d7d94');
  windowUnit(ctx, 492, 192, 34, 46, true, '#5d7d94');
  // flower boxes under the upper windows
  for (const fx of [408, 486]) {
    rrect(ctx, fx, 240, 46, 11, 3, '#7a4a34');
    const rng = makeRng(fx);
    for (let i = 0; i < 9; i++) {
      const px = fx + 5 + rng() * 36;
      disc(ctx, px, 238 - rng() * 5, 4.4, ['#d95f6e', '#e8a13a', '#c96ba8'][i % 3]);
      disc(ctx, px + 3, 241, 3.4, '#5d8a52');
    }
  }
  signBoard(ctx, 476, 276, 122, 30, 'CAFE LUMIERE', '#37506b', '#ffe9bb', 15);
  // wide cafe window; the little sign inside flips in the twin
  rrect(ctx, 406, 300, 140, 104, 4, '#6b4a34');
  rrect(ctx, 412, 306, 128, 92, 3, '#f7e3bc');
  // interior: hanging lamps and table silhouettes
  for (const lx of [440, 476, 512]) {
    line(ctx, lx, 306, lx, 326, '#6b4a34', 2);
    poly(ctx, [[lx - 11, 338], [lx + 11, 338], [lx + 5, 326], [lx - 5, 326]], '#c96b4a');
    disc(ctx, lx, 340, 3.4, '#ffe9a8');
  }
  ellipse(ctx, 446, 382, 20, 5, '#8a6a48');
  line(ctx, 446, 382, 446, 398, '#6b4a34', 4);
  ellipse(ctx, 508, 382, 20, 5, '#8a6a48');
  line(ctx, 508, 382, 508, 398, '#6b4a34', 4);
  const open = !diffs.has('open');
  signBoard(ctx, 476, 362, 74, 26, open ? 'OPEN' : 'CLOSED', open ? '#f6ecd4' : '#5d4a3a', open ? '#4a7d5a' : '#e8d8c0', 17);
  // menu board on the pavement
  poly(ctx, [[402, 452], [434, 452], [430, 404], [406, 404]], '#3c4a42');
  ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 3;
  ctx.strokeRect(406, 406, 24, 44);
  for (let i = 0; i < 4; i++) line(ctx, 411, 416 + i * 9, 425, 416 + i * 9, 'rgba(246,236,212,0.8)', 2);
}

function paintMidBuildings(ctx) {
  // smaller houses filling the gaps beside the tower
  rrect(ctx, 168, 216, 84, 216, 0, '#d9c8a4');
  poly(ctx, [[162, 220], [210, 182], [258, 220]], '#8a5a44');
  windowUnit(ctx, 188, 240, 30, 40, false, null);
  windowUnit(ctx, 188, 306, 30, 40, true, null);
  rrect(ctx, 196, 380, 28, 52, 3, '#6b4a34');
  rrect(ctx, 328, 228, 64, 204, 0, '#cfd4c2');
  poly(ctx, [[322, 232], [360, 198], [398, 232]], '#7a6a8c');
  windowUnit(ctx, 344, 252, 28, 38, true, null);
  windowUnit(ctx, 344, 316, 28, 38, false, null);
  rrect(ctx, 348, 384, 26, 48, 3, '#5d5a7e');
}

function buntingString(ctx, x1, y1, x2, y2, sag, diffs, markIndex) {
  const flags = 9;
  ctx.strokeStyle = 'rgba(70,55,40,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const colors = ['#c0453a', '#e8a13a', '#4a7d9a', '#7a9a5a', '#c96ba8'];
  for (let i = 0; i < flags; i++) {
    const t0 = (i + 0.12) / flags;
    const t1 = (i + 0.88) / flags;
    const px = (tt) => (1 - tt) * (1 - tt) * x1 + 2 * (1 - tt) * tt * ((x1 + x2) / 2) + tt * tt * x2;
    const py = (tt) => (1 - tt) * (1 - tt) * y1 + 2 * (1 - tt) * tt * (Math.max(y1, y2) + sag) + tt * tt * y2;
    let color = colors[i % colors.length];
    if (diffs.has('bunting') && i === markIndex) color = '#8c5ac9';
    poly(ctx, [[px(t0), py(t0)], [px(t1), py(t1)], [px((t0 + t1) / 2), py((t0 + t1) / 2) + 21]], color);
  }
}

function paintStreets(ctx) {
  // cobbled square
  vgrad(ctx, 0, 428, SCENE_W, SCENE_H - 428, [[0, '#b8a888'], [1, '#8f7f63']]);
  const rng = makeRng(4404);
  for (let row = 0; row < 9; row++) {
    const y = 442 + row * 19;
    const w = 34 + row * 4;
    for (let x = -10 + (row % 2) * 18; x < SCENE_W; x += w) {
      ctx.strokeStyle = 'rgba(90,75,55,0.4)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y, w / 2 - 2, 8.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (rng() > 0.6) ellipse(ctx, x + w / 2, y - 2, w / 4, 3.4, 'rgba(255,246,220,0.16)');
    }
  }
}

function fruitCrate(ctx, x, y, fruitColor, leafColor) {
  rrect(ctx, x, y, 56, 30, 3, '#9a7448');
  line(ctx, x, y + 10, x + 56, y + 10, 'rgba(90,62,32,0.7)', 2.5);
  line(ctx, x, y + 20, x + 56, y + 20, 'rgba(90,62,32,0.7)', 2.5);
  const rng = makeRng(x * 7 + y);
  for (let i = 0; i < 8; i++) {
    const fx = x + 9 + (i % 4) * 13 + rng() * 3;
    const fy = y - 4 - Math.floor(i / 4) * 10;
    disc(ctx, fx, fy, 7.5, fruitColor);
    disc(ctx, fx - 2.5, fy - 2.5, 2.4, 'rgba(255,255,255,0.4)');
    ellipse(ctx, fx + 3, fy - 7, 4, 2.2, leafColor);
  }
}

function paintFruitStall(ctx, diffs) {
  const x = 26, counterY = 502;
  // posts and striped canopy
  line(ctx, x + 8, counterY, x + 8, 424, '#6b4a2c', 6);
  line(ctx, x + 188, counterY, x + 188, 424, '#6b4a2c', 6);
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 ? '#f6ecd4' : '#4a7d9a';
    const x0 = x - 6 + i * 30;
    ctx.beginPath();
    ctx.moveTo(x0, 400);
    ctx.lineTo(x0 + 30, 400);
    ctx.lineTo(x0 + 34, 436);
    ctx.quadraticCurveTo(x0 + 17, 444, x0, 436);
    ctx.closePath();
    ctx.fill();
  }
  signBoard(ctx, x + 98, 388, 120, 26, 'FRUIT & HONEY', '#7a4a1e', '#ffe9bb', 15);
  // vendor behind the counter
  figure(ctx, x + 150, counterY + 6, 78, '#7a9a5a', '#c98a5e', '#e8dcc2');
  // counter with cloth
  rrect(ctx, x, counterY, 196, 52, 3, '#8a6844');
  rrect(ctx, x, counterY, 196, 14, 3, '#c0453a');
  for (let i = 0; i < 8; i++) line(ctx, x + 12 + i * 24, counterY, x + 12 + i * 24, counterY + 14, 'rgba(255,240,210,0.5)', 3);
  // crates of produce — the twin swaps the oranges for green apples
  fruitCrate(ctx, x + 8, counterY - 26, diffs.has('fruit') ? '#8fbf4d' : '#e8842e', '#5d8a52');
  fruitCrate(ctx, x + 72, counterY - 26, '#c0453a', '#5d8a52');
  fruitCrate(ctx, x + 40, counterY + 56, '#e8c93a', '#7a9a5a');
  // honey jars
  for (let i = 0; i < 3; i++) {
    rrect(ctx, x + 140 + i * 18, counterY - 22, 13, 20, 3, '#e8a13a');
    rrect(ctx, x + 141 + i * 18, counterY - 26, 11, 5, 2, '#8a5a1e');
  }
  // sacks beside the stall
  ellipse(ctx, x + 212, counterY + 44, 17, 13, '#b39a6b');
  ellipse(ctx, x + 212, counterY + 30, 10, 8, '#c2aa7c');
}

function paintFlowerStall(ctx, t) {
  const x = 352, counterY = 502;
  line(ctx, x + 8, counterY, x + 8, 424, '#6b4a2c', 6);
  line(ctx, x + 180, counterY, x + 180, 424, '#6b4a2c', 6);
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 ? '#f6ecd4' : '#c96ba8';
    const x0 = x - 6 + i * 29;
    ctx.beginPath();
    ctx.moveTo(x0, 400);
    ctx.lineTo(x0 + 29, 400);
    ctx.lineTo(x0 + 33, 436);
    ctx.quadraticCurveTo(x0 + 16, 444, x0, 436);
    ctx.closePath();
    ctx.fill();
  }
  signBoard(ctx, x + 94, 388, 104, 26, 'FLOWERS', '#5d3a5e', '#ffe9f4', 16);
  figure(ctx, x + 44, counterY + 6, 76, '#c96b4a', '#e0aa7e', '#f2d492');
  rrect(ctx, x, counterY, 188, 52, 3, '#8a6844');
  rrect(ctx, x, counterY, 188, 14, 3, '#7a9a5a');
  // buckets of blooms
  const buckets = [
    { bx: x + 86, colors: ['#d95f6e', '#e8849a', '#c0453a'] },
    { bx: x + 122, colors: ['#e8c93a', '#f2d492', '#e8a13a'] },
    { bx: x + 158, colors: ['#8c5ac9', '#c96ba8', '#e8a8d8'] },
  ];
  for (const b of buckets) {
    const rng = makeRng(b.bx * 3);
    for (let i = 0; i < 7; i++) {
      const fx = b.bx + (rng() - 0.5) * 26;
      const fy = counterY - 34 - rng() * 20;
      line(ctx, b.bx, counterY - 6, fx, fy, '#5d8a52', 2.2);
      disc(ctx, fx, fy, 6.5, b.colors[i % 3]);
      disc(ctx, fx, fy, 2.6, '#fff3c4');
    }
    poly(ctx, [[b.bx - 13, counterY - 2], [b.bx + 13, counterY - 2], [b.bx + 10, counterY - 24], [b.bx - 10, counterY - 24]], '#7d8a92');
    ellipse(ctx, b.bx, counterY - 24, 10, 3, '#aebac0');
  }
  // watering can
  rrect(ctx, x + 196, counterY + 34, 22, 18, 4, '#5d8a7a');
  line(ctx, x + 196, counterY + 40, x + 182, counterY + 30, '#5d8a7a', 4);
  disc(ctx, x + 180, counterY + 29, 4, '#4a7264');
  void t;
}

function pigeon(ctx, x, y, s, flip, pecking) {
  const d = flip ? -1 : 1;
  ellipse(ctx, x, y - 8 * s, 13 * s, 8.5 * s, '#8d9aa8');
  ellipse(ctx, x - 2 * d * s, y - 10 * s, 8 * s, 5.5 * s, '#75859a');
  const headY = pecking ? y - 6 * s : y - 19 * s;
  const headX = x + (pecking ? 13 : 10) * d * s;
  disc(ctx, headX, headY, 5.5 * s, '#5d7d8c');
  poly(ctx, [[headX + 4 * d * s, headY], [headX + 10 * d * s, headY + 2 * s], [headX + 4 * d * s, headY + 3.5 * s]], '#4a4038');
  disc(ctx, headX + 1.5 * d * s, headY - 1.5 * s, 1.4 * s, '#22303c');
  poly(ctx, [[x - 11 * d * s, y - 12 * s], [x - 22 * d * s, y - 8 * s], [x - 11 * d * s, y - 4 * s]], '#6b7c8e');
  line(ctx, x - 3 * s, y - 1 * s, x - 3 * s, y + 3 * s, '#c96b4a', 1.8 * s);
  line(ctx, x + 4 * s, y - 1 * s, x + 4 * s, y + 3 * s, '#c96b4a', 1.8 * s);
}

function paintFountain(ctx, t, diffs) {
  const cx = 290, baseY = 548;
  ellipse(ctx, cx, baseY + 8, 66, 10, 'rgba(90,75,55,0.35)');
  // basin
  poly(ctx, [[cx - 58, baseY - 26], [cx + 58, baseY - 26], [cx + 46, baseY + 4], [cx - 46, baseY + 4]], '#a89880');
  ellipse(ctx, cx, baseY - 26, 58, 11, '#c2b096');
  ellipse(ctx, cx, baseY - 27, 50, 8.5, '#7fb6c9');
  // central column and upper bowl
  rrect(ctx, cx - 7, baseY - 78, 14, 54, 4, '#a89880');
  poly(ctx, [[cx - 30, baseY - 78], [cx + 30, baseY - 78], [cx + 20, baseY - 64], [cx - 20, baseY - 64]], '#b8a888');
  ellipse(ctx, cx, baseY - 78, 30, 6, '#8fd0e0');
  disc(ctx, cx, baseY - 92, 7, '#c2b096');
  // falling water arcs, shimmering
  ctx.strokeStyle = 'rgba(190,230,245,0.85)';
  ctx.lineWidth = 2.4;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const reach = 34 + i * 9;
      const wob = Math.sin(t * 4 + i * 1.3 + s) * 1.6;
      ctx.beginPath();
      ctx.moveTo(cx + s * 6, baseY - 90);
      ctx.quadraticCurveTo(cx + s * reach, baseY - 84, cx + s * (reach + 6) + wob, baseY - 30);
      ctx.stroke();
    }
  }
  // pigeons around the basin — the twin is missing one
  pigeon(ctx, cx - 78, baseY + 16, 1, false, true);
  pigeon(ctx, cx - 44, baseY + 26, 0.9, true, false);
  if (!diffs.has('pigeon')) pigeon(ctx, cx + 52, baseY + 20, 1, true, true);
  pigeon(ctx, cx + 86, baseY + 30, 0.85, false, false);
  pigeon(ctx, cx - 20, baseY - 84, 0.8, false, false);
}

function paintPeople(ctx, t, diffs) {
  // shopper with a basket crossing the square
  figure(ctx, 244, 586, 86, '#8c5a7e', '#e0aa7e', '#f2d492');
  rrect(ctx, 262, 548, 26, 20, 3, '#b98d5a');
  ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(275, 548, 11, Math.PI, 0);
  ctx.stroke();
  disc(ctx, 270, 546, 6, '#c0453a');
  disc(ctx, 281, 545, 6, '#e8842e');
  // child with a balloon at the right — the twin changes its colour
  figure(ctx, 500, 588, 58, '#4a7d9a', '#c98a5e', null);
  const sway = Math.sin(t * 1.6) * 5;
  const bx = 526 + sway, by = 462 + Math.sin(t * 2.1) * 3;
  ctx.strokeStyle = 'rgba(70,55,40,0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(512, 552);
  ctx.quadraticCurveTo(520 + sway * 0.5, 508, bx, by + 26);
  ctx.stroke();
  const balloon = diffs.has('balloon') ? '#3a7bd5' : '#d94a4a';
  ellipse(ctx, bx, by, 21, 25, balloon);
  ellipse(ctx, bx - 7, by - 9, 6.5, 10, 'rgba(255,255,255,0.45)');
  poly(ctx, [[bx - 4, by + 24], [bx + 4, by + 24], [bx, by + 31]], balloon);
  // a bicycle leaning by the cafe wall
  const wx1 = 420, wx2 = 472, wy = 588;
  ctx.strokeStyle = '#3c4a52'; ctx.lineWidth = 3;
  for (const wx of [wx1, wx2]) {
    ctx.beginPath(); ctx.arc(wx, wy - 17, 17, 0, Math.PI * 2); ctx.stroke();
    disc(ctx, wx, wy - 17, 2.6, '#3c4a52');
  }
  line(ctx, wx1, wy - 17, 444, wy - 44, '#8c4a38', 3.5);
  line(ctx, 444, wy - 44, wx2, wy - 17, '#8c4a38', 3.5);
  line(ctx, 444, wy - 44, 440, wy - 17, '#8c4a38', 3.5);
  line(ctx, 440, wy - 17, wx1, wy - 17, '#8c4a38', 3);
  line(ctx, wx2, wy - 17, 466, wy - 50, '#3c4a52', 3);
  line(ctx, 458, wy - 52, 474, wy - 50, '#3c4a52', 3.5);
  line(ctx, 436, wy - 48, 450, wy - 48, '#5d4030', 4.5);
  // street lanterns flanking the square
  for (const lx of [176, 404]) {
    line(ctx, lx, 452, lx, 372, '#2e3a42', 5);
    lantern(ctx, lx, 366, 1.05, false, t);
  }
}

export function paintMarket(ctx, t, diffs) {
  paintSky(ctx, t);
  paintMidBuildings(ctx);
  paintTower(ctx, diffs);
  paintBakery(ctx, diffs);
  paintCafe(ctx, diffs);
  paintStreets(ctx);
  buntingString(ctx, 150, 176, 258, 158, 44, diffs, 4);
  buntingString(ctx, 322, 158, 430, 184, 44, diffs, -1);
  paintFruitStall(ctx, diffs);
  paintFlowerStall(ctx, t);
  paintFountain(ctx, t, diffs);
  paintPeople(ctx, t, diffs);
  vignette(ctx, SCENE_W, SCENE_H);
}
