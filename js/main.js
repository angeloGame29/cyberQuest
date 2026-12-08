// Controle do jogo: navegação, eventos e lógica dos desafios
const App = {
  screen: 'login',
  go(name, keep) { // keep = true mantém a posição da rolagem
    this.screen = name;
    document.getElementById('view').innerHTML = Screens[name]();
    document.body.classList.toggle('logged', !!State.d.name && name !== 'login');
    document.documentElement.classList.toggle('bigtext', !!State.d.bigtext);
    document.querySelectorAll('#nav [data-s]').forEach(b => b.classList.toggle('on', b.dataset.s === name));
    this.top(); if (!keep) window.scrollTo(0, 0);
    if (name === 'result') { FX.confetti(40); Sound.win(); }
  },
  top() {
    document.getElementById('chipLvl').textContent = '⭐ Nível ' + State.level() + ' · ' + State.d.xp + ' XP';
    document.getElementById('chipBonus').textContent = '🪙 ' + State.d.bonus;
    document.getElementById('sndIcon').textContent = State.d.sound ? '🔊' : '🔇';
  },
  gain(n, msg) { State.addBonus(n); this.top(); FX.bonusBump(); Sound.bonus(); FX.toast(msg, 'gold'); },
  checkAch() { const a = State.unlock('first'); if (a) FX.achievement(a); },

  start(id) {
    const m = MISSIONS.find(x => x.id === id);
    Object.assign(Run, { m, i: 0, score: 0, ok: 0, streak: 0, best: 0, ans: false, hint: false, result: null });
    this.go('mission');
  },
  answer(k) {
    if (Run.ans) return; Run.ans = true;
    const q = Run.m.q[Run.i], good = q.o[k].ok, dp = State.d.daily.p;
    document.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (q.o[j].ok) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
    let pts = 0;
    if (good) {
      pts = Run.hint ? 10 : 20; Run.score += pts; Run.ok++; Run.streak++; Run.best = Math.max(Run.best, Run.streak);
      dp.correct++; dp.streak = Math.max(dp.streak, Run.streak);
      Sound.ok(); FX.good();
      if (Run.streak % 3 === 0) this.gain(1, '+1 🪙 bônus por 3 acertos seguidos!');
    } else { Run.streak = 0; Sound.bad(); FX.bad(); }
    State.save();
    document.getElementById('pts').textContent = Run.score;
    const last = Run.i === Run.m.q.length - 1;
    document.getElementById('fb').innerHTML = `<div class="fb ${good ? 'ok' : 'bad'}"><h3>${good ? '✅ Correto! +' + pts + ' XP' : '❌ Não foi dessa vez'}</h3>
      <p>${q.why}</p><button class="btn" data-a="next">${last ? 'VER RESULTADO' : 'PRÓXIMO DESAFIO'}</button></div>`;
    document.getElementById('fb').scrollIntoView({ behavior: 'smooth', block: 'center' });
  },
  hint() {
    if (Run.ans) return;
    if (Run.hint) return;
    if (State.d.bonus < HINT_COST) { Sound.bad(); FX.toast('Sem bônus! Resgate missões diárias para ganhar mais.', 'err'); return; }
    State.d.bonus -= HINT_COST; State.d.daily.p.hint++; Run.hint = true; State.save(); this.top();
    document.getElementById('hintbox').innerHTML = '<div class="hintbox">💡 ' + Run.m.q[Run.i].hint + ' <small class="muted">(esta pergunta vale 10 XP)</small></div>';
    document.getElementById('hintBtn').disabled = true; Sound.bonus();
  },
  next() {
    Run.i++; Run.ans = false; Run.hint = false;
    if (Run.i < Run.m.q.length) return this.go('mission');
    const p = Math.round(Run.ok / Run.m.q.length * 100);
    const res = State.complete(Run.m, Run.score, p, Run.best);
    Run.result = Object.assign({ score: Run.score, pct: p }, res);
    if (res.levelUp) setTimeout(() => Sound.level(), 900);
    res.news.forEach((a, i) => setTimeout(() => FX.achievement(a), 600 + i * 900));
    this.go('result');
  },
  nextMission() {
    const i = MISSIONS.findIndex(m => m.id === Run.m.id);
    const nxt = MISSIONS.find((m, j) => j !== i && State.isOpen(j) && !State.d.done[m.id]) || null;
    nxt ? this.start(nxt.id) : this.go('dash');
  },
  login() {
    const inp = document.getElementById('codename'), v = inp.value.trim();
    if (!v) { inp.classList.add('shake'); inp.focus(); Sound.bad(); FX.toast('Digite um codinome para começar.', 'err'); setTimeout(() => inp.classList.remove('shake'), 600); return; }
    State.d.name = v; State.save(); Sound.ok();
    if (State.dailyLogin()) setTimeout(() => this.gain(1, '🎁 Bônus diário: +1 🪙'), 500);
    this.go('dash'); this.checkAch();
  },
  claim(id) {
    const x = State.dailyItems().find(i => i.id === id); if (!x || !x.done || x.claimed) return;
    State.d.daily.claimed.push(id); State.d.xp += DAILY_REWARD.xp; State.d.stats.claimed++; State.save();
    this.gain(DAILY_REWARD.bonus, '🎁 +' + DAILY_REWARD.xp + ' XP e +' + DAILY_REWARD.bonus + ' 🪙'); FX.confetti(30); this.go(this.screen, true);
  },
  claimGoal(id) {
    const g = State.goalItems().find(x => x.id === id); if (!g || !g.done || g.claimed) return;
    const lv = State.level();
    State.d.goals.push(id); State.d.xp += g.reward.xp; State.save();
    this.gain(g.reward.bonus, '🎯 Meta cumprida! ' + (g.reward.xp ? '+' + g.reward.xp + ' XP e ' : '') + '+' + g.reward.bonus + ' 🪙'); FX.confetti(30);
    if (State.level() > lv) { setTimeout(() => Sound.level(), 500); FX.toast('⬆️ Subiu para o nível ' + State.level() + '!', 'gold'); }
    this.go(this.screen, true);
  },
  buy(id) {
    const i = Avatar.item(id), r = State.buy(id);
    if (r === 'coins') { Sound.bad(); FX.toast('Faltam ' + (i.price - State.d.bonus) + ' 🪙 para comprar este item.', 'err'); return; }
    if (r === 'level') { Sound.bad(); FX.toast('Disponível a partir do nível ' + i.lvl + '.', 'err'); return; }
    if (typeof r !== 'object') return;
    this.top(); FX.bonusBump(); Sound.bonus(); FX.toast('🛍️ Novo item: ' + i.name + '!', 'gold'); FX.confetti(18);
    r.news.forEach((a, k) => setTimeout(() => FX.achievement(a), 700 + k * 900));
    this.go('me', true);
  },
  rename() {
    const inp = document.getElementById('newname'), v = inp.value.trim();
    if (!v) { inp.classList.add('shake'); inp.focus(); Sound.bad(); FX.toast('O codinome não pode ficar vazio.', 'err'); setTimeout(() => inp.classList.remove('shake'), 600); return; }
    State.d.name = v; State.save(); Sound.ok(); FX.toast('Codinome atualizado!', 'gold'); this.go('me', true);
  },
  setOpt(k) {
    State.d[k] = !State.d[k]; State.save();
    if (k === 'sound' && State.d.sound) Sound.ok();
    this.top(); this.go(this.screen, true);
  },
  dailyHint(id) {
    if (State.d.bonus < HINT_COST) { Sound.bad(); FX.toast('Sem bônus! Resgate uma missão diária ou entre amanhã.', 'err'); return; }
    State.d.bonus -= HINT_COST; State.d.daily.shown.push(id); State.save(); Sound.bonus(); this.top(); this.go(this.screen, true);
  },
  analyze(v) {
    const t = { len: v.length >= 12, mix: /[a-z]/.test(v) && /[A-Z]/.test(v), num: /\d/.test(v), sym: /[^A-Za-z0-9]/.test(v) };
    const score = (v.length >= 8) + (v.length >= 12) + t.mix + t.num + t.sym;
    const lvl = !v ? 0 : score <= 2 ? 1 : score <= 4 ? 2 : 3;
    document.getElementById('meter').className = 'meter l' + lvl;
    document.getElementById('pwLevel').textContent = ['Digite algo para começar', 'Senha FRACA', 'Senha MÉDIA', 'Senha FORTE'][lvl];
    document.querySelectorAll('#crit li').forEach(li => { const ok = t[li.dataset.k]; li.classList.toggle('ok', ok); li.textContent = (ok ? '✔ ' : '✖ ') + li.textContent.slice(2); });
  },
  confirmExit() {
    Modal.open(`<h3>Sair da missão?</h3><p class="muted" style="margin-top:8px">Você perde o progresso desta partida.</p>
      <div class="row"><button class="btn" data-a="close">CONTINUAR</button><button class="btn alt" data-a="leave">SAIR</button></div>`);
  },
  about() {
    Modal.open(`<h3>🛡️ Sobre o CyberQuest</h3><p style="margin:10px 0">Você é um agente que protege o mundo digital. Em cada missão, escolha a melhor ação e aprenda por quê.</p>
      <p class="muted">• Acertos dão XP e sobem seu nível.<br>• 3 acertos seguidos, missões diárias e metas dão bônus 🪙.<br>• Use bônus para ver dicas e comprar roupas e acessórios para o seu avatar.</p>
      <div class="row"><button class="btn" data-a="close">ENTENDI</button></div>`);
  },
  resetConfirm() {
    Modal.open(`<h3>Apagar progresso?</h3><p class="muted" style="margin-top:8px">XP, conquistas e bônus serão apagados.</p>
      <div class="row"><button class="btn alt" data-a="close">CANCELAR</button><button class="btn" data-a="reset">APAGAR</button></div>`);
  }
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  if (el.classList.contains('modal-bg') && e.target !== el) return;
  const a = el.dataset.a; if (el.tagName === 'A') e.preventDefault(); Sound.click();
  const map = {
    go: () => App.go(el.dataset.s), login: () => App.login(), start: () => App.start(el.dataset.id),
    answer: () => App.answer(+el.dataset.k), hint: () => App.hint(), next: () => App.next(), nextm: () => App.nextMission(),
    claim: () => App.claim(el.dataset.id), dhint: () => App.dailyHint(el.dataset.id),
    exit: () => App.confirmExit(), leave: () => { Modal.close(); App.go('dash'); }, about: () => App.about(),
    close: () => Modal.close(), 'close-bg': () => Modal.close(), resetq: () => App.resetConfirm(),
    reset: () => { Modal.close(); State.reset(); App.go('login'); },
    mute: () => { State.d.sound = !State.d.sound; State.save(); App.top(); if (App.screen === 'me') App.go('me', true); },
    tab: () => { Me.tab = el.dataset.t; App.go('me', true); },
    slot: () => { Me.slot = el.dataset.id; App.go('me', true); },
    look: () => { const v = el.dataset.v; State.setLook(el.dataset.k, /^\d+$/.test(v) ? +v : v); App.go('me', true); },
    preset: () => { State.setPreset(el.dataset.id); App.go('me', true); },
    buy: () => App.buy(el.dataset.id), equip: () => { State.equip(el.dataset.id); App.go('me', true); },
    set: () => App.setOpt(el.dataset.k), rename: () => App.rename(), claimg: () => App.claimGoal(el.dataset.id)
  };
  if (map[a]) map[a]();
});
document.addEventListener('input', e => { if (e.target.id === 'pw') App.analyze(e.target.value); });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'codename') App.login();
  if (e.key === 'Enter' && e.target.id === 'newname') App.rename();
  if (e.key === 'Escape') Modal.close();
});
State.load();
App.go('login');
