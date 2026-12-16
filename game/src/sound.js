// sound.js — tiny WebAudio chimes, synthesized live; no audio files.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

// One soft sine/triangle note with a gentle decay envelope.
function tone(freq, startIn, dur, type, gainPeak) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + startIn;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind() {
  tone(880, 0, 0.28, 'sine', 0.16);
  tone(1318.5, 0.09, 0.4, 'sine', 0.14);
  tone(1760, 0.18, 0.34, 'triangle', 0.07);
}

export function playWrong() {
  tone(196, 0, 0.22, 'sawtooth', 0.05);
  tone(147, 0.05, 0.26, 'sawtooth', 0.045);
}

export function playHint() {
  tone(1174.7, 0, 0.5, 'sine', 0.1);
  tone(1174.7, 0.22, 0.5, 'sine', 0.07);
}

export function playClick() {
  tone(660, 0, 0.09, 'triangle', 0.06);
}

export function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((f, i) => tone(f, i * 0.13, 0.55, 'sine', 0.14));
  tone(261.63, 0, 1.1, 'triangle', 0.06);
  tone(392, 0.26, 0.9, 'triangle', 0.05);
}
