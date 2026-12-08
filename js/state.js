// Estado do jogador, salvo no localStorage
const State = {
  KEY: 'cyberquest_v1', d: null,
  today() { const t = new Date(); return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate(); },
  fresh() { return { name: '', xp: 0, bonus: 3, done: {}, best: {}, ach: [], history: [], lastLogin: '', daily: null, sound: true }; },
  load() {
    try { this.d = JSON.parse(localStorage.getItem(this.KEY)); } catch (e) { this.d = null; }
    if (!this.d) this.d = this.fresh();
    this.rollDaily();
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.d)); } catch (e) { } },
  reset() { try { localStorage.removeItem(this.KEY); } catch (e) { } this.d = this.fresh(); this.rollDaily(); },
  level() { return Math.floor(this.d.xp / XP_PER_LEVEL) + 1; },
  lvPct() { return (this.d.xp % XP_PER_LEVEL) / XP_PER_LEVEL; },
  avatar() { const n = this.d.name || 'A'; return AVATARS[n.charCodeAt(0) % AVATARS.length]; },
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
