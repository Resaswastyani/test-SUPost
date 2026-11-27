# Tic·Tac·Toe

A two-player Tic-Tac-Toe game built with **Next.js 16**, **React 19** and **Tailwind CSS 4**. It's styled like a bold product landing page: the whole screen takes the colour of the theme you play with.

![Desktop, Classic theme](docs/screenshots/desktop.png)

| Laptop | Tablet, Space theme | Phone, Snacks theme |
| --- | --- | --- |
| ![Laptop](docs/screenshots/laptop.png) | ![Tablet](docs/screenshots/tablet.jpg) | ![Phone](docs/screenshots/mobile.jpg) |

## Features

- **Two players, one screen.** Players take turns tapping a square on the 3×3 glass board.
- **Win and draw detection.** The headline announces whose turn it is, who won, or a draw. A line is drawn through the winning three and a toast confirms the result.
- **New game** clears the board. Players take turns going first, so neither keeps the first-move edge. Press `N` for a new game from anywhere.
- **Scoreboard.** Wins for each player and draws are shown with labels under the status. The Score pill in the header opens the full scoreboard, where you can rename players (click a name) or Reset all. Everything is saved on the device, so a reload keeps the score.
- **Five themes**, picked with a rotary dial or the theme cards: Classic X/O, Space 🚀🛸, Pets 🐱🐶, Snacks 🍕🍩 and Fire & Ice 🔥🧊. The background colour, giant headline word and floating pieces all change with the theme.
- **Responsive.** Separate layouts for phone, tablet, laptop and desktop.
- **Accessible.** Every square is a labelled button you can reach with the keyboard, the dial works with arrow keys, and animations respect `prefers-reduced-motion`.

## Project structure

```
src/
  app/
    layout.tsx          # Fonts (Anton, Archivo) and metadata
    page.tsx            # Renders the game
    globals.css         # Tailwind, animations
  components/game/
    TicTacToe.tsx       # Page: hero, theme cards, how to play, footer, toast
    Hero.tsx            # Full-screen hero: giant word, board, status, dial
    GameBoard.tsx       # 3×3 grid and winning strike line
    Mark.tsx            # A player's piece (SVG X/O or theme emoji)
    Dial.tsx            # Rotary theme picker
    ScorePopover.tsx    # Scoreboard, player names, reset
    FloatingPieces.tsx  # Pieces drifting around the hero
    Toast.tsx           # Result message
  lib/
    game.ts             # Pure game logic: winner, draw, whose turn
    useGame.ts          # All game state in one hook
    themes.ts           # Themes: pieces and colours
    usePersistentState.ts # localStorage-backed state (hydration safe)
```

The order of moves is the single source of truth. The board, whose turn it is and the result are all derived from it, so nothing can drift out of sync. Scores are counted in the click handler, not in an effect, so each result counts exactly once.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run lint    # ESLint
npm run build   # Production build
```

## Deploy

The app is a static page and needs no environment variables. Import this repository at [vercel.com/new](https://vercel.com/new) and click **Deploy**, or use the Vercel CLI:

```bash
npx vercel --prod
```
