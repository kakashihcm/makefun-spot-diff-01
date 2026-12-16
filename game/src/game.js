// game.js — Twinlight Harbor: hunt the differences between two paintings.
// Owns the game state, input, HUD, markers, hints, overlays and the
// screenshot staging. Scene painting lives in the scene-*.js modules.

import { LEVELS } from './levels.js';
import { SCENE_W, SCENE_H, sparkle } from './paint.js';
import { shotPlan } from './shots.js';
import {
  playFind, playWrong, playHint, playClick, playWin, setMuted, isMuted,
} from './sound.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('panel-left');
const rightCanvas = $('panel-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');

const HINTS_PER_LEVEL = 3;
const WRONG_PENALTY_SECONDS = 5;

const state = {
  levelIndex: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: HINTS_PER_LEVEL,
  hintsUsed: 0,
  startedAt: performance.now(),
  baseSeconds: 0,
  penaltySeconds: 0,
  finished: false,
  frozen: false,
  freezeT: 0,
  hint: null,          // { diff, until }
  wrongMarks: [],      // { x, y, born }
  sparkles: [],        // { x, y, vx, vy, born, life }
  results: [null, null, null],
  toastTimer: 0,
};

function level() { return LEVELS[state.levelIndex]; }
function allDiffIds() { return new Set(level().diffs.map((d) => d.id)); }

function elapsedSeconds() {
  if (state.frozen) return state.baseSeconds + state.penaltySeconds;
  const live = (performance.now() - state.startedAt) / 1000;
  return state.baseSeconds + live + state.penaltySeconds;
}

function fmtTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function showToast(text, ms = 2400) {
  const toast = $('toast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove('show'), ms);
}

function updateHud() {
  const total = level().diffs.length;
  const found = state.found.size;
  $('lvl-name').textContent = `Level ${state.levelIndex + 1} · ${level().name}`;
  $('lvl-sub').textContent = level().sub;
  $('hud-found').textContent = `${found} / ${total}`;
  $('hud-remain').textContent = String(total - found);
  $('hud-time').textContent = fmtTime(elapsedSeconds());
  $('hud-mistakes').textContent = String(state.mistakes);
  const hintBtn = $('btn-hint');
  hintBtn.textContent = `Hint (${state.hintsLeft})`;
  hintBtn.disabled = state.hintsLeft <= 0 || state.finished;
}

function startLevel(index) {
  state.levelIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintsUsed = 0;
  state.baseSeconds = 0;
  state.penaltySeconds = 0;
  state.startedAt = performance.now();
  state.finished = false;
  state.hint = null;
  state.wrongMarks = [];
  state.sparkles = [];
  hideOverlays();
  updateHud();
}

function hideOverlays() {
  for (const id of ['overlay-win', 'overlay-levels', 'overlay-done']) {
    $(id).classList.remove('show');
  }
}

function burstSparkles(x, y) {
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 34 + Math.random() * 86;
    state.sparkles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 34,
      born: performance.now(),
      life: 620 + Math.random() * 420,
      size: 4 + Math.random() * 7,
    });
  }
}

function starsFor(seconds, mistakes, hintsUsed, par) {
  let stars = 3;
  if (seconds > par || mistakes >= 3 || hintsUsed >= 2) stars -= 1;
  if (seconds > par * 1.9 || mistakes >= 6) stars -= 1;
  return Math.max(1, stars);
}

function starRow(lit, total = 3) {
  let html = '';
  for (let i = 0; i < total; i++) {
    html += i < lit ? '<span class="lit">★</span>' : '<span>★</span>';
  }
  return html;
}

function finishLevel() {
  state.finished = true;
  const seconds = Math.floor(elapsedSeconds());
  const stars = starsFor(seconds, state.mistakes, state.hintsUsed, level().parSeconds);
  state.results[state.levelIndex] = { stars, seconds, mistakes: state.mistakes };
  playWin();
  updateHud();
  setTimeout(() => {
    $('win-title').textContent = `${level().name} — complete!`;
    $('win-sub').textContent = state.levelIndex === LEVELS.length - 1
      ? 'The last twin gives up its secrets.'
      : 'Every difference found. The twin gives up its secrets.';
    $('win-stars').innerHTML = starRow(stars);
    $('win-time').textContent = fmtTime(seconds);
    $('win-mistakes').textContent = String(state.mistakes);
    $('win-hints').textContent = String(state.hintsUsed);
    $('btn-win-next').textContent = state.levelIndex === LEVELS.length - 1
      ? 'See the gallery →' : 'Next painting →';
    $('overlay-win').classList.add('show');
  }, state.frozen ? 60 : 850);
}

