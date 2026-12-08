// Telas: cada função devolve o HTML da tela
const Run = {}; // estado da missão em andamento
const Me = { tab: 'look', slot: 'top' }; // aba e categoria abertas no perfil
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
        <button class="btn alt sm" data-a="go" data-s="me">✏️ Editar avatar</button>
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

  missions() {
    const d = State.d, doneN = State.doneN(), goals = State.goalItems(), ready = goals.filter(g => g.done && !g.claimed).length;
    return `<section class="screen">
      <h1>🎯 Missões</h1>
      <p class="muted">Complete missões, diárias e metas para ganhar XP e bônus 🪙. Use os bônus na loja do <a href="#" data-a="go" data-s="me" class="lnk">Perfil</a>.</p>
      <div class="grid3" style="margin-top:14px">
        <div class="card stat"><b>${doneN}/${MISSIONS.length}</b><span>Missões da campanha</span></div>
        <div class="card stat"><b>${State.dailyItems().filter(x => x.claimed).length}/${State.dailyItems().length}</b><span>Diárias resgatadas hoje</span></div>
        <div class="card stat"><b>${ready ? '🎁 ' + ready : goals.filter(g => g.claimed).length + '/' + goals.length}</b><span>${ready ? 'Metas para resgatar' : 'Metas concluídas'}</span></div>
      </div>
      <h2>Campanha</h2>
      <div class="grid3">${MISSIONS.map((m, i) => this.mcard(m, i)).join('')}</div>
      <h2>Missões diárias</h2>
      <p class="muted" style="margin:-6px 0 12px">Cada missão resgatada dá +${DAILY_REWARD.xp} XP e +${DAILY_REWARD.bonus} 🪙. Novas missões todo dia.</p>
      <div class="grid3">${State.dailyItems().map(x => this.dcard(x)).join('')}</div>
      <h2>Metas</h2>
      <p class="muted" style="margin:-6px 0 12px">Objetivos de longo prazo com recompensas maiores.</p>
      <div class="grid3">${goals.map(g => this.gcard(g)).join('')}</div>
    </section>`;
  },
  gcard(g) {
    const r = g.reward, txt = [r.xp ? '+' + r.xp + ' XP' : '', r.bonus ? '+' + r.bonus + ' 🪙' : ''].filter(Boolean).join(' e ');
    const btn = g.claimed ? '<button class="btn sm wide" disabled>✅ Resgatada</button>'
      : g.done ? `<button class="btn sm wide" data-a="claimg" data-id="${g.id}">🎁 RESGATAR ${txt}</button>`
        : `<button class="btn ghost sm wide" disabled>Recompensa: ${txt}</button>`;
    return `<div class="card daily ${g.claimed ? 'gdone' : ''}"><h3>${g.icon} ${g.txt}</h3>
      <div class="bar"><i style="width:${pct(g.cur / g.goal)}%"></i></div>
      <p class="muted" style="margin-bottom:10px">${g.cur} / ${g.goal}</p>${btn}</div>`;
  },

  me() {
    const d = State.d, t = Me.tab;
    const tabs = [['look', '🎨 Aparência'], ['shop', '🛍️ Loja'], ['cfg', '⚙️ Configurações']];
    const body = t === 'shop' ? this.shop() : t === 'cfg' ? this.settings() : this.look();
    return `<section class="screen">
      <h1>👤 Perfil</h1>
      <div class="me">
        <div class="card glow mepre">
          <div class="bigav">${State.avatar()}</div>
          <h3>${esc(d.name)}</h3><p class="muted">Nível ${State.level()} · ${d.xp} XP</p>
          <div class="bar" style="margin:10px 0"><i style="width:${pct(State.lvPct())}%"></i></div>
          <p class="coins">🪙 ${d.bonus} bônus</p>
        </div>
        <div class="card">
          <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button class="tab ${k === t ? 'on' : ''}" role="tab" aria-selected="${k === t}" data-a="tab" data-t="${k}">${n}</button>`).join('')}</div>
          ${body}
        </div>
      </div>
    </section>`;
  },
  look() {
    const L = State.d.avatar;
    const pick = (k, list) => `<div class="opts-row">${list.map(o => `<button class="pick ${String(L[k]) === String(o.id) ? 'on' : ''}" data-a="look" data-k="${k}" data-v="${o.id}">${o.name}</button>`).join('')}</div>`;
    const sw = (k, list) => `<div class="opts-row">${list.map(o => `<button class="sw ${L[k] === o.id ? 'on' : ''}" style="background:${o.c}" title="${o.name}" aria-label="${o.name}" aria-pressed="${L[k] === o.id}" data-a="look" data-k="${k}" data-v="${o.id}"></button>`).join('')}</div>`;
    const chars = AVATARS.map(a => {
      const on = Object.keys(a.look).every(k => L[k] === a.look[k]);
      return `<button class="char ${on ? 'on' : ''}" data-a="preset" data-id="${a.id}">${State.avatar(Object.assign({}, L, a.look))}<span>${a.name}</span></button>`;
    }).join('');
    return `<h3 class="sub">Personagens</h3><p class="muted">Escolha um personagem pronto e depois ajuste os detalhes. Suas roupas e acessórios continuam.</p>
      <div class="chars">${chars}</div>
      <h3 class="sub">Tom de pele</h3>${sw('skin', SKINS)}
      <h3 class="sub">Cabelo</h3>${pick('hair', HAIR_STYLES)}
      <h3 class="sub">Cor do cabelo e da barba</h3>${sw('hc', HAIR_COLORS)}
      <h3 class="sub">Barba</h3>${pick('beard', BEARDS)}
      <h3 class="sub">Expressão</h3>${pick('face', FACES)}`;
  },
  shop() {
    const slot = SLOTS.find(x => x.id === Me.slot) || SLOTS[0];
    const chips = SLOTS.map(x => `<button class="tab sm ${x.id === slot.id ? 'on' : ''}" data-a="slot" data-id="${x.id}">${x.icon} ${x.name}</button>`).join('');
    return `<p class="muted">Você tem <b class="coins">🪙 ${State.d.bonus}</b>. Ganhe mais completando missões, diárias e metas.</p>
      <div class="tabs chips">${chips}</div>
      <div class="grid3 shop">${SHOP.filter(i => i.slot === slot.id).map(i => this.shopCard(i)).join('')}</div>`;
  },
  shopCard(i) {
    const own = State.owns(i.id), worn = State.worn(i.id), slot = SLOTS.find(x => x.id === i.slot);
    const lock = !own && i.lvl && State.level() < i.lvl;
    const prev = State.avatar(Object.assign({}, State.d.avatar, { [i.slot]: i.id }));
    const btn = worn ? (slot.none ? `<button class="btn alt sm wide" data-a="equip" data-id="${i.id}">REMOVER</button>` : '<button class="btn sm wide" disabled>✅ EM USO</button>')
      : own ? `<button class="btn sm wide" data-a="equip" data-id="${i.id}">EQUIPAR</button>`
        : lock ? `<button class="btn sm wide" disabled>🔒 NÍVEL ${i.lvl}</button>`
          : `<button class="btn sm wide" data-a="buy" data-id="${i.id}">COMPRAR · 🪙 ${i.price}</button>`;
    return `<div class="card item ${worn ? 'worn' : ''} ${own ? '' : 'new'}"><div class="prev">${prev}</div>
      <h3>${i.name}</h3><p class="muted">${worn ? 'Em uso' : own ? 'Na sua coleção' : i.price + ' 🪙' + (i.lvl ? ' · nível ' + i.lvl : '')}</p>${btn}</div>`;
  },
  settings() {
    const d = State.d;
    const tg = (k, on, label, desc) => `<div class="setrow"><div><b>${label}</b><p class="muted">${desc}</p></div>
      <button class="toggle ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${label}" data-a="set" data-k="${k}"><i></i></button></div>`;
    return `<h3 class="sub">Codinome</h3>
      <div class="row"><input id="newname" class="field" maxlength="16" autocomplete="off" value="${esc(d.name)}" aria-label="Codinome" style="flex:1;min-width:180px;margin:0"><button class="btn" data-a="rename">SALVAR</button></div>
      <h3 class="sub">Preferências</h3>
      ${tg('sound', d.sound, '🔊 Sons', 'Efeitos sonoros do jogo.')}
      ${tg('effects', d.effects, '✨ Efeitos visuais', 'Confete e flashes de acerto e erro.')}
      ${tg('bigtext', d.bigtext, '🔠 Texto grande', 'Aumenta as letras para ler com mais conforto.')}
      <h3 class="sub">Dados</h3>
      <button class="btn ghost sm" data-a="resetq">Apagar progresso</button>`;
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
