// scene-harbor.js — Level 1: "Harbor at Dawn".
// Paints the whole scene from code. `diffs` is the set of difference ids
// active in this panel: empty for the original, full for the twin.

import {
  SCENE_W, SCENE_H, makeRng, vgrad, glow, disc, ellipse, poly, rrect,
  line, cloud, gull, lantern, signBoard, figure, vignette,
} from './paint.js';

const HORIZON = 332;

function paintSky(ctx, t, diffs) {
  vgrad(ctx, 0, 0, SCENE_W, HORIZON + 4, [
    [0, '#274b73'], [0.38, '#5d84a8'], [0.68, '#d9a06b'], [0.9, '#f7c489'], [1, '#ffd9a0'],
  ]);
  // rising sun with a warm halo
  glow(ctx, 392, 272, 150, 'rgba(255,214,140,0.85)', 'rgba(255,214,140,0)');
  disc(ctx, 392, 272, 33, '#ffe9b0');
  disc(ctx, 392, 272, 27, '#fff6d8');
  // dawn clouds, lit peach on top, mauve below
  cloud(ctx, 120, 66, 1.05, '#f2c9a4', '#8d7d9b');
  cloud(ctx, 330, 48, 0.8, '#f6d3ac', '#93829f');
  cloud(ctx, 492, 96, 0.95, '#f0c39c', '#87779a');
  cloud(ctx, 238, 118, 0.62, '#eec39e', '#7f7292');
  cloud(ctx, 66, 168, 0.55, '#e9bd97', '#776b8c');
  cloud(ctx, 452, 178, 0.6, '#f3cda6', '#8a7a99');
  // gulls wheeling over the water
  const flap = Math.sin(t * 2.4);
  gull(ctx, 196, 92, 1.0, '#33475e', flap);
  gull(ctx, 252, 70, 0.8, '#3d546c', -flap);
  if (!diffs.has('gull')) gull(ctx, 150, 122, 0.9, '#2c4056', flap * 0.7);
  gull(ctx, 432, 128, 0.85, '#3d546c', -flap * 0.8);
  gull(ctx, 486, 66, 0.7, '#33475e', flap);
  gull(ctx, 316, 150, 0.62, '#46586e', -flap);
}

function paintHeadland(ctx, t, diffs) {
  // rocky headland on the left carrying the lighthouse
  poly(ctx, [[0, HORIZON], [0, 268], [46, 240], [104, 238], [150, 272], [172, HORIZON]], '#3d4a58');
  poly(ctx, [[0, HORIZON], [0, 292], [60, 268], [128, 282], [158, HORIZON]], '#2f3b48');
  ellipse(ctx, 52, 262, 30, 9, '#55636e');
  ellipse(ctx, 116, 272, 24, 8, '#4b5966');
  // a few pines on the point
  for (const [x, y, h] of [[26, 262, 44], [132, 268, 38], [146, 282, 30]]) {
    poly(ctx, [[x, y - h], [x - h * 0.3, y], [x + h * 0.3, y]], '#22382f');
    poly(ctx, [[x, y - h * 1.18], [x - h * 0.22, y - h * 0.42], [x + h * 0.22, y - h * 0.42]], '#2a463a');
  }
  // lighthouse tower, red and white bands
  const tx = 82, baseY = 246, topY = 158;
  poly(ctx, [[tx - 17, baseY], [tx - 12, topY], [tx + 12, topY], [tx + 17, baseY]], '#f2ead8');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tx - 17, baseY); ctx.lineTo(tx - 12, topY);
  ctx.lineTo(tx + 12, topY); ctx.lineTo(tx + 17, baseY);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#c0453a';
  ctx.fillRect(tx - 18, 196, 36, 17);
  ctx.fillRect(tx - 18, 228, 36, 18);
  ctx.fillStyle = 'rgba(90,60,40,0.25)';
  ctx.fillRect(tx + 4, topY, 14, baseY - topY);
  ctx.restore();
  rrect(ctx, tx - 5, 214, 10, 14, 4, '#3a3f4a'); // tower window
  // gallery and lamp room
  rrect(ctx, tx - 16, topY - 6, 32, 7, 2, '#333a45');
  const lampLit = !diffs.has('beam');
  if (lampLit) {
    // sweeping beam out over the sea
    const sway = Math.sin(t * 0.5) * 14;
    const grad = ctx.createLinearGradient(tx, topY - 18, 470, 120 + sway);
    grad.addColorStop(0, 'rgba(255,236,170,0.5)');
    grad.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(tx + 8, topY - 24);
    ctx.lineTo(478, 92 + sway);
    ctx.lineTo(478, 168 + sway);
    ctx.lineTo(tx + 8, topY - 10);
    ctx.closePath();
    ctx.fill();
    glow(ctx, tx, topY - 17, 46, 'rgba(255,230,160,0.8)', 'rgba(255,230,160,0)');
  }
  rrect(ctx, tx - 10, topY - 26, 20, 20, 3, lampLit ? '#ffe9a8' : '#59626e');
  if (lampLit) disc(ctx, tx, topY - 16, 5.5, '#fff8dc');
  line(ctx, tx - 10, topY - 26, tx - 10, topY - 6, '#333a45', 2.5);
  line(ctx, tx + 10, topY - 26, tx + 10, topY - 6, '#333a45', 2.5);
  poly(ctx, [[tx - 14, topY - 26], [tx, topY - 42], [tx + 14, topY - 26]], '#8c332b');
  disc(ctx, tx, topY - 44, 3, '#333a45');
  // keeper's cottage at the foot of the tower
  rrect(ctx, 108, 222, 42, 26, 2, '#e8dcc2');
  poly(ctx, [[104, 224], [129, 206], [154, 224]], '#7a4a34');
  rrect(ctx, 122, 232, 11, 16, 2, '#5d3a24');
  rrect(ctx, 137, 230, 9, 9, 1, '#ffd98a');
}