function showDone() {
  const done = state.results.filter(Boolean);
  const totalStars = done.reduce((sum, r) => sum + r.stars, 0);
  const totalSeconds = done.reduce((sum, r) => sum + r.seconds, 0);
  const totalMistakes = done.reduce((sum, r) => sum + r.mistakes, 0);
  const totalDiffs = LEVELS.reduce((sum, l) => sum + l.diffs.length, 0);
  $('done-stars').innerHTML = starRow(totalStars, 9);
  $('done-time').textContent = fmtTime(totalSeconds);
  $('done-mistakes').textContent = String(totalMistakes);
  $('done-found').textContent = String(totalDiffs);
  hideOverlays();
  $('overlay-done').classList.add('show');
}

function onPanelClick(event) {
  if (state.finished || state.frozen) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * SCENE_W;
  const y = ((event.clientY - rect.top) / rect.height) * SCENE_H;
  const diffs = level().diffs;
  // nearest unfound difference inside its radius wins
  let best = null;
  let bestDist = Infinity;
  for (const diff of diffs) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    burstSparkles(best.x, best.y);
    playFind();
    const remain = diffs.length - state.found.size;
    showToast(remain > 0
      ? `Found — ${best.label}! ${remain} to go.`
      : `Found — ${best.label}! That was the last one.`);
    updateHud();
    if (remain === 0) finishLevel();
    return;
  }
  // clicking an already-found difference is free
  for (const diff of diffs) {
    if (state.found.has(diff.id) && Math.hypot(x - diff.x, y - diff.y) <= diff.r) return;
  }
  state.mistakes += 1;
  state.penaltySeconds += WRONG_PENALTY_SECONDS;
  state.wrongMarks.push({ x, y, born: performance.now() });
  playWrong();
  showToast(`Nothing differs there — +${WRONG_PENALTY_SECONDS}s penalty.`, 1700);
  updateHud();
}

function useHint() {
  if (state.finished || state.hintsLeft <= 0) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hint = { diff, until: performance.now() + 2800 };
  playHint();
  showToast('A glimmer gathers around something that differs…', 2000);
  updateHud();
}

function openLevels() {
  const wrap = $('level-cards');
  wrap.innerHTML = '';
  LEVELS.forEach((lvl, i) => {
    const card = document.createElement('button');
    card.className = 'level-card';
    card.type = 'button';
    const thumb = document.createElement('canvas');
    thumb.width = SCENE_W;
    thumb.height = SCENE_H;
    lvl.paint(thumb.getContext('2d'), 9.5, new Set());
    const name = document.createElement('div');
    name.className = 'lc-name';
    name.textContent = `${i + 1}. ${lvl.name}`;
    const meta = document.createElement('div');
    meta.className = 'lc-meta';
    meta.textContent = `${lvl.diffs.length} differences`;
    const stars = document.createElement('div');
    stars.className = 'lc-stars';
    const result = state.results[i];
    stars.textContent = result
      ? '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars)
      : '☆☆☆';
    card.append(thumb, name, meta, stars);
    card.addEventListener('click', () => { playClick(); startLevel(i); });
    wrap.appendChild(card);
  });
  hideOverlays();
  $('overlay-levels').classList.add('show');
}

function drawMarker(ctx, diff, t) {
  const r = Math.max(27, Math.min(46, diff.r * 0.92)) + Math.sin(t * 2.6) * 1.6;
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(60,36,8,0.55)';
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r + 2, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 3.6;
  ctx.strokeStyle = '#ffd24d';
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.arc(diff.x, diff.y, r - 4.5, 0, Math.PI * 2); ctx.stroke();
  sparkle(ctx, diff.x + r * 0.72, diff.y - r * 0.72, 8 + Math.sin(t * 3.4) * 2, '#fff3c4', 0.95);
  ctx.restore();
}

function drawHintRing(ctx, diff, now) {
  const phase = ((now / 900) % 1);
  for (let i = 0; i < 2; i++) {
    const p = (phase + i * 0.5) % 1;
    const r = 16 + p * 52;
    ctx.save();
    ctx.globalAlpha = 0.85 * (1 - p);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#7ae0ff';
    ctx.beginPath(); ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  sparkle(ctx, diff.x, diff.y, 11, '#c8f4ff', 0.9);
}

function drawWrongMark(ctx, mark, now) {
  const age = (now - mark.born) / 850;
  if (age >= 1) return;
  const s = 13 * (1 + age * 0.5);
  ctx.save();
  ctx.globalAlpha = 1 - age;
  ctx.strokeStyle = '#e83a3a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s);
  ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s);
  ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
  ctx.restore();
}

