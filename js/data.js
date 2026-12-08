// Dados do jogo: missões, conquistas e missões diárias
const XP_PER_LEVEL = 200;

// ---------- Avatar: aparência livre, personagens prontos e loja ----------
// Aparência (grátis): índices usados pelo renderizador em js/avatar.js
const SKINS = [
  { id: 0, name: 'Claro', c: '#f3c9a5', sh: '#dba57f' }, { id: 1, name: 'Bege', c: '#e0a579', sh: '#c4825a' },
  { id: 2, name: 'Moreno', c: '#d4935d', sh: '#a96a3f' }, { id: 3, name: 'Pardo', c: '#a8693f', sh: '#85502d' },
  { id: 4, name: 'Escuro', c: '#7a4a2b', sh: '#5d3519' }, { id: 5, name: 'Ébano', c: '#5a3420', sh: '#432413' }
];
const HAIR_COLORS = [
  { id: 0, name: 'Preto', c: '#16161c' }, { id: 1, name: 'Castanho', c: '#5b3a24' }, { id: 2, name: 'Loiro', c: '#e2b34a' },
  { id: 3, name: 'Ruivo', c: '#c2501e' }, { id: 4, name: 'Cinza', c: '#9aa5b1' }, { id: 5, name: 'Azul neon', c: '#18b4ff' },
  { id: 6, name: 'Roxo', c: '#8a5cf0' }, { id: 7, name: 'Verde neon', c: '#18e08a' }
];
const HAIR_STYLES = [
  { id: 'short', name: 'Curto' }, { id: 'spiky', name: 'Espetado' }, { id: 'curly', name: 'Cacheado' },
  { id: 'long', name: 'Longo' }, { id: 'mohawk', name: 'Moicano' }, { id: 'bald', name: 'Careca' }
];
const BEARDS = [
  { id: 'none', name: 'Sem barba' }, { id: 'stubble', name: 'Por fazer' }, { id: 'mustache', name: 'Bigode' },
  { id: 'goatee', name: 'Cavanhaque' }, { id: 'short', name: 'Barba curta' }, { id: 'full', name: 'Barba cheia' }
];
const FACES = [
  { id: 'tongue', name: 'Zoeira' }, { id: 'smile', name: 'Sorriso' }, { id: 'grin', name: 'Animado' },
  { id: 'cool', name: 'Tranquilo' }, { id: 'wink', name: 'Piscadinha' }, { id: 'focus', name: 'Focado' }
];

// Personagens prontos: só definem a aparência (as roupas continuam as suas)
const AVATARS = [
  { id: 'nox', name: 'Nox', look: { skin: 2, hair: 'short', hc: 0, beard: 'full', face: 'tongue' } },
  { id: 'luna', name: 'Luna', look: { skin: 1, hair: 'long', hc: 6, beard: 'none', face: 'wink' } },
  { id: 'byte', name: 'Byte', look: { skin: 4, hair: 'curly', hc: 0, beard: 'goatee', face: 'grin' } },
  { id: 'kira', name: 'Kira', look: { skin: 0, hair: 'spiky', hc: 5, beard: 'none', face: 'cool' } },
  { id: 'zed', name: 'Zed', look: { skin: 3, hair: 'mohawk', hc: 7, beard: 'mustache', face: 'focus' } },
  { id: 'rex', name: 'Rex', look: { skin: 5, hair: 'bald', hc: 0, beard: 'short', face: 'smile' } }
];