function paintShoreHouses(ctx, diffs) {
  // far shore hill and a row of harbour houses on the right
  poly(ctx, [[330, HORIZON], [398, 288], [486, 276], [560, 292], [560, HORIZON]], '#46586a');
  const houses = [
    { x: 372, w: 44, h: 46, wall: '#e6d3ae', roof: '#9c4a38' },
    { x: 420, w: 40, h: 56, wall: '#dcc7a8', roof: '#5d6e7e' },
    { x: 464, w: 46, h: 50, wall: '#ecd9b8', roof: '#a8563c' },
    { x: 514, w: 44, h: 60, wall: '#e2cda6', roof: '#6b4a3a' },
  ];
  houses.forEach((hs, i) => {
    const top = HORIZON - hs.h;
    rrect(ctx, hs.x, top, hs.w, hs.h, 2, hs.wall);
    poly(ctx, [[hs.x - 4, top + 2], [hs.x + hs.w / 2, top - 17], [hs.x + hs.w + 4, top + 2]], hs.roof);
    rrect(ctx, hs.x + hs.w - 13, top - 22, 8, 14, 1, '#8a7a68'); // chimney
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const wx = hs.x + 8 + c * (hs.w - 24);
        const wy = top + 10 + r * 20;
        // the twin leaves one window of the third house dark
        const dark = diffs.has('window') && i === 2 && r === 0 && c === 1;
        const lit = !dark && (i + r + c) % 2 === 0;
        rrect(ctx, wx, wy, 11, 13, 1.5, lit ? '#ffd98a' : '#3d4c5e');
        line(ctx, wx + 5.5, wy, wx + 5.5, wy + 13, 'rgba(60,45,30,0.6)', 1.4);
      }
    }
    rrect(ctx, hs.x + hs.w / 2 - 6, HORIZON - 18, 12, 18, 2, '#5d4030');
  });
}