function drawSparkles(ctx, now) {
  for (const p of state.sparkles) {
    const age = (now - p.born) / p.life;
    if (age >= 1) continue;
    const dt = (now - p.born) / 1000;
    const x = p.x + p.vx * dt;
    const y = p.y + p.vy * dt + 130 * dt * dt;
    sparkle(ctx, x, y, p.size * (1 - age * 0.6), '#ffd98a', 1 - age);
  }
}

function renderPanel(ctx, diffs, t, now) {
  level().paint(ctx, t, diffs);
  for (const diff of level().diffs) {
    if (state.found.has(diff.id)) drawMarker(ctx, diff, t);
  }
  if (state.hint && now < state.hint.until) drawHintRing(ctx, state.hint.diff, now);
  for (const mark of state.wrongMarks) drawWrongMark(ctx, mark, now);
  drawSparkles(ctx, now);
}

let lastHudSecond = -1;
function frame() {
  const now = performance.now();
  const t = state.frozen ? state.freezeT : now / 1000;
  const renderNow = state.frozen ? 42000 : now;
  renderPanel(leftCtx, new Set(), t, renderNow);
  renderPanel(rightCtx, allDiffIds(), t, renderNow);
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.born < 900);
  state.sparkles = state.sparkles.filter((p) => now - p.born < p.life);
  const second = Math.floor(elapsedSeconds());
  if (second !== lastHudSecond && !state.finished) {
    lastHudSecond = second;
    $('hud-time').textContent = fmtTime(elapsedSeconds());
  }
  requestAnimationFrame(frame);
}

function applyShot(plan) {
  state.frozen = true;
  state.freezeT = plan.freezeT;
  startLevel(plan.level);
  state.frozen = true;
  state.freezeT = plan.freezeT;
  state.found = new Set(plan.found);
  state.baseSeconds = plan.seconds;
  state.mistakes = plan.mistakes;
  state.hintsLeft = plan.hintsLeft;
  state.hintsUsed = HINTS_PER_LEVEL - plan.hintsLeft;
  if (plan.hintOn) {
    const diff = level().diffs.find((d) => d.id === plan.hintOn);
    state.hint = { diff, until: 42000 + 60000 };
  }
  updateHud();
  if (plan.win) finishLevel();
}

function nextLevel() {
  playClick();
  if (state.levelIndex >= LEVELS.length - 1) {
    if (state.results.every(Boolean)) showDone();
    else startLevel(0);
  } else {
    startLevel(state.levelIndex + 1);
  }
}

function bindUi() {
  leftCanvas.addEventListener('click', onPanelClick);
  rightCanvas.addEventListener('click', onPanelClick);
  $('btn-hint').addEventListener('click', useHint);
  $('btn-restart').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
  $('btn-levels').addEventListener('click', () => { playClick(); openLevels(); });
  $('btn-levels-close').addEventListener('click', () => { playClick(); hideOverlays(); });
  $('btn-sound').addEventListener('click', (event) => {
    setMuted(!isMuted());
    event.currentTarget.textContent = isMuted() ? 'Sound off' : 'Sound on';
    if (!isMuted()) playClick();
  });
  $('btn-win-next').addEventListener('click', nextLevel);
  $('btn-win-replay').addEventListener('click', () => { playClick(); startLevel(state.levelIndex); });
  $('btn-win-levels').addEventListener('click', () => { playClick(); openLevels(); });
  $('btn-done-again').addEventListener('click', () => {
    playClick();
    state.results = [null, null, null];
    startLevel(0);
  });
  $('btn-done-levels').addEventListener('click', () => { playClick(); openLevels(); });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') useHint();
    else if (key === 'r') startLevel(state.levelIndex);
    else if (key === 'n' && state.finished) nextLevel();
    else if (key === 'm') $('btn-sound').click();
    else if (key === 'escape') hideOverlays();
    else if (['1', '2', '3'].includes(key)) startLevel(Number(key) - 1);
  });
}

bindUi();
const params = new URLSearchParams(window.location.search);
const plan = shotPlan(params.get('shot'));
if (plan) applyShot(plan);
else startLevel(0);
requestAnimationFrame(frame);