// Loja (compre com 🪙). slot: top | hat | glasses | audio | ear | neck. lvl = nível mínimo.
const SLOTS = [
  { id: 'top', name: 'Roupas', icon: '👕', none: false },
  { id: 'hat', name: 'Bonés e chapéus', icon: '🧢', none: true },
  { id: 'glasses', name: 'Óculos', icon: '🕶️', none: true },
  { id: 'audio', name: 'Fones', icon: '🎧', none: true },
  { id: 'ear', name: 'Brincos', icon: '💎', none: true },
  { id: 'neck', name: 'Colares e emblemas', icon: '🔒', none: true }
];
const SHOP = [
  { id: 'hood-black', slot: 'top', name: 'Moletom Hacker', kind: 'hood', c1: '#1b1b22', c2: '#2e2e38', price: 0 },
  { id: 'hood-blue', slot: 'top', name: 'Moletom Azul', kind: 'hood', c1: '#0D47A1', c2: '#1769d6', price: 3 },
  { id: 'hood-green', slot: 'top', name: 'Moletom Neon', kind: 'hood', c1: '#0a7a46', c2: '#00E676', price: 4 },
  { id: 'hood-purple', slot: 'top', name: 'Moletom Roxo', kind: 'hood', c1: '#5a3bc4', c2: '#7952E8', price: 4 },
  { id: 'tee-cyan', slot: 'top', name: 'Camiseta Cyber', kind: 'tee', c1: '#00a9c9', c2: '#007c95', price: 2 },
  { id: 'jacket-red', slot: 'top', name: 'Jaqueta Rebelde', kind: 'jacket', c1: '#b3263a', c2: '#f5f7fa', price: 6, lvl: 2 },
  { id: 'suit', slot: 'top', name: 'Terno de Agente', kind: 'suit', c1: '#263340', c2: '#f5f7fa', price: 8, lvl: 3 },
  { id: 'armor', slot: 'top', name: 'Armadura Firewall', kind: 'armor', c1: '#3a4a58', c2: '#00D9FF', price: 12, lvl: 5 },

  { id: 'cap-white', slot: 'hat', name: 'Boné Branco', kind: 'cap', c1: '#f5f7fa', c2: '#d5dbe3', price: 0 },
  { id: 'cap-black', slot: 'hat', name: 'Boné Preto', kind: 'cap', c1: '#23232b', c2: '#14141a', price: 2 },
  { id: 'cap-blue', slot: 'hat', name: 'Boné Azul', kind: 'cap', c1: '#1769d6', c2: '#0D47A1', price: 2 },
  { id: 'cap-green', slot: 'hat', name: 'Boné Neon', kind: 'cap', c1: '#00E676', c2: '#0a9a52', price: 3 },
  { id: 'beanie', slot: 'hat', name: 'Gorro Roxo', kind: 'beanie', c1: '#7952E8', c2: '#5a3bc4', price: 3 },
  { id: 'visor', slot: 'hat', name: 'Viseira Neon', kind: 'visor', c1: '#00D9FF', c2: '#0a8fb0', price: 5, lvl: 2 },
  { id: 'crown', slot: 'hat', name: 'Coroa do Admin', kind: 'crown', c1: '#FFC107', c2: '#c98f00', price: 15, lvl: 6 },

  { id: 'gl-round', slot: 'glasses', name: 'Óculos Redondo', kind: 'round', c1: '#14141a', price: 2 },
  { id: 'gl-shades', slot: 'glasses', name: 'Óculos Escuro', kind: 'shades', c1: '#14141a', price: 3 },
  { id: 'gl-cyber', slot: 'glasses', name: 'Visor Cyber', kind: 'cyber', c1: '#00D9FF', price: 6, lvl: 2 },

  { id: 'headset', slot: 'audio', name: 'Headset Gamer', kind: 'headset', c1: '#23232b', c2: '#00D9FF', price: 5 },

  { id: 'ear-black', slot: 'ear', name: 'Brinco Preto', kind: 'stud', c1: '#14141a', price: 0 },
  { id: 'ear-gold', slot: 'ear', name: 'Brinco Dourado', kind: 'stud', c1: '#FFC107', price: 2 },
  { id: 'ear-ring', slot: 'ear', name: 'Argola Ciano', kind: 'ring', c1: '#00D9FF', price: 2 },

  { id: 'nk-chain', slot: 'neck', name: 'Corrente Dourada', kind: 'chain', c1: '#FFC107', price: 3 },
  { id: 'nk-badge', slot: 'neck', name: 'Distintivo de Agente', kind: 'badge', c1: '#00D9FF', price: 4 },
  { id: 'nk-lock', slot: 'neck', name: 'Cadeado Cyber', kind: 'lock', c1: '#00E676', price: 4 }
];
// Visual inicial (itens grátis já vêm na sua coleção)
const DEFAULT_LOOK = { skin: 2, hair: 'short', hc: 0, beard: 'full', face: 'tongue', top: 'hood-black', hat: 'cap-white', glasses: null, audio: null, ear: 'ear-black', neck: null };
const DEFAULT_OWNED = SHOP.filter(i => i.price === 0).map(i => i.id);

