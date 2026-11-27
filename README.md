# Tic·Tac·Toe

A two-player Tic-Tac-Toe game built with **Next.js 16**, **React 19** and **Tailwind CSS 4**.

| Classic win | Space theme draw | Mobile |
| --- | --- | --- |
| ![Classic X/O win with strike line and confetti](docs/screenshots/win-classic.jpg) | ![Draw with the Space theme](docs/screenshots/draw-space.jpg) | ![Mobile layout](docs/screenshots/mobile.jpg) |

## Features

- **Two players, one screen.** Players take turns placing their pieces on a 3×3 board.
- **Win and draw detection.** The status line announces the winner or a draw. A line is drawn through the winning three, and the win gets a burst of confetti.
- **New Game** clears the board for the next round. Players take turns going first, so neither keeps the first-move edge. You can also press `N`.
- **Scoreboard** for wins and draws. It is saved in `localStorage`, so a reload keeps the score. **Reset all** sets it back to zero.
- **Themed pieces:** Classic X/O (drawn in with an animation), Space 🚀🛸, Pets 🐱🐶, Snacks 🍕🍩 and Fire & Ice 🔥🧊.
- **Editable player names.** Click a name on the scoreboard to rename that player.
- **Responsive and accessible.** Works on phone and desktop, every cell is a labelled button you can reach with the keyboard, results are read out to screen readers, and animations respect `prefers-reduced-motion`.

## Design options

This branch holds four full designs of the same game, so one can be picked. Open `/` to compare them.

| Route | Option | Look |
| --- | --- | --- |
| `/hotline` | A · Hotline | Full-bleed colour per theme, a giant word behind a glass board, floating pieces, a rotary theme dial and a "Pick your theme" card section |
| `/garden` | B · Pocket Garden | Warm yellow, a chunky headline and seed-packet themes scattered around the board. A packet opens, flips over to show your record with it, and sets the pieces |
| `/groove` | C · Lockgroove | The board is an album sleeve on a spinning record with a tone arm. Moves read like a tracklist, and every finished game lands on the record shelf |
| `/mix` | D · Mix | The Hotline hero and dial, the record shelf as match history, and the packets for picking themes |
| `/original` | — | The first neon version |

All options share one game hook (`src/lib/useGame.ts`), so rules, scoring, names, themes and match history behave the same everywhere and are saved on the device.

## Project structure

```
src/
  app/                    # Next.js App Router: layout, page, global styles, icon
  components/
    TicTacToe.tsx         # Game state, scoring, layout
    Board.tsx             # 3×3 grid and winning strike line
    Mark.tsx              # A player's piece (SVG X/O or theme emoji)
    Scoreboard.tsx        # Wins / draws and editable names
    ThemePicker.tsx       # Piece theme selector
    Confetti.tsx          # Lightweight CSS confetti
  lib/
    game.ts               # Pure game logic: winner, draw, whose turn
    themes.ts             # Piece themes
    usePersistentState.ts # localStorage-backed state (hydration safe)
```

The game logic in `src/lib/game.ts` is pure, with no React in it. The current player, winner and draw are all derived from the board, so there is no duplicated state to drift out of sync.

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

The app is a static page, so it deploys to Vercel with no configuration: import this repository at [vercel.com/new](https://vercel.com/new) and click **Deploy**. Or, with the Vercel CLI:

```bash
npx vercel --prod
```