function paintSea(ctx, t) {
  vgrad(ctx, 0, HORIZON, SCENE_W, 150, [
    [0, '#7fa3b0'], [0.25, '#4d7d90'], [0.65, '#356276'], [1, '#2a5266'],
  ]);
  // sun glitter path under the sun
  const rng = makeRng(1101);
  for (let i = 0; i < 90; i++) {
    const y = HORIZON + 6 + rng() * 128;
    const spread = 14 + (y - HORIZON) * 0.55;
    const x = 392 + (rng() - 0.5) * 2 * spread;
    const w = 6 + rng() * 22 * (0.4 + (y - HORIZON) / 150);
    const tw = 0.35 + 0.4 * Math.abs(Math.sin(t * 1.6 + i * 1.7));
    ctx.fillStyle = `rgba(255,214,150,${tw.toFixed(3)})`;
    ctx.fillRect(x - w / 2, y, w, 2.2);
  }
  // gentle wave strokes elsewhere
  for (let i = 0; i < 70; i++) {
    const x = rng() * SCENE_W;
    const y = HORIZON + 8 + rng() * 132;
    const w = 10 + rng() * 26;
    ctx.strokeStyle = `rgba(220,240,245,${(0.1 + rng() * 0.16).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 2.5, x + w, y);
    ctx.stroke();
  }
  // bobbing channel buoy
  const bob = Math.sin(t * 1.8) * 2.5;
  ellipse(ctx, 322, 462 + bob, 17, 4.5, 'rgba(10,30,40,0.35)');
  poly(ctx, [[310, 460 + bob], [334, 460 + bob], [328, 442 + bob], [316, 442 + bob]], '#c0453a');
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(313, 450 + bob, 18, 5);
  disc(ctx, 322, 438 + bob, 4, '#ffd98a');
}

function paintSailboat(ctx, t, diffs) {
  const x = 218, y = 414 + Math.sin(t * 1.3) * 2;
  ellipse(ctx, x, y + 16, 58, 7, 'rgba(10,30,40,0.4)');
  // hull
  poly(ctx, [[x - 52, y], [x + 54, y], [x + 38, y + 17], [x - 34, y + 17]], '#6e3f2a');
  ctx.fillStyle = '#8c5a38';
  ctx.fillRect(x - 52, y - 4, 106, 6);
  // mast and rigging
  line(ctx, x - 2, y - 4, x - 2, y - 104, '#4a3421', 4);
  line(ctx, x - 2, y - 102, x + 50, y - 2, 'rgba(40,40,50,0.55)', 1.4);
  line(ctx, x - 2, y - 102, x - 48, y - 2, 'rgba(40,40,50,0.55)', 1.4);
  // mainsail: cream with a red band — the twin repaints it teal
  const sailMain = diffs.has('sail') ? '#2e8b8b' : '#f6ecd4';
  const sailBand = diffs.has('sail') ? '#f2d492' : '#c0453a';
  ctx.fillStyle = sailMain;
  ctx.beginPath();
  ctx.moveTo(x + 3, y - 100);
  ctx.quadraticCurveTo(x + 40, y - 58, x + 44, y - 8);
  ctx.lineTo(x + 3, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = sailBand;
  ctx.fillRect(x, y - 52, 52, 13);
  ctx.fillStyle = 'rgba(90,70,50,0.18)';
  ctx.fillRect(x + 3, y - 104, 7, 100);
  ctx.restore();
  // jib
  ctx.fillStyle = '#efe0c2';
  ctx.beginPath();
  ctx.moveTo(x - 7, y - 96);
  ctx.quadraticCurveTo(x - 34, y - 52, x - 42, y - 8);
  ctx.lineTo(x - 7, y - 8);
  ctx.closePath();
  ctx.fill();
  // pennant at the masthead
  const wave = Math.sin(t * 5) * 3;
  poly(ctx, [[x - 2, y - 104], [x + 20, y - 99 + wave], [x - 2, y - 93]], '#c0453a');
  figure(ctx, x - 26, y - 2, 34, '#37506b', '#e0aa7e', '#c9a35c');
}

function paintFishingBoat(ctx, t, diffs) {
  const x = 456, y = 440 + Math.sin(t * 1.1 + 2) * 2;
  ellipse(ctx, x, y + 15, 62, 7, 'rgba(10,30,40,0.4)');
  poly(ctx, [[x - 56, y], [x + 58, y], [x + 42, y + 18], [x - 38, y + 18]], '#33566b');
  ctx.fillStyle = '#c9a35c';
  ctx.fillRect(x - 56, y - 5, 114, 6);
  // cabin with a lit porthole
  rrect(ctx, x + 8, y - 34, 40, 30, 3, '#e8dcc2');
  poly(ctx, [[x + 4, y - 33], [x + 28, y - 46], [x + 52, y - 33]], '#7a4a34');
  disc(ctx, x + 28, y - 20, 6, '#ffd98a');
  ctx.strokeStyle = '#5d4030'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 28, y - 20, 6, 0, Math.PI * 2); ctx.stroke();
  // mast, boom and the little flag the twin loses
  line(ctx, x - 18, y - 4, x - 18, y - 78, '#4a3421', 4);
  line(ctx, x - 18, y - 30, x - 50, y - 12, '#4a3421', 3);
  line(ctx, x - 18, y - 76, x + 44, y - 40, 'rgba(40,40,50,0.5)', 1.3);
  if (!diffs.has('flag')) {
    const wave = Math.sin(t * 6) * 2.5;
    poly(ctx, [[x - 18, y - 78], [x + 8, y - 72 + wave], [x - 18, y - 65]], '#e8a13a');
    disc(ctx, x - 10, y - 71 + wave * 0.5, 2.6, '#7a4a1e');
  }
  // crates and nets on deck
  rrect(ctx, x - 46, y - 20, 20, 16, 2, '#9a7448');
  line(ctx, x - 46, y - 20, x - 26, y - 4, '#7a5a34', 2);
  line(ctx, x - 26, y - 20, x - 46, y - 4, '#7a5a34', 2);
  ellipse(ctx, x - 4, y - 8, 13, 6, '#5d7a5e');
  figure(ctx, x + 52, y - 2, 36, '#8c4a38', '#c98a5e', '#37506b');
}

function paintRowboat(ctx, t) {
  const x = 96, y = 458 + Math.sin(t * 1.5 + 1) * 2;
  ellipse(ctx, x, y + 12, 44, 6, 'rgba(10,30,40,0.4)');
  poly(ctx, [[x - 42, y], [x + 44, y], [x + 30, y + 14], [x - 28, y + 14]], '#7a4a2e');
  ctx.fillStyle = '#96613c';
  ctx.fillRect(x - 42, y - 4, 86, 5);
  figure(ctx, x - 4, y - 2, 32, '#5d6e4a', '#e0aa7e', '#8c332b');
  line(ctx, x + 8, y - 16, x + 40, y + 6, '#6b4a2c', 3.5); // oar
  ellipse(ctx, x + 44, y + 8, 10, 3, 'rgba(220,240,245,0.5)');
}

function barrel(ctx, x, y, s) {
  ctx.fillStyle = '#8a5f36';
  ctx.beginPath();
  ctx.moveTo(x - 15 * s, y);
  ctx.quadraticCurveTo(x - 19 * s, y - 22 * s, x - 14 * s, y - 42 * s);
  ctx.lineTo(x + 14 * s, y - 42 * s);
  ctx.quadraticCurveTo(x + 19 * s, y - 22 * s, x + 15 * s, y);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x, y - 42 * s, 14 * s, 4 * s, '#a87a48');
  ctx.strokeStyle = '#4a3421';
  ctx.lineWidth = 3 * s;
  for (const yy of [y - 10 * s, y - 32 * s]) {
    ctx.beginPath();
    ctx.moveTo(x - 17 * s, yy);
    ctx.quadraticCurveTo(x, yy + 3 * s, x + 17 * s, yy);
    ctx.stroke();
  }
  line(ctx, x, y - 40 * s, x, y - 2 * s, 'rgba(60,40,20,0.35)', 2 * s);
}

function paintDock(ctx, t, diffs) {
  // plank deck in the foreground
  vgrad(ctx, 0, 478, SCENE_W, SCENE_H - 478, [[0, '#8a6844'], [1, '#63482c']]);
  const rng = makeRng(2202);
  for (let i = 0; i < 9; i++) {
    const y = 486 + i * 14;
    line(ctx, 0, y, SCENE_W, y, 'rgba(50,34,18,0.55)', 2);
  }
  for (let i = 0; i < 26; i++) {
    const x = rng() * SCENE_W;
    const y = 484 + rng() * 108;
    line(ctx, x, y, x + 26 + rng() * 40, y, 'rgba(70,48,26,0.35)', 1.6);
  }
  line(ctx, 0, 478, SCENE_W, 478, '#a87f52', 5);
  // mooring posts dropping into the water
  for (const x of [36, 196, 356, 520]) {
    rrect(ctx, x - 7, 452, 14, 44, 3, '#5d422a');
    ellipse(ctx, x, 453, 8, 3.5, '#7a5a3a');
  }
  // a gull standing guard on the second post
  const gx = 196, gy = 452;
  ellipse(ctx, gx, gy - 9, 13, 8, '#eef2f2');
  disc(ctx, gx + 11, gy - 17, 6, '#f7fafa');
  poly(ctx, [[gx + 16, gy - 17], [gx + 25, gy - 15], [gx + 16, gy - 13]], '#e8a13a');
  disc(ctx, gx + 12, gy - 18, 1.6, '#22303c');
  poly(ctx, [[gx - 11, gy - 12], [gx - 22, gy - 16], [gx - 12, gy - 5]], '#b9c8ce');
  line(ctx, gx - 2, gy - 2, gx - 2, gy + 2, '#e8a13a', 2);
  line(ctx, gx + 4, gy - 2, gx + 4, gy + 2, '#e8a13a', 2);
  // crates stacked at the left, a cat asleep on top
  rrect(ctx, 22, 528, 58, 46, 3, '#9a7448');
  rrect(ctx, 34, 488, 48, 42, 3, '#a87f52');
  for (const [x, y, w, h] of [[22, 528, 58, 46], [34, 488, 48, 42]]) {
    line(ctx, x, y, x + w, y + h, 'rgba(90,62,32,0.7)', 3);
    line(ctx, x + w, y, x, y + h, 'rgba(90,62,32,0.7)', 3);
    ctx.strokeStyle = 'rgba(70,48,26,0.8)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  }
  ellipse(ctx, 58, 482, 17, 8, '#4a4038');
  disc(ctx, 72, 478, 7.5, '#4a4038');
  poly(ctx, [[67, 472], [69, 464], [73, 471]], '#4a4038');
  poly(ctx, [[73, 471], [77, 464], [78, 472]], '#4a4038');
  ctx.strokeStyle = '#4a4038'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(43, 484);
  ctx.quadraticCurveTo(32, 478, 36, 468 + Math.sin(t * 1.4) * 2);
  ctx.stroke();
  // lamp post with a still-burning lantern
  line(ctx, 128, 586, 128, 492, '#2e3a42', 6);
  line(ctx, 128, 494, 152, 494, '#2e3a42', 5);
  lantern(ctx, 152, 508, 1.15, true, t);
  ellipse(ctx, 128, 588, 20, 5, 'rgba(0,0,0,0.3)');
  // coiled rope and a bucket
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = i % 2 ? '#b39a6b' : '#9a8258';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(238, 566 - i * 5, 24 - i * 4, 8 - i * 1.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  poly(ctx, [[282, 574], [306, 574], [302, 546], [286, 546]], '#7d8a92');
  ellipse(ctx, 294, 546, 10, 3.5, '#aebac0');
  // the pier sign — the twin renumbers it
  line(ctx, 336, 584, 336, 508, '#5d422a', 7);
  signBoard(ctx, 336, 500, 92, 34, diffs.has('sign') ? 'PIER 6' : 'PIER 9', '#37506b', '#ffe9bb', 21);
  // barrels at the right; the twin takes the middle one away
  barrel(ctx, 442, 580, 1.05);
  if (!diffs.has('barrel')) barrel(ctx, 484, 586, 1.15);
  barrel(ctx, 528, 578, 1.0);
  ellipse(ctx, 484, 590, 62, 7, 'rgba(0,0,0,0.28)');
  // fisherman casting off the edge
  figure(ctx, 388, 578, 74, '#37506b', '#c98a5e', '#c9a35c');
  line(ctx, 398, 540, 452, 492, '#4a3421', 3);
  ctx.strokeStyle = 'rgba(240,248,250,0.75)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(452, 492);
  ctx.quadraticCurveTo(470, 452, 458, 486 + Math.sin(t * 2) * 2);
  ctx.stroke();
  disc(ctx, 458, 488 + Math.sin(t * 2) * 2, 3, '#c0453a');
}

export function paintHarbor(ctx, t, diffs) {
  paintSky(ctx, t, diffs);
  paintHeadland(ctx, t, diffs);
  paintShoreHouses(ctx, diffs);
  paintSea(ctx, t);
  paintRowboat(ctx, t);
  paintSailboat(ctx, t, diffs);
  paintFishingBoat(ctx, t, diffs);
  paintDock(ctx, t, diffs);
  vignette(ctx, SCENE_W, SCENE_H);
}
