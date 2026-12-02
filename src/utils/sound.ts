// Web Audio API synthesized feedback sounds for SD quiz gameplay

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, gainVal = 0.14) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 0.06, 'triangle', 0, 0.08);
  },
  correct(enabled: boolean, streak = 1) {
    if (!enabled) return;
    const pitchBoost = Math.min(streak - 1, 5) * 35;
    playTone(523.25 + pitchBoost, 0.12, 'triangle', 0, 0.14);
    playTone(659.25 + pitchBoost, 0.18, 'triangle', 0.08, 0.14);
    if (streak >= 3) {
      playTone(783.99 + pitchBoost, 0.22, 'sine', 0.16, 0.12);
    }
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playTone(280, 0.14, 'sine', 0, 0.12);
    playTone(220, 0.22, 'sine', 0.1, 0.1);
  },
  powerup(enabled: boolean) {
    if (!enabled) return;
    playTone(587.33, 0.09, 'sine', 0, 0.11);
    playTone(880, 0.16, 'sine', 0.07, 0.11);
  },
  victory(enabled: boolean) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, 'triangle', idx * 0.09, 0.13);
    });
  },
  reward(enabled: boolean) {
    if (!enabled) return;
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, idx) => {
      playTone(n, 0.2, 'sine', idx * 0.07, 0.14);
    });
  },
};
