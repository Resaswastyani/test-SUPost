"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { cn } from "@/lib/cn";
import {
  emptyBoard,
  getOutcome,
  other,
  type Board as BoardState,
  type Outcome,
  type Player,
  type Scores,
} from "@/lib/game";
import { DEFAULT_THEME_ID, getTheme, THEMES, type Theme } from "@/lib/themes";
import { usePersistentState } from "@/lib/usePersistentState";
import { Board } from "./Board";
import { Confetti, makeConfetti, type ConfettiPiece } from "./Confetti";
import { Mark } from "./Mark";
import { MAX_NAME_LENGTH, Scoreboard } from "./Scoreboard";
import { ThemePicker } from "./ThemePicker";

type Names = Record<Player, string>;

const DEFAULT_SCORES: Scores = { X: 0, O: 0, draws: 0 };
const DEFAULT_NAMES: Names = { X: "", O: "" };

const count = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
const text = (value: unknown) =>
  typeof value === "string" ? value.slice(0, MAX_NAME_LENGTH) : "";
const asRecord = (value: unknown) =>
  (value && typeof value === "object" ? value : {}) as Record<string, unknown>;

const sanitizeScores = (value: unknown): Scores => {
  const saved = asRecord(value);
  return { X: count(saved.X), O: count(saved.O), draws: count(saved.draws) };
};
const sanitizeNames = (value: unknown): Names => {
  const saved = asRecord(value);
  return { X: text(saved.X), O: text(saved.O) };
};
const sanitizeTheme = (value: unknown): string =>
  typeof value === "string" && THEMES.some((theme) => theme.id === value)
    ? value
    : DEFAULT_THEME_ID;

const CONFETTI_COLORS: Record<Player, string[]> = {
  X: ["#22d3ee", "#67e8f9", "#a78bfa", "#ffffff", "#fde68a"],
  O: ["#f472b6", "#f9a8d4", "#a78bfa", "#ffffff", "#fde68a"],
};

