// Animações de acerto/erro, confete, avisos e janelas
const FX = {
  on() { return !State.d || State.d.effects !== false; },
  good(el) {
    if (!this.on()) return;
    const f = document.createElement('div'); f.className = 'flash-ok'; document.body.appendChild(f); setTimeout(() => f.remove(), 700);
    const s = document.getElementById('scene'); if (s) { s.classList.remove('okpulse'); void s.offsetWidth; s.classList.add('okpulse'); }
    this.confetti(26);
  },
  bad() {
    if (!this.on()) return;
    const f = document.createElement('div'); f.className = 'flash-bad'; document.body.appendChild(f); setTimeout(() => f.remove(), 500);
    const s = document.getElementById('scene'); if (s) { s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); }
  },
  confetti(n) {
    if (!this.on()) return;
    const cols = ['#00D9FF', '#00E676', '#7952E8', '#FFC107', '#F5F7FA'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i'); c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
      c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); c.style.setProperty('--rot', (Math.random() * 720) + 'deg');
      c.style.setProperty('--t', (1.2 + Math.random() * 1.2) + 's');
      document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
    }
  },
  toast(msg, cls) {
    const t = document.createElement('div'); t.className = 'toast ' + (cls || ''); t.textContent = msg;
    document.getElementById('toasts').appendChild(t); setTimeout(() => t.remove(), 3500);
  },
  bonusBump() { const c = document.getElementById('chipBonus'); if (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } },
  achievement(a) { Sound.ach(); this.toast('🏅 Conquista: ' + a.name, 'gold'); this.confetti(20); }
};
const Modal = {
  open(html) { document.getElementById('modal-root').innerHTML = '<div class="modal-bg" data-a="close-bg"><div class="card modal glow" role="dialog" aria-modal="true">' + html + '</div></div>'; },
  close() { document.getElementById('modal-root').innerHTML = ''; }
};
