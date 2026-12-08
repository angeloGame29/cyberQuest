// Avatar em SVG (estilo cartoon com contorno grosso), montado em camadas
const Avatar = {
  INK: '#0b0b10',
  item(id) { return SHOP.find(i => i.id === id) || null; },
  // devolve o SVG do avatar; "look" segue DEFAULT_LOOK
  render(look, cls) {
    const L = Object.assign({}, DEFAULT_LOOK, look || {});
    const sk = SKINS[L.skin] || SKINS[2], hc = (HAIR_COLORS[L.hc] || HAIR_COLORS[0]).c;
    const top = this.item(L.top), hat = this.item(L.hat), gl = this.item(L.glasses), au = this.item(L.audio), ear = this.item(L.ear), nk = this.item(L.neck);
    const ink = this.INK, st = `stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const hairBack = L.hair === 'long' ? `<path d="M48 100 C36 140 40 188 56 206 L144 206 C160 188 164 140 152 100 C150 30 50 30 48 100Z" fill="${hc}" ${st}/>` : '';
    return `<svg class="avsvg ${cls || ''}" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar">
      ${hairBack}
      <path d="M84 146 L84 182 C84 190 116 190 116 182 L116 146Z" fill="${sk.c}" ${st}/>
      <path d="M84 168 C92 180 108 180 116 168 L116 176 C108 184 92 184 84 176Z" fill="${sk.sh}"/>
      ${this.top(top)}
      <ellipse cx="50" cy="106" rx="10" ry="13" fill="${sk.c}" ${st}/><ellipse cx="150" cy="106" rx="10" ry="13" fill="${sk.c}" ${st}/>
      <path d="M48 104 Q52 108 50 114" fill="none" stroke="${sk.sh}" stroke-width="3" stroke-linecap="round"/><path d="M152 104 Q148 108 150 114" fill="none" stroke="${sk.sh}" stroke-width="3" stroke-linecap="round"/>
      <path d="M52 98 C52 54 76 34 100 34 C124 34 148 54 148 98 C148 136 128 162 100 162 C72 162 52 136 52 98Z" fill="${sk.c}" ${st}/>
      ${this.beard(L.beard, hc, sk)}
      ${this.hair(L.hair, hc)}
      ${this.face(L.face, hc, L.beard)}
      ${this.ear(ear)}
      ${this.hat(hat, L.hair, hc)}
      ${this.glasses(gl)}
      ${this.audio(au)}
      ${this.neck(nk)}
    </svg>`;
  },

  top(t) {
    if (!t) return '';
    const ink = this.INK, st = `stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const body = `<path d="M10 222 C12 188 44 172 100 172 C156 172 188 188 190 222Z" fill="${t.c1}" ${st}/>`;
    const k = t.kind;
    if (k === 'hood') return body + `
      <path d="M62 178 C62 150 138 150 138 178 C138 202 62 202 62 178Z" fill="${t.c2}" ${st}/>
      <path d="M72 176 C74 162 126 162 128 176 C126 190 74 190 72 176Z" fill="${t.c1}" opacity=".55"/>
      <path d="M90 190 L88 216 M110 190 L112 216" stroke="#f5f7fa" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M52 214 L148 214" stroke="${ink}" stroke-width="3" opacity=".35"/>`;
    if (k === 'tee') return body + `
      <path d="M80 172 C86 192 114 192 120 172" fill="${t.c2}" ${st}/>
      <path d="M96 205 L104 205" stroke="${ink}" stroke-width="3" opacity=".3"/>
      <path d="M92 202 L100 214 L108 202" fill="none" stroke="${ink}" stroke-width="3" opacity=".25"/>`;
    if (k === 'jacket') return body + `
      <path d="M78 172 L100 214 L122 172 Z" fill="${t.c2}" ${st}/>
      <path d="M62 174 L88 212 L74 222 L40 222 Z" fill="${t.c1}" ${st}/><path d="M138 174 L112 212 L126 222 L160 222 Z" fill="${t.c1}" ${st}/>
      <path d="M100 214 L100 222" stroke="${ink}" stroke-width="4"/>`;
    if (k === 'suit') return body + `
      <path d="M78 172 L100 218 L122 172 Z" fill="${t.c2}" ${st}/>
      <path d="M96 178 L104 178 L108 214 L100 222 L92 214Z" fill="#e0334e" ${st}/>
      <path d="M64 174 L90 220 L66 222 L40 222 Z" fill="${t.c1}" ${st}/><path d="M136 174 L110 220 L134 222 L160 222 Z" fill="${t.c1}" ${st}/>`;
    if (k === 'armor') return body + `
      <ellipse cx="36" cy="190" rx="24" ry="15" fill="${t.c1}" ${st}/><ellipse cx="164" cy="190" rx="24" ry="15" fill="${t.c1}" ${st}/>
      <path d="M72 178 L128 178 L138 206 L100 222 L62 206Z" fill="#4d6070" ${st}/>
      <path d="M100 186 L112 196 L112 208 L100 216 L88 208 L88 196Z" fill="${t.c2}" opacity=".9" ${st}/>
      <path d="M26 190 L46 190 M154 190 L174 190" stroke="${t.c2}" stroke-width="4" stroke-linecap="round"/>`;
    return body;
  },

  beard(b, hc, sk) {
    if (!b || b === 'none') return '';
    const ink = this.INK, st = `stroke="${ink}" stroke-width="4" stroke-linejoin="round"`;
    if (b === 'stubble') return `<path d="M54 104 C52 140 72 162 100 162 C128 162 148 140 146 104 C142 122 126 126 100 126 C74 126 58 122 54 104Z" fill="${hc}" opacity=".32"/>`;
    if (b === 'mustache') return `<path d="M76 130 C86 120 96 124 100 128 C104 124 114 120 124 130 C114 138 106 134 100 133 C94 134 86 138 76 130Z" fill="${hc}" ${st}/>`;
    if (b === 'goatee') return `<path d="M82 132 C82 150 90 166 100 168 C110 166 118 150 118 132 C112 138 88 138 82 132Z" fill="${hc}" ${st}/>
      <path d="M76 130 C86 120 96 124 100 128 C104 124 114 120 124 130 C114 138 106 134 100 133 C94 134 86 138 76 130Z" fill="${hc}" ${st}/>`;
    if (b === 'short') return `<path d="M52 100 C50 144 72 166 100 166 C128 166 150 144 148 100 C146 116 138 124 126 126 C116 122 108 124 100 124 C92 124 84 122 74 126 C62 124 54 116 52 100Z" fill="${hc}" ${st}/>`;
    return `<path d="M50 100 C46 148 72 174 100 174 C128 174 154 148 150 100 C148 116 140 126 128 128 C116 122 108 124 100 124 C92 124 84 122 72 128 C60 126 52 116 50 100Z" fill="${hc}" ${st}/>`;
  },

  hair(h, hc) {
    const ink = this.INK, st = `stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    if (h === 'bald') return '';
    if (h === 'short') return `<path d="M52 96 C46 48 74 28 100 28 C128 28 154 48 148 96 C146 76 136 62 100 62 C64 62 54 76 52 96Z" fill="${hc}" ${st}/>`;
    if (h === 'spiky') return `<path d="M52 98 L44 66 L62 72 L60 40 L80 54 L100 24 L120 54 L140 40 L138 72 L156 66 L148 98 C144 76 132 64 100 64 C68 64 56 76 52 98Z" fill="${hc}" ${st}/>`;
    if (h === 'curly') return `<g fill="${hc}" ${st}>
      <circle cx="58" cy="78" r="16"/><circle cx="142" cy="78" r="16"/><circle cx="66" cy="54" r="18"/><circle cx="134" cy="54" r="18"/>
      <circle cx="86" cy="40" r="18"/><circle cx="114" cy="40" r="18"/><circle cx="100" cy="56" r="16" stroke="none"/></g>`;
    if (h === 'long') return `<path d="M50 112 C40 50 74 28 100 28 C128 28 160 50 150 112 C148 84 140 66 100 62 C60 66 52 84 50 112Z" fill="${hc}" ${st}/>`;
    if (h === 'mohawk') return `<path d="M84 64 C80 36 88 14 100 10 C112 14 120 36 116 64 C108 58 92 58 84 64Z" fill="${hc}" ${st}/>
      <path d="M54 92 C54 76 62 66 74 62 L74 70 C64 74 58 82 56 94Z" fill="${hc}" opacity=".45"/><path d="M146 92 C146 76 138 66 126 62 L126 70 C136 74 142 82 144 94Z" fill="${hc}" opacity=".45"/>`;
    return '';
  },

  face(f, hc, beard) {
    const ink = this.INK, ln = `fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
    const eye = (x, dx) => `<ellipse cx="${x}" cy="106" rx="10" ry="8.5" fill="#fff" stroke="${ink}" stroke-width="3"/><circle cx="${x + dx}" cy="106" r="5" fill="${ink}"/><circle cx="${x + dx + 1.8}" cy="104" r="1.8" fill="#fff"/>`;
    const brow = (d) => `<path d="${d}" fill="none" stroke="${hc === '#16161c' ? '#16161c' : hc}" stroke-width="5.5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>`;
    const nose = `<path d="M98 112 C94 122 96 126 102 126" ${ln} stroke-width="3" opacity=".8"/>`;
    let eyes = eye(78, 1.5) + eye(122, 1.5), brows = brow('M66 92 Q78 86 90 92') + brow('M110 92 Q122 86 134 92'), mouth = '';
    const open = `<path d="M76 133 Q100 166 124 133 Q100 140 76 133Z" fill="#9c2236" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
    if (f === 'tongue') {
      brows = brow('M64 94 Q76 84 90 90') + brow('M110 90 Q124 84 136 94');
      mouth = open + `<path d="M77 134 Q100 141 123 134 L121 140 Q100 147 79 140Z" fill="#fff" stroke="none"/>
        <path d="M90 145 C90 166 110 166 110 145 C103 150 97 150 90 145Z" fill="#ff4d6d" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M100 150 L100 159" stroke="#c4284a" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (f === 'smile') mouth = `<path d="M84 136 Q100 150 116 136" ${ln}/>`;
    else if (f === 'grin') { brows = brow('M66 90 Q78 82 90 90') + brow('M110 90 Q122 82 134 90'); mouth = open + `<path d="M77 134 Q100 141 123 134 L121 140 Q100 147 79 140Z" fill="#fff" stroke="none"/>`; }
    else if (f === 'cool') {
      const lid = (x) => `<path d="M${x - 10} 106 A10 8.5 0 0 0 ${x + 10} 106 Z" fill="#fff" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x + 1.5}" cy="109" r="4.2" fill="${ink}"/><path d="M${x - 11} 106 L${x + 11} 106" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`;
      eyes = lid(78) + lid(122); brows = brow('M66 94 Q78 90 90 94') + brow('M110 94 Q122 90 134 94');
      mouth = `<path d="M86 138 Q104 146 118 132" ${ln}/>`;
    } else if (f === 'wink') {
      eyes = eye(78, 1.5) + `<path d="M112 108 Q122 98 132 108" ${ln}/>`; brows = brow('M66 92 Q78 86 90 92') + brow('M112 86 Q122 82 134 90');
      mouth = `<path d="M82 134 Q100 152 118 134" ${ln}/><path d="M86 137 Q100 146 114 137" fill="#fff" stroke="none"/>`;
    } else if (f === 'focus') {
      brows = brow('M66 88 Q78 94 90 98') + brow('M110 98 Q122 94 134 88'); mouth = `<path d="M88 140 L112 140" ${ln}/>`;
    }
    return eyes + brows + nose + mouth;
  },

  ear(e) {
    if (!e) return '';
    const ink = this.INK;
    if (e.kind === 'ring') return `<circle cx="47" cy="124" r="6" fill="none" stroke="${e.c1}" stroke-width="3.5"/><circle cx="47" cy="124" r="7.6" fill="none" stroke="${ink}" stroke-width="1.2" opacity=".5"/>`;
    return `<circle cx="48" cy="120" r="4.2" fill="${e.c1}" stroke="${ink}" stroke-width="2.5"/><circle cx="46.8" cy="118.8" r="1.1" fill="#fff" opacity=".8"/>`;
  },

  hat(h, hair, hc) {
    if (!h) return '';
    const ink = this.INK, st = `stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    if (h.kind === 'cap') return `
      <path d="M50 84 C46 44 76 24 102 24 C130 24 154 44 150 84 C128 76 72 76 50 84Z" fill="${h.c1}" ${st}/>
      <path d="M102 25 C97 42 95 58 96 77" fill="none" stroke="${ink}" stroke-width="2.5" opacity=".4"/><path d="M76 33 C67 46 65 62 67 79" fill="none" stroke="${ink}" stroke-width="2.5" opacity=".25"/><path d="M128 33 C137 46 139 60 137 79" fill="none" stroke="${ink}" stroke-width="2.5" opacity=".25"/>
      <circle cx="102" cy="25" r="4.5" fill="${h.c2}" ${st}/>
      <path d="M46 82 C72 72 130 72 156 82 C176 80 190 86 194 94 C150 90 70 90 40 90 C38 86 40 83 46 82Z" fill="${h.c2}" ${st}/>
      <path d="M44 82 C70 73 130 73 156 82" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>`;
    if (h.kind === 'beanie') return `
      <path d="M50 90 C42 38 76 20 102 20 C130 20 158 38 150 90Z" fill="${h.c1}" ${st}/>
      <path d="M62 40 L64 86 M80 28 L81 86 M102 24 L102 86 M124 28 L123 86 M142 40 L140 86" stroke="${ink}" stroke-width="2.5" opacity=".28" fill="none"/>
      <rect x="46" y="76" width="108" height="20" rx="8" fill="${h.c2}" ${st}/><circle cx="102" cy="18" r="9" fill="${h.c2}" ${st}/>`;
    if (h.kind === 'visor') return `
      <path d="M54 80 C50 50 76 36 102 36 C128 36 152 50 148 80Z" fill="#23232b" ${st}/>
      <path d="M46 78 C70 70 134 70 154 78 L158 92 C130 100 70 100 42 92Z" fill="${h.c1}" opacity=".85" ${st}/>
      <path d="M58 84 C80 80 124 80 146 84" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/>`;
    if (h.kind === 'crown') return `
      <path d="M58 62 L52 22 L78 44 L102 14 L126 44 L152 22 L146 62 C124 68 78 68 58 62Z" fill="${h.c1}" ${st}/>
      <circle cx="52" cy="22" r="5" fill="#ff4d6d" ${st}/><circle cx="102" cy="14" r="5.5" fill="#00D9FF" ${st}/><circle cx="152" cy="22" r="5" fill="#00E676" ${st}/>
      <path d="M62 56 C84 62 120 62 142 56" stroke="${h.c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return '';
  },

  glasses(g) {
    if (!g) return '';
    const ink = this.INK;
    if (g.kind === 'round') return `<g fill="rgba(0,217,255,.12)" stroke="${ink}" stroke-width="4.5"><circle cx="78" cy="106" r="15"/><circle cx="122" cy="106" r="15"/></g>
      <path d="M93 104 Q100 99 107 104 M63 104 L52 100 M137 104 L148 100" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (g.kind === 'shades') return `<path d="M60 96 H140 L136 118 C134 124 116 126 112 118 L108 108 H92 L88 118 C84 126 66 124 64 118Z" fill="${ink}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 100 L78 100 M112 100 L122 100" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M60 98 L50 94 M140 98 L150 94" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
    if (g.kind === 'cyber') return `<path d="M54 94 H146 L142 120 H58Z" fill="${g.c1}" fill-opacity=".55" stroke="${ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M62 102 H96 M104 102 H138 M62 112 H84" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M54 98 L46 94 M146 98 L154 94" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
    return '';
  },

  audio(a) {
    if (!a) return '';
    const ink = this.INK;
    return `<path d="M50 104 C46 20 154 20 150 104" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/><path d="M50 104 C46 20 154 20 150 104" fill="none" stroke="${a.c1}" stroke-width="5" stroke-linecap="round"/>
      <rect x="38" y="96" width="16" height="32" rx="7" fill="${a.c1}" stroke="${ink}" stroke-width="4"/><rect x="146" y="96" width="16" height="32" rx="7" fill="${a.c1}" stroke="${ink}" stroke-width="4"/>
      <rect x="41" y="106" width="5" height="12" rx="2" fill="${a.c2}"/><rect x="154" y="106" width="5" height="12" rx="2" fill="${a.c2}"/>
      <path d="M44 128 C44 152 70 156 86 148" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><circle cx="88" cy="148" r="5" fill="${a.c2}" stroke="${ink}" stroke-width="3"/>`;
  },

  neck(n) {
    if (!n) return '';
    const ink = this.INK;
    if (n.kind === 'chain') return `<path d="M78 176 Q100 214 122 176" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/><path d="M78 176 Q100 214 122 176" fill="none" stroke="${n.c1}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5"/>
      <circle cx="100" cy="203" r="7" fill="${n.c1}" stroke="${ink}" stroke-width="3"/>`;
    if (n.kind === 'badge') return `<path d="M128 190 L152 190 L152 206 C152 214 140 218 140 218 C140 218 128 214 128 206Z" fill="${n.c1}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M140 195 L146 200 L140 211 L134 200Z" fill="#fff" opacity=".85"/>`;
    if (n.kind === 'lock') return `<path d="M80 176 Q100 200 120 176" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M93 200 V195 C93 187 107 187 107 195 V200" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><rect x="89" y="199" width="22" height="16" rx="4" fill="${n.c1}" stroke="${ink}" stroke-width="3.5"/><circle cx="100" cy="207" r="2.6" fill="${ink}"/>`;
    return '';
  }
};
