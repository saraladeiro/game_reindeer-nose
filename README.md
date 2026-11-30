# Nariz da Rena

Versão digital do clássico jogo de Natal em que, de olhos vendados, se tenta colar o nariz vermelho no sítio certo de uma rena desenhada numa cartolina. Pensado para famílias, turmas e grupos de amigos a partir dos 4 anos.

Jogar online: [https://game-reindeer-nose.vercel.app/](https://game-reindeer-nose.vercel.app/)

## Como jogar

1. **Início**: Adiciona entre 1 e 10 jogadores (os nomes ficam guardados no navegador para a visita seguinte) e carrega em **Começar**.
2. **Memorizar**: Cada jogador vê a cartolina amarelo-creme de 50 × 70 cm com a rena e memoriza onde fica o focinho (a rena muda ligeiramente de posição em cada jogada).
3. **Às cegas**: A venda azul-escura tapa a cartolina durante uma contagem de 3 segundos de voltas. De seguida, o jogador toca, clica ou usa as setas do teclado e **Enter** para colar o nariz.
4. **Resultado**: A venda levanta, revela o nariz colado com a distância exata em centímetros (com uma casa decimal) e passa para o jogador seguinte.
5. **Classificação**: No final da ronda, um pódio animado apresenta os três melhores resultados, seguido da cartolina com todos os narizes numerados e da tabela completa.

## Funcionalidades

- Rena original desenhada em SVG com deslocamento aleatório a cada turno.
- Cartolina virtual proporcional a 50 × 70 cm com cálculo de distância em centímetros.
- Jogável por toque, rato e teclado (setas direcionais + `Enter` / `Espaço`).
- Efeitos sonoros sintetizados via Web Audio API, com botão para ligar ou desligar o som.
- Persistência local de jogadores e preferência de som apenas via `localStorage` (sem servidor, sem login e sem chaves de API).

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Motion
- Lucide React

## Executar localmente

```bash
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:3000`.

## Compilação e publicação

Para gerar a pasta `dist` pronta a publicar:

```bash
npm run build
```

O repositório inclui `vercel.json` configurado para publicação estática direta na Vercel ou noutro alojamento de ficheiros estáticos (como Cloudflare Pages).