// Metas de longo prazo (aba Missões). Dão XP e bônus 🪙 para gastar na loja.
const GOALS = [
  { id: 'g1', icon: '🚀', txt: 'Conclua sua primeira missão', goal: 1, v: s => s.doneN(), reward: { xp: 20, bonus: 1 } },
  { id: 'g2', icon: '🛡️', txt: 'Conclua as 3 missões', goal: 3, v: s => s.doneN(), reward: { xp: 50, bonus: 4 } },
  { id: 'g3', icon: '💎', txt: 'Faça uma missão com 100%', goal: 1, v: s => s.d.ach.includes('perfect') ? 1 : 0, reward: { xp: 40, bonus: 3 } },
  { id: 'g4', icon: '🔥', txt: 'Acerte 5 desafios seguidos', goal: 1, v: s => s.d.ach.includes('fire') ? 1 : 0, reward: { xp: 30, bonus: 2 } },
  { id: 'g5', icon: '⭐', txt: 'Chegue ao nível 3', goal: 3, v: s => s.level(), reward: { xp: 0, bonus: 3 } },
  { id: 'g6', icon: '🏅', txt: 'Desbloqueie 5 conquistas', goal: 5, v: s => s.d.ach.length, reward: { xp: 30, bonus: 3 } },
  { id: 'g7', icon: '📅', txt: 'Resgate 5 missões diárias', goal: 5, v: s => s.d.stats.claimed, reward: { xp: 40, bonus: 3 } },
  { id: 'g8', icon: '🛍️', txt: 'Compre 3 itens na loja', goal: 3, v: s => s.d.stats.bought, reward: { xp: 20, bonus: 2 } },
  { id: 'g9', icon: '👑', txt: 'Chegue ao nível 6', goal: 6, v: s => s.level(), reward: { xp: 0, bonus: 6 } }
];

const mail = (from, subject, body, link) => ({ from, subject, body, link });
const phish = (scene, scam, why, hint) => ({
  scene, ask: 'Esta mensagem é segura ou é golpe?', two: true, why, hint,
  o: [{ t: '✔ MENSAGEM SEGURA', ok: !scam }, { t: '⚠ TENTATIVA DE GOLPE', ok: scam }]
});
const quiz = (text, ask, opts, right, why, hint) => ({
  text, ask, why, hint, o: opts.map((t, i) => ({ t, ok: i === right }))
});

