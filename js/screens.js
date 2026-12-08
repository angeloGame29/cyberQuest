// Telas: cada função devolve o HTML da tela
const Run = {}; // estado da missão em andamento
const pct = n => Math.round(n * 100);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const Screens = {
  login() {
    const has = State.d.name;
    return `<section class="screen login">
      <div>
        <h1 class="logo">CYBERQUEST</h1>
        <p class="slogan">Missão: Proteger o Mundo Digital</p>
        <label for="codename" class="muted">Seu nome ou codinome de agente</label>
        <input id="codename" class="field" maxlength="16" autocomplete="off" placeholder="Digite seu codinome..." value="${esc(has)}">
        <div class="row">
          <button class="btn" data-a="login">▶ ${has ? 'CONTINUAR MISSÃO' : 'INICIAR MISSÃO'}</button>
          <button class="btn alt" data-a="about">SOBRE O JOGO</button>
        </div>
      </div>
      <div class="card glow agent"><div class="big">🛡️</div>
        <h3>Agente de Segurança Digital</h3>
        <p class="code">{ 0110 } &lt;code/&gt; 192.168.0.1 🔒</p></div>
    </section>`;
  },

  dash() {
    const d = State.d, doneN = MISSIONS.filter(m => d.done[m.id]).length;
    return `<section class="screen">
      <div class="card hero glow">
        <div class="avatar">${State.avatar()}</div>
        <div class="info"><h1>Olá, ${esc(d.name)}!</h1>
          <p class="muted">Nível ${State.level()} · ${d.xp} XP · faltam ${XP_PER_LEVEL - (d.xp % XP_PER_LEVEL)} XP para o próximo nível</p>
          <div class="bar" style="margin-top:10px"><i style="width:${pct(State.lvPct())}%"></i></div></div>
        <div class="stats">
          <div class="stat"><b>${doneN}</b><span>Missões concluídas</span></div>
          <div class="stat"><b>${d.ach.length}/${ACHIEVEMENTS.length}</b><span>Conquistas</span></div>
          <div class="stat"><b>${d.xp}</b><span>XP total</span></div>
          <div class="stat"><b>🪙 ${d.bonus}</b><span>Bônus</span></div>
        </div>
      </div>
      <h2>Missões</h2>
      <div class="grid3">${MISSIONS.map((m, i) => this.mcard(m, i)).join('')}</div>
      <h2>Missões diárias</h2>
      <p class="muted" style="margin:-6px 0 12px">Cada missão resgatada dá +${DAILY_REWARD.xp} XP e +${DAILY_REWARD.bonus} 🪙. Gaste bônus para ver a dica.</p>
      <div class="grid3">${State.dailyItems().map(x => this.dcard(x)).join('')}</div>
      <h2>Progresso geral</h2>
      <div class="card"><div class="bar"><i style="width:${pct(doneN / MISSIONS.length)}%"></i></div>
        <p class="muted" style="margin-top:8px">${doneN} de ${MISSIONS.length} missões concluídas</p></div>
    </section>`;
  },
  mcard(m, i) {
    const open = State.isOpen(i), done = State.d.done[m.id];
    const st = done ? ['s-done', '✅ Concluída'] : open ? ['s-open', '● Disponível'] : ['s-lock', '🔒 Bloqueada'];
    return `<div class="card mcard ${open ? '' : 'locked'}">
      <div class="row" style="justify-content:space-between"><span class="ico">${m.icon}</span><span class="badge ${m.diff}">${m.diffTxt}</span></div>
      <h3>${m.name}</h3><p>${m.desc}</p><span class="status ${st[0]}">${st[1]}</span>
      <button class="btn wide" data-a="start" data-id="${m.id}" ${open ? '' : 'disabled'}>${done ? 'JOGAR DE NOVO' : 'ACESSAR MISSÃO'}</button></div>`;
  },
  dcard(x) {
    const btn = x.claimed ? '<button class="btn sm wide" disabled>✅ Resgatada</button>'
      : x.done ? `<button class="btn sm wide" data-a="claim" data-id="${x.id}">🎁 RESGATAR RECOMPENSA</button>`
        : x.shown ? `<div class="hintbox">💡 ${x.hint}</div>`
          : `<button class="btn ghost sm wide" data-a="dhint" data-id="${x.id}">💡 Ver dica (${HINT_COST} 🪙)</button>`;
    return `<div class="card daily"><h3>📅 ${x.txt}</h3>
      <div class="bar"><i style="width:${pct(x.v / x.goal)}%"></i></div>
      <p class="muted" style="margin-bottom:10px">${x.v} / ${x.goal}</p>${btn}</div>`;
  },

  analyzer() {
    return `<div class="card glow" style="margin-top:16px"><h3>🔍 Analisador de senhas</h3>
      <p class="muted">Digite uma senha fictícia para testar. Nunca use sua senha real aqui.</p>
      <input id="pw" class="field" placeholder="Ex.: Abc123" autocomplete="off" style="margin-bottom:6px">
      <div class="meter" id="meter"><i></i><i></i><i></i></div>
      <p><b id="pwLevel">Digite algo para começar</b></p>
      <ul class="crit" id="crit"><li data-k="len">✖ 12 ou mais caracteres</li><li data-k="mix">✖ Maiúsculas e minúsculas</li>
        <li data-k="num">✖ Números</li><li data-k="sym">✖ Caracteres especiais (!@#$)</li></ul></div>`;
  },

  mission() {
    const { m, i } = Run, q = m.q[i];
    const sc = q.scene ? `<div class="mail"><h3>📧 Mensagem recebida</h3>
        <div class="line"><b>De:</b> ${esc(q.scene.from)}</div><div class="line"><b>Assunto:</b> ${esc(q.scene.subject)}</div>
        <p style="margin-top:12px">${esc(q.scene.body)}</p><span class="link">🔗 ${esc(q.scene.link)} <small>(simulado)</small></span></div>`
      : `<p style="font-size:1.1rem"><b>${q.text}</b></p>`;
    return `<section class="screen">
      <div class="row" style="justify-content:space-between"><h1>${m.icon} ${m.name}</h1><button class="btn ghost sm" data-a="exit">✕ Sair</button></div>
      <div class="hud"><span>Fase ${i + 1} de ${m.q.length}</span><span class="pts">⭐ <b id="pts">${Run.score}</b> XP</span></div>
      <div class="bar"><i style="width:${pct(i / m.q.length)}%"></i></div>
      ${m.id === 'senha' ? this.analyzer() : ''}
      <div class="card scene" id="scene">${sc}</div>
      <p class="ask">${q.ask}</p>
      <div class="opts ${q.two ? 'two' : ''}" id="opts">${q.o.map((o, k) => `<button class="opt" data-a="answer" data-k="${k}">${o.t}</button>`).join('')}</div>
      <button class="btn ghost sm" id="hintBtn" data-a="hint">💡 Dica (${HINT_COST} 🪙)</button>
      <div id="hintbox"></div><div id="fb"></div>
    </section>`;
  },

  result() {
    const r = Run.result;
    return `<section class="screen result">
      <div class="trophy">🏆</div><h1>MISSÃO CONCLUÍDA</h1><p class="muted">${Run.m.icon} ${Run.m.name}</p>
      <div class="grid3">
        <div class="card stat"><b>${r.score}</b><span>Pontuação</span></div>
        <div class="card stat"><b>+${r.score} XP</b><span>XP conquistado</span></div>
        <div class="card stat"><b>${r.pct}%</b><span>Acertos</span></div>
      </div>
      <p>Você acertou <b>${Run.ok}</b> de <b>${Run.m.q.length}</b> desafios. ${r.pct >= 80 ? 'Excelente trabalho, agente!' : r.pct >= 50 ? 'Bom começo! Jogue de novo para melhorar.' : 'Revise as explicações e tente outra vez.'}</p>
      ${r.levelUp ? `<p class="toast gold" style="display:inline-block;animation:none">⬆️ Subiu para o nível ${State.level()}!</p>` : ''}
      ${r.news.map(a => `<div class="card medal on" style="max-width:320px;margin:14px auto"><span class="ico">${a.icon}</span><b>Conquista desbloqueada</b><br>${a.name}</div>`).join('')}
      <div class="row" style="justify-content:center;margin-top:20px">
        <button class="btn alt" data-a="go" data-s="dash">VOLTAR À CENTRAL</button>
        <button class="btn" data-a="nextm">PRÓXIMA MISSÃO</button></div>
    </section>`;
  },

  profile() {
    const d = State.d;
    return `<section class="screen">
      <div class="card hero glow"><div class="avatar">${State.avatar()}</div>
        <div class="info"><h1>${esc(d.name)}</h1><p class="muted">Nível ${State.level()} · ${d.xp} XP acumulados</p>
          <div class="bar" style="margin-top:10px"><i style="width:${pct(State.lvPct())}%"></i></div></div></div>
      <h2>Medalhas e conquistas</h2>
      <div class="grid4 medals">${ACHIEVEMENTS.map(a => {
      const on = d.ach.includes(a.id);
      return `<div class="card medal ${on ? 'on' : 'locked'}"><span class="ico">${on ? a.icon : '🔒'}</span><b>${a.name}</b><p class="muted" style="font-size:.8rem">${a.desc}</p></div>`;
    }).join('')}</div>
      <h2>Missões</h2>
      <div class="card"><ul class="hist" style="padding:0">${MISSIONS.map(m => `<li>${d.done[m.id] ? '✅' : '⏳'} ${m.name} — ${d.done[m.id] ? 'melhor resultado: ' + d.best[m.id] + '%' : 'pendente'}</li>`).join('')}</ul></div>
      <h2>Histórico</h2>
      <div class="card"><ul class="hist" style="padding:0">${d.history.length ? d.history.map(h => `<li>${h.name} — ${h.pct}% · +${h.xp} XP</li>`).join('') : '<li class="muted">Nenhuma missão jogada ainda. Vá até a Central e comece!</li>'}</ul></div>
      <div class="row" style="margin-top:20px"><button class="btn ghost sm" data-a="resetq">Apagar progresso</button></div>
    </section>`;
  }
};
