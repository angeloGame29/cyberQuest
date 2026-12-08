# CyberQuest — Missão: Proteger o Mundo Digital
Jogo educativo em HTML5, CSS3 e JavaScript puro (sem bibliotecas). Abra `index.html` no navegador.

## Estrutura
- `index.html` — página única (as telas são montadas por JS)
- `css/` — variables (cores/fontes), base, components (botões, cards, barras...), screens (layout/responsivo), animations
- `js/data.js` — missões, perguntas, conquistas e missões diárias (edite aqui para adicionar conteúdo)
- `js/state.js` — XP, nível, bônus, diárias e progresso (localStorage)
- `js/audio.js` — sons gerados com Web Audio (sem arquivos)
- `js/effects.js` — animações de acerto/erro, confete, avisos e modal
- `js/screens.js` — HTML de cada tela
- `js/main.js` — navegação e lógica dos desafios
- `assets/` — pasta reservada para imagens/áudios futuros

## Regras
- Acerto: +20 XP (+10 se usar dica). 3 acertos seguidos: +1 bônus.
- Dica de desafio ou de missão diária custa 1 bônus. Missão diária resgatada: +30 XP e +1 bônus.
- Novo dia de acesso: +1 bônus. Progresso salvo no navegador.
- As fontes vêm do Google Fonts (precisa de internet; há fonte de reserva).