const MISSIONS = [
  {
    id: 'phishing', name: 'CAÇADOR DE PHISHING', icon: '🎣', diff: 'facil', diffTxt: 'FÁCIL',
    desc: 'Identifique mensagens fraudulentas, links suspeitos e tentativas de golpes.',
    q: [
      phish(mail('suporte@banco-segur0.exemplo', 'URGENTE! Sua conta será bloqueada',
        'Olá cliente, detectamos atividade estranha. Clique agora para confirmar seus dados ou sua conta será encerrada em 24 horas.',
        'http://banco-segur0.exemplo/confirmar'), true,
        'O remetente tem um "0" no lugar do "o", a mensagem cria pressa e pede dados por link. Bancos não pedem dados assim.',
        'Olhe com atenção o endereço do remetente e o tom de urgência.'),
      phish(mail('marina@escola.exemplo.edu', 'Lembrete: feira de ciências na sexta',
        'Oi, turma! Lembrando que a feira de ciências é na sexta, às 14h, na quadra. Não precisa responder este e-mail.',
        '(sem link)'), false,
        'Sem pressa, sem pedido de dados e sem link. É um aviso comum de quem você conhece.',
        'A mensagem pede alguma coisa sua, como senha, dinheiro ou clique?'),
      phish(mail('premios@sorteio-mega.exemplo', '🎉 Você ganhou um celular novo!',
        'Parabéns! Você foi sorteado(a). Para receber, informe seu CPF e o número do cartão neste link em até 1 hora.',
        'http://sorteio-mega.exemplo/receber'), true,
        'Prêmio que você nem disputou, prazo curto e pedido de dados do cartão são sinais clássicos de golpe.',
        'Você participou de algum sorteio?'),
      phish(mail('avisos@entrega-rapida.exemplo', 'Seu pedido saiu para entrega',
        'Seu pedido #4821 feito hoje no app saiu para entrega. Acompanhe pelo próprio aplicativo. Nenhuma ação é necessária.',
        '(sem link)'), false,
        'Você fez o pedido, a mensagem não pede dados e manda usar o aplicativo oficial. Tudo coerente.',
        'Confira se você realmente fez esse pedido e se há pedido de dados.'),
      phish(mail('Número desconhecido (WhatsApp)', 'Oi, mãe! Troquei de número',
        'Oi, mãe! Meu celular quebrou, este é meu número novo. Preciso pagar uma conta hoje, pode me mandar um Pix agora? Depois explico.',
        '(sem link)'), true,
        'Golpistas fingem ser parentes. Antes de pagar qualquer coisa, ligue para o número antigo e confirme.',
        'Qual é a melhor forma de ter certeza de quem está escrevendo?')
    ]
  },
  {
    id: 'senha', name: 'SENHA BLINDADA', icon: '🔑', diff: 'medio', diffTxt: 'MÉDIO',
    desc: 'Aprenda a criar, analisar e proteger senhas seguras.',
    q: [
      quiz('Qual destas senhas é a mais segura?', 'Escolha uma:', ['123456', 'cyberquest', 'Ju9#kL!2x@Pq', 'data2010'], 2,
        'Ela é longa e mistura maiúsculas, minúsculas, números e símbolos. As outras são fáceis de adivinhar.', 'Teste as opções no analisador acima.'),
      quiz('Você tem muitas contas. Qual é a melhor prática?', 'Escolha uma:',
        ['Usar a mesma senha forte em tudo', 'Usar uma senha diferente para cada conta', 'Anotar todas em um papel na mochila'], 1,
        'Se uma conta vaza, as outras continuam protegidas. Um gerenciador de senhas ajuda a lembrar de todas.', 'Pense no que acontece se uma só senha vazar.'),
      quiz('Alguém diz ser do "suporte" e pede sua senha por mensagem. O que fazer?', 'Escolha uma:',
        ['Enviar, porque é do suporte', 'Nunca enviar e avisar um adulto', 'Enviar só metade da senha'], 1,
        'Suporte de verdade nunca pede sua senha. Não compartilhe com ninguém.', 'Senha é segredo, até para quem diz ser da empresa.'),
      quiz('O que a verificação em duas etapas (2FA) faz?', 'Escolha uma:',
        ['Pede um segundo código além da senha', 'Deixa a senha mais curta', 'Apaga sua conta se errar'], 0,
        'Mesmo que descubram sua senha, ainda precisam do código enviado ao seu celular.', 'Duas etapas = duas provas de que é você.')
    ]
  },
  {
    id: 'dados', name: 'DEFESA DOS DADOS', icon: '🔒', diff: 'dificil', diffTxt: 'DIFÍCIL',
    desc: 'Descubra como proteger informações pessoais e preservar sua privacidade.',
    q: [
      quiz('📱 Um app de lanterna pede acesso aos seus contatos e à sua localização.', 'O que você faz?',
        ['Aceito tudo para usar logo', 'Nego o que o app não precisa', 'Peço para um amigo aceitar por mim'], 1,
        'Apps devem pedir só o necessário. Uma lanterna não precisa de contatos nem de localização.', 'Pergunte: o app precisa disso para funcionar?'),
      quiz('📸 Você vai postar uma foto de uniforme, com o nome da escola e a rua de casa aparecendo.', 'O que fazer?',
        ['Postar pública, é só uma foto', 'Esconder o endereço e deixar o perfil privado', 'Marcar a localização para os amigos acharem'], 1,
        'Foto pode revelar onde você estuda e mora. Perfil privado e sem localização reduzem riscos.', 'Veja o que aparece no fundo da foto.'),
      quiz('📝 Um site pede seu CPF e endereço só para entregar um brinde grátis.', 'Qual é a melhor atitude?',
        ['Preencher tudo rápido', 'Desconfiar e não informar dados sensíveis', 'Usar dados de um amigo'], 1,
        'Brinde grátis com pedido de dados sensíveis é sinal de alerta. Não informe nada sem confiar no site.', 'Por que um brinde precisaria do seu CPF?'),
      quiz('📍 Seus amigos pedem para compartilhar sua localização em tempo real nas redes.', 'O que é mais seguro?',
        ['Compartilhar com todo mundo', 'Compartilhar só com pessoas de confiança, por pouco tempo', 'Deixar sempre ligado'], 1,
        'Localização em tempo real mostra sua rotina. Compartilhe com poucas pessoas e desligue depois.', 'Quem pode ver essa informação?'),
      quiz('🔓 O app pede para você aceitar "todos os termos" sem ler, para liberar um jogo.', 'O que fazer?',
        ['Aceitar sem ler', 'Ler o resumo e ajustar as permissões', 'Fechar o jogo e apagar o celular'], 1,
        'Vale ler o resumo e escolher o que compartilhar. Você pode usar o app sem abrir mão de tudo.', 'Existe uma opção entre aceitar tudo e desistir.')
    ]
  }
];

