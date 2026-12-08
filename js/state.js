// Estado do jogador, salvo no localStorage
const State = {
  KEY: 'cyberquest_v1', d: null,
  today() { const t = new Date(); return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate(); },
  fresh() {
    return {
      name: '', xp: 0, bonus: 3, done: {}, best: {}, ach: [], history: [], lastLogin: '', daily: null, sound: true,
      avatar: Object.assign({}, DEFAULT_LOOK), owned: DEFAULT_OWNED.slice(), goals: [], stats: { claimed: 0, bought: 0 }, effects: true, bigtext: false
    };
  },
  load() {
    try { this.d = JSON.parse(localStorage.getItem(this.KEY)); } catch (e) { this.d = null; }
    if (!this.d) this.d = this.fresh();
    this.migrate();
    this.rollDaily();
  },
  // completa campos novos em progresso salvo por versões anteriores
  migrate() {
    const f = this.fresh();
    Object.keys(f).forEach(k => { if (this.d[k] === undefined) this.d[k] = f[k]; });
    this.d.avatar = Object.assign({}, DEFAULT_LOOK, this.d.avatar);
    this.d.stats = Object.assign({ claimed: 0, bought: 0 }, this.d.stats);
    DEFAULT_OWNED.forEach(id => { if (!this.d.owned.includes(id)) this.d.owned.push(id); });
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.d)); } catch (e) { } },
  reset() { try { localStorage.removeItem(this.KEY); } catch (e) { } this.d = this.fresh(); this.rollDaily(); },
  level() { return Math.floor(this.d.xp / XP_PER_LEVEL) + 1; },
  lvPct() { return (this.d.xp % XP_PER_LEVEL) / XP_PER_LEVEL; },
  avatar(look) { return Avatar.render(look || this.d.avatar); },
  doneN() { return MISSIONS.filter(m => this.d.done[m.id]).length; },
  // ----- perfil e loja -----
  setLook(k, v) { this.d.avatar[k] = v; this.save(); },
  setPreset(id) { const a = AVATARS.find(x => x.id === id); if (a) { Object.assign(this.d.avatar, a.look); this.save(); } },
  owns(id) { return this.d.owned.includes(id); },
  worn(id) { const i = Avatar.item(id); return !!i && this.d.avatar[i.slot] === id; },
  // devolve 'ok' ou o motivo da recusa: owned | level | coins
  buy(id) {
    const i = Avatar.item(id); if (!i) return 'none';
    if (this.owns(id)) return 'owned';
    if (i.lvl && this.level() < i.lvl) return 'level';
    if (this.d.bonus < i.price) return 'coins';
    this.d.bonus -= i.price; this.d.owned.push(id); this.d.stats.bought++; this.d.avatar[i.slot] = id;
    const news = [];
    [this.unlock('style'), this.d.owned.length >= 8 ? this.unlock('closet') : null].forEach(a => { if (a) news.push(a); });
    this.save(); return { news };
  },
  // coloca o item; se já estiver usando, tira (só slots que aceitam ficar vazios)
  equip(id) {
    const i = Avatar.item(id); if (!i || !this.owns(id)) return;
    const slot = SLOTS.find(x => x.id === i.slot);
    this.d.avatar[i.slot] = this.d.avatar[i.slot] === id && slot.none ? null : id;
    this.save();
  },
  goalItems() {
    return GOALS.map(g => { const v = Math.min(g.v(this), g.goal); return Object.assign({}, g, { cur: v, done: v >= g.goal, claimed: this.d.goals.includes(g.id) }); });
  },
  addBonus(n) { this.d.bonus += n; this.save(); },
  rollDaily() {
    const t = this.today();
    if (this.d.daily && this.d.daily.date === t) return;
    let seed = 0; for (const c of t) seed += c.charCodeAt(0);
    const ids = [0, 1, 2].map(i => DAILY_POOL[(seed + i) % DAILY_POOL.length].id);
    this.d.daily = { date: t, ids, p: { correct: 0, done: 0, streak: 0, hint: 0 }, claimed: [], shown: [] };
    this.save();
  },
  dailyItems() {
    return this.d.daily.ids.map(id => {
      const m = DAILY_POOL.find(x => x.id === id), v = Math.min(this.d.daily.p[m.key], m.goal);
      return Object.assign({}, m, { v, done: v >= m.goal, claimed: this.d.daily.claimed.includes(id), shown: this.d.daily.shown.includes(id) });
    });
  },
  dailyLogin() { // bônus por entrar em um novo dia
    if (this.d.lastLogin === this.today()) return false;
    const first = this.d.lastLogin === '';
    this.d.lastLogin = this.today();
    if (!first) this.d.bonus += 1;
    this.save(); return !first;
  },
  unlock(id) {
    if (this.d.ach.includes(id)) return null;
    this.d.ach.push(id); this.save();
    return ACHIEVEMENTS.find(a => a.id === id);
  },
  isOpen(i) { return i === 0 || !!this.d.done[MISSIONS[i - 1].id]; },
  // registra a conclusão de uma missão; devolve o que mudou
  complete(m, score, pct, bestStreak) {
    const before = this.level();
    this.d.xp += score; this.d.done[m.id] = true;
    this.d.best[m.id] = Math.max(this.d.best[m.id] || 0, pct);
    this.d.history.unshift({ id: m.id, name: m.name, pct, xp: score, date: this.today() });
    this.d.history = this.d.history.slice(0, 20);
    this.d.daily.p.done++;
    const news = [];
    const map = { phishing: 'phish', senha: 'pass', dados: 'priv' };
    [map[m.id], MISSIONS.every(x => this.d.done[x.id]) ? 'expert' : null, bestStreak >= 5 ? 'fire' : null, pct === 100 ? 'perfect' : null]
      .forEach(id => { const a = id && this.unlock(id); if (a) news.push(a); });
    this.save();
    return { news, levelUp: this.level() > before };
  }
};