export default function TicTacToe() {
  const [board, setBoard] = useState<BoardState>(emptyBoard);
  const [starter, setStarter] = useState<Player>("X");
  const [round, setRound] = useState(1);
  const [confetti, setConfetti] = useState<{ key: number; pieces: ConfettiPiece[] } | null>(null);

  const [scores, setScores] = usePersistentState("ttt:scores", DEFAULT_SCORES, sanitizeScores);
  const [names, setNames] = usePersistentState("ttt:names", DEFAULT_NAMES, sanitizeNames);
  const [themeId, setThemeId] = usePersistentState("ttt:theme", DEFAULT_THEME_ID, sanitizeTheme);

  const theme = getTheme(themeId);
  const outcome = getOutcome(board, starter);
  const nameOf = (player: Player) => names[player].trim() || theme.pieces[player].name;

  function play(index: number) {
    if (outcome.status !== "playing" || board[index] !== null) return;

    const nextBoard = board.slice();
    nextBoard[index] = outcome.next;
    setBoard(nextBoard);

    // Score the result here rather than in an effect, so it counts exactly once.
    const result = getOutcome(nextBoard, starter);
    if (result.status === "won") {
      const { winner } = result;
      setScores((current) => ({ ...current, [winner]: current[winner] + 1 }));
      setConfetti({
        key: Date.now(),
        pieces: makeConfetti(CONFETTI_COLORS[winner], theme.pieces[winner].emoji),
      });
    } else if (result.status === "draw") {
      setScores((current) => ({ ...current, draws: current.draws + 1 }));
    }
  }

  function newGame() {
    setBoard(emptyBoard());
    // Take turns going first, so neither player keeps the first-move edge.
    setStarter((current) => other(current));
    setRound((current) => current + 1);
    setConfetti(null);
  }

  function resetAll() {
    setBoard(emptyBoard());
    setStarter("X");
    setRound(1);
    setConfetti(null);
    setScores(DEFAULT_SCORES);
  }

  // Press "N" for a new game (ignored while typing a name).
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, [contenteditable='true']")) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key.toLowerCase() === "n") newGame();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-8 sm:px-6 sm:py-12">
      <header className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Two players · One screen
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold tracking-tight sm:text-6xl">
          Tic<span className="text-px">·</span>Tac<span className="text-po">·</span>Toe
        </h1>
        <p className="mt-3 text-white/60">Get three in a row to win. Pick your pieces and play.</p>
      </header>

      <div className="mt-8 grid items-start gap-6 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section aria-label="Game" className="card p-4 sm:p-6">
          <Status
            outcome={outcome}
            theme={theme}
            nameOf={nameOf}
            round={round}
            starter={starter}
          />

          <div className="mt-5">
            <Board
              board={board}
              outcome={outcome}
              theme={theme}
              nameOf={nameOf}
              onPlay={play}
            />
          </div>

          <div className="mx-auto mt-6 flex max-w-[26rem] gap-3">
            <button
              type="button"
              onClick={newGame}
              className={cn(
                "flex-1 rounded-2xl bg-linear-to-r from-px to-po px-5 py-3 font-display text-lg font-semibold text-ink outline-none transition",
                "shadow-[0_10px_30px_-10px_rgba(244,114,182,0.6)] hover:brightness-110 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white",
                outcome.status !== "playing" && "animate-nudge",
              )}
            >
              New Game
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 outline-none transition hover:bg-white/10 hover:text-white active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white"
            >
              Reset all
            </button>
          </div>
          <p className="mt-3 hidden text-center text-xs text-white/35 sm:block">
            Press <kbd className="rounded border border-white/20 px-1.5 py-0.5 font-mono">N</kbd> for a
            new game
          </p>
        </section>

        <aside className="grid gap-6">
          <Scoreboard
            scores={scores}
            names={names}
            theme={theme}
            active={outcome.status === "playing" ? outcome.next : null}
            onRename={(player, name) =>
              setNames((current) => ({ ...current, [player]: name.slice(0, MAX_NAME_LENGTH) }))
            }
          />
          <ThemePicker value={theme.id} onChange={setThemeId} />
        </aside>
      </div>

      <footer className="mt-auto pt-10 text-center text-xs text-white/35">
        Built with Next.js, React 19 &amp; Tailwind CSS ·{" "}
        <a
          href="https://github.com/Resaswastyani/test-SUPost"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-white/20 underline-offset-4 transition hover:text-white/70"
        >
          Source on GitHub
        </a>
      </footer>

      {confetti && <Confetti key={confetti.key} pieces={confetti.pieces} />}
    </main>
  );
}

function Status({
  outcome,
  theme,
  nameOf,
  round,
  starter,
}: {
  outcome: Outcome;
  theme: Theme;
  nameOf: (player: Player) => string;
  round: number;
  starter: Player;
}) {
  return (
    <div aria-live="polite" className="flex min-h-[4.5rem] flex-col items-center justify-center text-center">
      {outcome.status === "playing" && (
        <>
          <p className="flex items-center gap-2.5 font-display text-2xl font-semibold sm:text-3xl">
            <Mark key={outcome.next} player={outcome.next} theme={theme} size="md" />
            <span>
              <span className={outcome.next === "X" ? "text-px" : "text-po"}>
                {nameOf(outcome.next)}
              </span>
              &rsquo;s turn
            </span>
          </p>
          <p className="mt-1 text-sm text-white/45">
            Round {round} · {nameOf(starter)} went first
          </p>
        </>
      )}

      {outcome.status === "won" && (
        <>
          <p className="flex animate-pop items-center gap-2.5 font-display text-2xl font-bold sm:text-3xl">
            <Mark player={outcome.winner} theme={theme} size="md" animate={false} />
            <span className={outcome.winner === "X" ? "text-px" : "text-po"}>
              {nameOf(outcome.winner)} wins!
            </span>
            <span aria-hidden>🎉</span>
          </p>
          <p className="mt-1 text-sm text-white/45">Hit New Game for a rematch.</p>
        </>
      )}

      {outcome.status === "draw" && (
        <>
          <p className="flex animate-pop items-center gap-2.5 font-display text-2xl font-bold text-amber-300 sm:text-3xl">
            It&rsquo;s a draw! <span aria-hidden>🤝</span>
          </p>
          <p className="mt-1 text-sm text-white/45">Nobody blinked. Go again?</p>
        </>
      )}
    </div>
  );
}