const ACHIEVEMENTS = [
  { id: 'first', icon: '🥇', name: 'Primeiro Acesso', desc: 'Entrou na Central de Operações.' },
  { id: 'phish', icon: '🎣', name: 'Caçador de Golpes', desc: 'Concluiu Caçador de Phishing.' },
  { id: 'pass', icon: '🔑', name: 'Mestre das Senhas', desc: 'Concluiu Senha Blindada.' },
  { id: 'priv', icon: '🛡️', name: 'Guardião da Privacidade', desc: 'Concluiu Defesa dos Dados.' },
  { id: 'expert', icon: '👑', name: 'Especialista CyberQuest', desc: 'Concluiu as três missões.' },
  { id: 'fire', icon: '🔥', name: 'Em Chamas', desc: 'Acertou 5 seguidas.' },
  { id: 'perfect', icon: '💎', name: 'Missão Perfeita', desc: 'Terminou uma missão com 100%.' },
  { id: 'style', icon: '🛍️', name: 'Novo Visual', desc: 'Comprou o primeiro item na loja.' },
  { id: 'closet', icon: '🧥', name: 'Estiloso', desc: 'Tem 8 itens no guarda-roupa.' }
];

// Missões diárias: o progresso vem de State.d.daily.p[key]
const DAILY_POOL = [
  { id: 'c5', txt: 'Acerte 5 desafios hoje', key: 'correct', goal: 5, hint: 'Comece pelo Caçador de Phishing: são 5 desafios e cada acerto conta.' },
  { id: 'd1', txt: 'Conclua 1 missão hoje', key: 'done', goal: 1, hint: 'Qualquer missão vale. Termine todos os desafios até a tela de resultado.' },
  { id: 's3', txt: 'Faça 3 acertos seguidos', key: 'streak', goal: 3, hint: 'Responda com calma: um erro zera a sequência. Use dicas se precisar.' },
  { id: 'h1', txt: 'Use 1 dica em um desafio', key: 'hint', goal: 1, hint: 'Dentro de um desafio, toque em "Dica". Ela gasta 1 bônus.' },
  { id: 'c8', txt: 'Acerte 8 desafios hoje', key: 'correct', goal: 8, hint: 'Jogue duas missões na sequência. Jogar de novo também conta.' },
  { id: 'd2', txt: 'Conclua 2 missões hoje', key: 'done', goal: 2, hint: 'Termine Phishing e depois Senha Blindada.' }
];
const DAILY_REWARD = { xp: 30, bonus: 1 };
const HINT_COST = 1;
