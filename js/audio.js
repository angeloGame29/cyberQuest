// Sons sintetizados com Web Audio (sem arquivos de áudio)
const Sound = {
  ctx: null,
  tone(f, d, type, at, v) {
    if (!State.d || !State.d.sound) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + (at || 0);
      o.type = type || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(v || .12, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .02);
    } catch (e) { }
  },
  seq(freqs, d, type, step, v) { freqs.forEach((f, i) => this.tone(f, d, type, i * step, v)); },
  click() { this.tone(520, .06, 'square', 0, .05); },
  ok() { this.seq([523, 659, 784], .16, 'triangle', .09); },
  bad() { this.tone(190, .25, 'sawtooth', 0, .1); this.tone(120, .35, 'sawtooth', .14, .1); },
  bonus() { this.seq([988, 1319], .12, 'square', .08, .06); },
  ach() { this.seq([659, 784, 988, 1319], .18, 'triangle', .1); },
  win() { this.seq([523, 659, 784, 1047, 1319], .22, 'triangle', .11); },
  level() { this.seq([392, 523, 659, 784, 1047], .2, 'square', .09, .07); }
};
s