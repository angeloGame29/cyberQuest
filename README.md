# CyberQuest — Missão: Proteger o Mundo Digital
Jogo educativo em HTML5, CSS3 e JavaScript puro (sem bibliotecas). Abra `index.html` no navegador.

## Estrutura
- `index.html` — página única (as telas são montadas por JS)
- `css/` — variables (cores/fontes), base, components (botões, cards, barras...), screens (layout/responsivo), animations
- `js/data.js` — missões, perguntas, conquistas, missões diárias, metas, personagens e itens da loja (edite aqui para adicionar conteúdo)
- `js/state.js` — XP, nível, bônus, diárias, metas, avatar, loja e progresso (localStorage)
- `js/audio.js` — sons gerados com Web Audio (sem arquivos)
- `js/effects.js` — animações de acerto/erro, confete, avisos e modal
- `js/avatar.js` — desenha o avatar em SVG, em camadas (corpo, barba, cabelo, rosto, roupas e acessórios)
- `js/screens.js` — HTML de cada tela (inclui Missões e Perfil)
- `js/main.js` — navegação e lógica dos desafios
- `assets/` — pasta reservada para imagens/áudios futuros

## Regras
- Acerto: +20 XP (+10 se usar dica). 3 acertos seguidos: +1 bônus.
- Dica de desafio ou de missão diária custa 1 bônus. Missão diária resgatada: +30 XP e +1 bônus.
- Novo dia de acesso: +1 bônus. Progresso salvo no navegador.
- **Missões**: campanha, missões diárias e metas de longo prazo (resgate XP e bônus).
- **Perfil**: Aparência (personagens prontos, pele, cabelo, barba, expressão — grátis), Loja (roupas, bonés, óculos, fones, brincos e colares, comprados com 🪙; alguns exigem nível) e Configurações (codinome, sons, efeitos visuais, texto grande).
- Para criar um item novo, adicione uma linha em `SHOP` (data.js). Para um novo formato de roupa/acessório, inclua o `kind` em `js/avatar.js`.
- As fontes vêm do Google Fonts (precisa de internet; há fonte de reserva).
