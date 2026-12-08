// Dados do jogo: missões, conquistas e missões diárias
const XP_PER_LEVEL = 200;
const AVATARS = ['🧑‍💻', '👩‍💻', '🕵️', '🦊', '🤖', '🐺'];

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
  { id: 'perfect', icon: '💎', name: 'Missão Perfeita', desc: 'Terminou uma missão com 100%.' }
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
