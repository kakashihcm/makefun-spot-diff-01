// scene-camp.js — Level 3: "Pinewood Camp at Dusk".
// A tent, a campfire, an owl and a deer under a violet sky; the twin hides
// nine changes here, the most of the three paintings.

import {
  SCENE_W, SCENE_H, makeRng, vgrad, glow, disc, ellipse, poly, rrect,
  line, lantern, signBoard, sparkle, pine, vignette,
} from './paint.js';

function paintSky(ctx, t, diffs) {
  vgrad(ctx, 0, 0, SCENE_W, 330, [
    [0, '#1d2340'], [0.42, '#3d3560'], [0.72, '#7a4a6e'], [0.92, '#c96b5a'], [1, '#e8975a'],
  ]);
  // stars pricking through the upper sky
  const rng = makeRng(5505);
  for (let i = 0; i < 110; i++) {
    const x = rng() * SCENE_W;
    const y = rng() * rng() * 250;
    const tw = 0.35 + 0.6 * Math.abs(Math.sin(t * 1.4 + i * 2.3));
    ctx.fillStyle = `rgba(255,246,220,${(tw * (1 - y / 300)).toFixed(3)})`;
    const r = rng() > 0.88 ? 2.1 : 1.2;
    ctx.fillRect(x, y, r, r);
  }
  sparkle(ctx, 196, 62, 7, '#fff6dc', 0.8);
  sparkle(ctx, 338, 44, 6, '#fff6dc', 0.65);
  sparkle(ctx, 508, 150, 5.5, '#fff6dc', 0.6);
  // the moon — a crescent in the original, full in the twin
  glow(ctx, 92, 84, 74, 'rgba(240,238,210,0.4)', 'rgba(240,238,210,0)');
  disc(ctx, 92, 84, 27, '#f2ecd4');
  disc(ctx, 84, 76, 5, 'rgba(190,182,150,0.55)');
  disc(ctx, 100, 94, 4, 'rgba(190,182,150,0.5)');
  disc(ctx, 96, 72, 3, 'rgba(190,182,150,0.45)');
  if (!diffs.has('moon')) {
    // bite the crescent out with sky-coloured disc
    disc(ctx, 108, 74, 23, '#2c2c50');
  }
  // a shooting star only the twin gets
  if (diffs.has('star')) {
    const grad = ctx.createLinearGradient(392, 128, 468, 72);
    grad.addColorStop(0, 'rgba(255,246,220,0)');
    grad.addColorStop(1, 'rgba(255,246,220,0.95)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(392, 128);
    ctx.lineTo(468, 72);
    ctx.stroke();
    sparkle(ctx, 470, 70, 9, '#fff6dc', 0.95);
  }
  // far mountain ridge
  poly(ctx, [[0, 330], [70, 252], [150, 306], [238, 238], [330, 308], [420, 256], [500, 310], [560, 272], [560, 330]], '#33355c');
  poly(ctx, [[238, 238], [262, 262], [246, 266], [232, 258], [220, 264]], 'rgba(240,238,250,0.75)');
  poly(ctx, [[70, 252], [88, 270], [74, 274], [60, 266]], 'rgba(240,238,250,0.6)');
}

function paintForest(ctx, t) {
  // three receding ranks of pines
  const ranks = [
    { base: 372, hMin: 74, hMax: 118, color: '#2c3358', trunk: '#232744', seed: 6101, step: 34 },
    { base: 424, hMin: 104, hMax: 158, color: '#22382f', trunk: '#1a2a24', seed: 6202, step: 46 },
  ];
  for (const rank of ranks) {
    const rng = makeRng(rank.seed);
    for (let x = -16; x < SCENE_W + 20; x += rank.step) {
      const h = rank.hMin + rng() * (rank.hMax - rank.hMin);
      const jx = x + (rng() - 0.5) * 16;
      // keep a clearing in the middle of the nearer rank
      if (rank.base > 400 && jx > 120 && jx < 440) continue;
      pine(ctx, jx, rank.base + rng() * 10, h, rank.color, rank.trunk, Math.sin(t * 0.7 + jx) * 1.6);
    }
  }
  // clearing floor
  vgrad(ctx, 0, 414, SCENE_W, SCENE_H - 414, [[0, '#2e4a38'], [0.5, '#24402e'], [1, '#1a3022']]);
  ellipse(ctx, 288, 528, 216, 62, 'rgba(120,96,60,0.32)'); // worn earth around the camp
  ellipse(ctx, 288, 528, 168, 46, 'rgba(140,112,70,0.28)');
  // grass tufts and scattered stones
  const rng = makeRng(6303);
  for (let i = 0; i < 90; i++) {
    const x = rng() * SCENE_W;
    const y = 428 + rng() * 164;
    const s = 0.6 + (y - 420) / 160;
    ctx.strokeStyle = `rgba(110,160,105,${(0.35 + rng() * 0.4).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    for (let b = -1; b <= 1; b++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + b * 3 * s, y - 7 * s, x + b * 6 * s, y - 11 * s);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 16; i++) {
    const x = rng() * SCENE_W;
    const y = 446 + rng() * 140;
    ellipse(ctx, x, y, 5 + rng() * 9, 3 + rng() * 4, 'rgba(150,158,160,0.5)');
  }
}

function paintTent(ctx, t, diffs) {
  const x = 176, baseY = 512;
  ellipse(ctx, x, baseY + 8, 96, 13, 'rgba(0,0,0,0.35)');
  const cloth = diffs.has('tent') ? '#4a7d5a' : '#e07a3a';
  const clothDark = diffs.has('tent') ? '#3a6448' : '#c05f28';
  // guy ropes and pegs
  line(ctx, x - 62, baseY - 46, x - 104, baseY + 2, 'rgba(240,230,200,0.65)', 1.8);
  line(ctx, x + 62, baseY - 46, x + 104, baseY + 2, 'rgba(240,230,200,0.65)', 1.8);
  // A-frame body: lit face and shaded face
  poly(ctx, [[x, baseY - 118], [x - 84, baseY], [x, baseY]], cloth);
  poly(ctx, [[x, baseY - 118], [x + 84, baseY], [x, baseY]], clothDark);
  // seams
  line(ctx, x, baseY - 118, x - 42, baseY, 'rgba(0,0,0,0.18)', 2.5);
  line(ctx, x, baseY - 118, x + 42, baseY, 'rgba(0,0,0,0.22)', 2.5);
  // glowing doorway, one flap tied back
  glow(ctx, x, baseY - 34, 52, 'rgba(255,196,96,0.5)', 'rgba(255,196,96,0)');
  poly(ctx, [[x, baseY - 78], [x - 30, baseY], [x + 30, baseY]], '#ffca6a');
  poly(ctx, [[x, baseY - 78], [x + 30, baseY], [x + 8, baseY]], '#e8a13a');
  poly(ctx, [[x, baseY - 78], [x - 30, baseY], [x - 38, baseY - 6]], clothDark);
  // little flag on the ridge pole
  line(ctx, x, baseY - 118, x, baseY - 140, '#5d422a', 3.5);
  const wave = Math.sin(t * 4.4) * 3;
  poly(ctx, [[x, baseY - 140], [x + 26, baseY - 133 + wave], [x, baseY - 126]], '#c0453a');
  // backpack and boots by the door
  rrect(ctx, x + 58, baseY - 34, 30, 36, 9, '#37506b');
  rrect(ctx, x + 64, baseY - 24, 18, 16, 5, '#2c4056');
  rrect(ctx, x + 64, baseY - 42, 18, 12, 5, '#c96b4a');
  rrect(ctx, x - 66, baseY - 12, 20, 12, 4, '#5d4030');
  rrect(ctx, x - 42, baseY - 12, 20, 12, 4, '#5d4030');
}

function paintCampfire(ctx, t, diffs) {
  const x = 330, baseY = 540;
  const flicker = 0.92 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
  glow(ctx, x, baseY - 26, 118 * flicker, 'rgba(255,160,70,0.5)', 'rgba(255,160,70,0)');
  ellipse(ctx, x, baseY + 10, 58, 10, 'rgba(0,0,0,0.4)');
  // ring of stones
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const sx = x + Math.cos(a) * 44;
    const sy = baseY + 4 + Math.sin(a) * 10;
    ellipse(ctx, sx, sy, 10, 7, i % 2 ? '#6b7280' : '#7d8590');
    ellipse(ctx, sx - 2, sy - 2.5, 5, 3, 'rgba(255,255,255,0.22)');
  }
  // crossed logs
  line(ctx, x - 30, baseY + 4, x + 28, baseY - 10, '#5d3a22', 11);
  line(ctx, x + 30, baseY + 4, x - 26, baseY - 12, '#6e452a', 11);
  disc(ctx, x - 31, baseY + 5, 5.5, '#c9a877');
  disc(ctx, x + 31, baseY + 5, 5.5, '#c9a877');
  // layered flames, leaning with the breeze
  const lean = Math.sin(t * 2.6) * 5;
  const flame = (w, h, color, dx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w, baseY - 4);
    ctx.quadraticCurveTo(x - w * 0.7 + dx, baseY - h * 0.55, x + lean + dx, baseY - h * flicker);
    ctx.quadraticCurveTo(x + w * 0.7 + dx, baseY - h * 0.55, x + w, baseY - 4);
    ctx.quadraticCurveTo(x, baseY + 4, x - w, baseY - 4);
    ctx.fill();
  };
  flame(30, 76, '#e05a26', 0);
  flame(21, 60, '#f08a2e', -3);
  flame(13, 44, '#ffc94d', 2);
  flame(7, 28, '#fff0b0', 0);
  // rising sparks
  const rng = makeRng(6404);
  for (let i = 0; i < 14; i++) {
    const phase = (t * 0.24 + rng()) % 1;
    const sx = x + (rng() - 0.5) * 36 + Math.sin(t * 3 + i) * 6 * phase;
    const sy = baseY - 30 - phase * 92;
    ctx.fillStyle = `rgba(255,${170 + Math.floor(rng() * 60)},90,${(0.9 * (1 - phase)).toFixed(3)})`;
    ctx.fillRect(sx, sy, 2.6, 2.6);
  }
  // tripod and the kettle the twin takes off the fire
  line(ctx, x - 40, baseY + 2, x, baseY - 104, '#4a3421', 4);
  line(ctx, x + 40, baseY + 2, x, baseY - 104, '#4a3421', 4);
  line(ctx, x, baseY - 104, x, baseY - 84, '#333a45', 2.5);
  if (!diffs.has('kettle')) {
    const ky = baseY - 66;
    ctx.strokeStyle = '#2e343c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, ky - 8, 13, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ellipse(ctx, x, ky + 4, 19, 15, '#3c454f');
    ellipse(ctx, x - 6, ky, 7, 9, 'rgba(255,255,255,0.18)');
    rrect(ctx, x - 8, ky - 14, 16, 6, 3, '#2e343c');
    poly(ctx, [[x + 16, ky - 2], [x + 30, ky - 12], [x + 19, ky + 6]], '#3c454f');
    // curl of steam
    ctx.strokeStyle = 'rgba(245,248,250,0.75)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const wob = Math.sin(t * 2.2) * 3;
    ctx.moveTo(x + 28, ky - 14);
    ctx.quadraticCurveTo(x + 34 + wob, ky - 28, x + 27 - wob, ky - 42);
    ctx.stroke();
  }
  // log bench with a guitar resting against it
  rrect(ctx, x + 66, baseY - 16, 84, 20, 9, '#6e452a');
  ellipse(ctx, x + 150, baseY - 6, 9, 10, '#c9a877');
  ellipse(ctx, x + 150, baseY - 6, 5, 6, '#a87f52');
  const gx = x + 92, gy = baseY + 6;
  ellipse(ctx, gx, gy - 16, 17, 20, '#c98a44');
  ellipse(ctx, gx + 6, gy - 34, 13, 14, '#d9a45c');
  disc(ctx, gx + 3, gy - 26, 6.5, '#4a2e18');
  line(ctx, gx + 12, gy - 42, gx + 34, gy - 78, '#8a5f36', 7);
  rrect(ctx, gx + 30, gy - 88, 9, 16, 3, '#6e452a');
  // enamel mug on the bench
  rrect(ctx, x + 128, baseY - 30, 14, 14, 3, '#c0453a');
  ctx.strokeStyle = '#c0453a'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x + 145, baseY - 23, 5, -1.2, 1.2); ctx.stroke();
}

function paintLanternPost(ctx, t, diffs) {
  const x = 262;
  line(ctx, x, 528, x, 430, '#4a3421', 6);
  line(ctx, x, 432, x + 26, 432, '#4a3421', 5);
  lantern(ctx, x + 26, 448, 1.25, !diffs.has('lantern'), t);
  ellipse(ctx, x, 530, 16, 4.5, 'rgba(0,0,0,0.35)');
}

function paintOwl(ctx, t, diffs) {
  // a foreground pine at the right edge with a low branch
  pine(ctx, 536, 520, 330, '#16281f', '#101d16', Math.sin(t * 0.6) * 2);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(528, 330);
  ctx.quadraticCurveTo(492, 318, 452, 326);
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const bx = 458 + i * 12;
    line(ctx, bx, 324 - i * 0.6, bx - 8, 344, '#1d3628', 4);
    line(ctx, bx, 324 - i * 0.6, bx + 4, 346, '#22402e', 4);
  }
  if (diffs.has('owl')) return;
  const x = 470, y = 326; // feet on the branch
  ellipse(ctx, x, y - 26, 19, 27, '#7a5a3e');
  ellipse(ctx, x, y - 18, 12.5, 18, '#c9ab7e');
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(110,80,50,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 26 + i * 10, 8 - i, 0.3, Math.PI - 0.3);
    ctx.stroke();
  }
  // wings folded at the sides
  ellipse(ctx, x - 17, y - 26, 7, 20, '#64482e');
  ellipse(ctx, x + 17, y - 26, 7, 20, '#64482e');
  // head with ear tufts and great round eyes
  disc(ctx, x, y - 56, 17, '#8a6a48');
  poly(ctx, [[x - 15, y - 66], [x - 17, y - 82], [x - 5, y - 71]], '#7a5a3e');
  poly(ctx, [[x + 15, y - 66], [x + 17, y - 82], [x + 5, y - 71]], '#7a5a3e');
  disc(ctx, x - 7.5, y - 57, 7, '#f2e4c4');
  disc(ctx, x + 7.5, y - 57, 7, '#f2e4c4');
  const blink = (t % 4.6) > 4.42 ? 0.15 : 1;
  ellipse(ctx, x - 7.5, y - 57, 3.6, 3.6 * blink, '#2c2118');
  ellipse(ctx, x + 7.5, y - 57, 3.6, 3.6 * blink, '#2c2118');
  poly(ctx, [[x - 3.5, y - 49], [x + 3.5, y - 49], [x, y - 43]], '#e8a13a');
  line(ctx, x - 7, y - 2, x - 7, y + 3, '#e8a13a', 3);
  line(ctx, x + 7, y - 2, x + 7, y + 3, '#e8a13a', 3);
}

function paintDeer(ctx, diffs) {
  const x = 408, groundY = 500;
  const body = '#5a4632';
  ellipse(ctx, x, groundY + 4, 52, 8, 'rgba(0,0,0,0.35)');
  // legs
  for (const [lx, bend] of [[-30, 0], [-18, 4], [26, -3], [38, 2]]) {
    line(ctx, x + lx, groundY - 44, x + lx + bend, groundY - 20, body, 7);
    line(ctx, x + lx + bend, groundY - 20, x + lx + bend * 0.4, groundY, body, 5.5);
  }
  // body and pale belly
  ellipse(ctx, x, groundY - 58, 46, 25, body);
  ellipse(ctx, x + 2, groundY - 48, 36, 15, '#7a6248');
  for (const [sx, sy] of [[-24, -66], [-6, -72], [14, -64], [26, -56]]) {
    disc(ctx, x + sx, groundY + sy, 3.4, 'rgba(240,228,200,0.55)');
  }
  // tail
  poly(ctx, [[x - 44, groundY - 70], [x - 58, groundY - 52], [x - 42, groundY - 50]], body);
  // neck and head, turned toward the firelight
  poly(ctx, [[x + 30, groundY - 74], [x + 52, groundY - 112], [x + 66, groundY - 104], [x + 46, groundY - 56]], body);
  ellipse(ctx, x + 64, groundY - 108, 17, 11, body);
  poly(ctx, [[x + 76, groundY - 112], [x + 92, groundY - 102], [x + 76, groundY - 96]], '#6e563e');
  disc(ctx, x + 90, groundY - 102, 3.4, '#2c2118');
  disc(ctx, x + 66, groundY - 112, 3, '#1d1712');
  disc(ctx, x + 67, groundY - 113, 1.1, '#ffe9bb');
  // ears
  ellipse(ctx, x + 50, groundY - 118, 10, 4.5, body);
  ellipse(ctx, x + 60, groundY - 122, 9, 4, '#6e563e');
  // antlers — the twin's deer has lost them
  if (!diffs.has('deer')) {
    ctx.strokeStyle = '#c9b18a';
    ctx.lineCap = 'round';
    for (const s of [0, 1]) {
      const bx = x + 54 + s * 9, by = groundY - 118 - s * 3;
      ctx.lineWidth = 4 - s;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx - 8, by - 26, bx - 2, by - 44);
      ctx.stroke();
      ctx.lineWidth = 3 - s * 0.6;
      ctx.beginPath();
      ctx.moveTo(bx - 5, by - 18);
      ctx.quadraticCurveTo(bx - 16, by - 26, bx - 20, by - 38);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx - 4, by - 32);
      ctx.quadraticCurveTo(bx + 4, by - 40, bx + 6, by - 50);
      ctx.stroke();
    }
  }
}

function paintSignpost(ctx, diffs) {
  const x = 86;
  ellipse(ctx, x, 576, 26, 6, 'rgba(0,0,0,0.35)');
  line(ctx, x, 576, x, 470, '#5d422a', 9);
  disc(ctx, x, 466, 6, '#6e4f30');
  // upper board points to the lake — or, in the twin, the cave
  ctx.save();
  ctx.translate(x + 6, 492);
  ctx.rotate(-0.045);
  poly(ctx, [[-8, -15], [66, -15], [84, 0], [66, 15], [-8, 15]], '#7a5a36');
  ctx.strokeStyle = 'rgba(50,34,18,0.6)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-4, -11, 66, 22);
  ctx.fillStyle = '#ffe9bb';
  ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(diffs.has('sign') ? 'CAVE' : 'LAKE', 30, 1);
  ctx.restore();
  // lower board points back to camp
  ctx.save();
  ctx.translate(x - 6, 528);
  ctx.rotate(0.05);
  poly(ctx, [[8, -14], [-58, -14], [-74, 0], [-58, 14], [8, 14]], '#6e4f30');
  ctx.fillStyle = '#f2e2c0';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAMP', -28, 1);
  ctx.restore();
  // a hanging mug and a rope coil on the post
  rrect(ctx, x + 8, 540, 13, 13, 3, '#37506b');
  ctx.strokeStyle = '#b39a6b';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.ellipse(x - 14, 556, 11, 14, 0.2, 0, Math.PI * 2);
  ctx.stroke();
}

function mushroom(ctx, x, y, s, cap) {
  rrect(ctx, x - 4 * s, y - 14 * s, 8 * s, 14 * s, 3 * s, '#e8dcc2');
  ctx.fillStyle = cap;
  ctx.beginPath();
  ctx.arc(x, y - 13 * s, 13 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x, y - 6 * s, x - 13 * s, y - 13 * s);
  ctx.fill();
  disc(ctx, x - 5 * s, y - 19 * s, 2.4 * s, 'rgba(255,246,230,0.9)');
  disc(ctx, x + 4 * s, y - 22 * s, 2 * s, 'rgba(255,246,230,0.9)');
  disc(ctx, x + 7 * s, y - 15 * s, 1.7 * s, 'rgba(255,246,230,0.85)');
}

function paintForeground(ctx, t, diffs) {
  // great pines framing the left edge
  pine(ctx, 14, 560, 360, '#14241c', '#0e1a13', Math.sin(t * 0.55 + 2) * 2);
  pine(ctx, 66, 596, 250, '#182c21', '#101f16', Math.sin(t * 0.6) * 1.6);
  // mushroom cluster at their feet — the twin loses the big red cap
  if (!diffs.has('mushroom')) mushroom(ctx, 128, 576, 1.25, '#c0453a');
  mushroom(ctx, 102, 584, 0.85, '#c96b4a');
  mushroom(ctx, 152, 588, 0.7, '#a8563c');
  mushroom(ctx, 172, 580, 0.55, '#c0453a');
  // ferns
  const rng = makeRng(6505);
  for (const fx of [196, 240, 486, 524]) {
    for (let i = 0; i < 6; i++) {
      const a = -0.9 + i * 0.36;
      ctx.strokeStyle = 'rgba(90,140,95,0.8)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(fx, 592);
      ctx.quadraticCurveTo(fx + Math.sin(a) * 22, 592 - 26, fx + Math.sin(a) * 38, 592 - 34 + Math.abs(a) * 12);
      ctx.stroke();
    }
    void rng;
  }
  // fireflies drifting over the clearing
  for (let i = 0; i < 22; i++) {
    const fx = 60 + ((i * 173) % 440) + Math.sin(t * 0.7 + i * 2.1) * 16;
    const fy = 420 + ((i * 97) % 130) + Math.cos(t * 0.9 + i * 1.7) * 10;
    const pulse = Math.max(0, Math.sin(t * 1.8 + i * 2.7));
    if (pulse > 0.25) {
      glow(ctx, fx, fy, 11, `rgba(255,230,140,${(0.5 * pulse).toFixed(3)})`, 'rgba(255,230,140,0)');
      disc(ctx, fx, fy, 2, `rgba(255,244,190,${pulse.toFixed(3)})`);
    }
  }
}

export function paintCamp(ctx, t, diffs) {
  paintSky(ctx, t, diffs);
  paintForest(ctx, t);
  paintDeer(ctx, diffs);
  paintTent(ctx, t, diffs);
  paintLanternPost(ctx, t, diffs);
  paintCampfire(ctx, t, diffs);
  paintOwl(ctx, t, diffs);
  paintSignpost(ctx, diffs);
  paintForeground(ctx, t, diffs);
  vignette(ctx, SCENE_W, SCENE_H);
}
