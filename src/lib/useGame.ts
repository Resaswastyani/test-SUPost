"use client";

import { useEffect, useEffectEvent, useMemo, useState } from "react";
import { getOutcome, other, type Board, type Player, type Scores } from "./game";
import { DEFAULT_THEME_ID, getTheme, THEMES } from "./themes";
import { usePersistentState } from "./usePersistentState";

export type Names = Record<Player, string>;
export type MatchResult = Player | "draw";
export type Celebration = { key: number; result: MatchResult; round: number };

export const MAX_NAME_LENGTH = 16;

const DEFAULT_SCORES: Scores = { X: 0, O: 0, draws: 0 };
const DEFAULT_NAMES: Names = { X: "", O: "" };

const count = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
const text = (value: unknown) => (typeof value === "string" ? value.slice(0, MAX_NAME_LENGTH) : "");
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
  typeof value === "string" && THEMES.some((theme) => theme.id === value) ? value : DEFAULT_THEME_ID;

/** Rebuilds the board from the order moves were played in. */
function boardFrom(moves: number[], starter: Player): Board {
  const board: Board = Array(9).fill(null);
  moves.forEach((index, turn) => {
    board[index] = turn % 2 === 0 ? starter : other(starter);
  });
  return board;
}

/**
 * All game state in one place. Moves are the
 * single source of truth: the board, whose turn it is and the result are all
 * derived from them, so nothing can drift out of sync.
 */
export function useGame() {
  const [moves, setMoves] = useState<number[]>([]);
  const [starter, setStarter] = useState<Player>("X");
  const [round, setRound] = useState(1);
  const [celebration, setCelebration] = useState<Celebration | null>(null);

  const [scores, setScores] = usePersistentState("ttt:scores", DEFAULT_SCORES, sanitizeScores);
  const [names, setNames] = usePersistentState("ttt:names", DEFAULT_NAMES, sanitizeNames);
  const [themeId, setThemeId] = usePersistentState("ttt:theme", DEFAULT_THEME_ID, sanitizeTheme);

  const theme = getTheme(themeId);
  const board = useMemo(() => boardFrom(moves, starter), [moves, starter]);
  const outcome = getOutcome(board, starter);
  const nameOf = (player: Player) => names[player].trim() || theme.pieces[player].name;

  function play(index: number) {
    if (outcome.status !== "playing" || board[index] !== null) return;

    const nextMoves = [...moves, index];
    setMoves(nextMoves);

    // Score here rather than in an effect, so each result counts exactly once.
    const result = getOutcome(boardFrom(nextMoves, starter), starter);
    if (result.status === "playing") return;

    const matchResult: MatchResult = result.status === "won" ? result.winner : "draw";
    setScores((current) =>
      matchResult === "draw"
        ? { ...current, draws: current.draws + 1 }
        : { ...current, [matchResult]: current[matchResult] + 1 },
    );
    setCelebration({ key: Date.now(), result: matchResult, round });
  }

  function newGame() {
    setMoves([]);
    // Players take turns going first, so neither keeps the first-move edge.
    setStarter((current) => other(current));
    setRound((current) => current + 1);
    setCelebration(null);
  }

  function resetAll() {
    setMoves([]);
    setStarter("X");
    setRound(1);
    setCelebration(null);
    setScores(DEFAULT_SCORES);
  }

  function rename(player: Player, name: string) {
    setNames((current) => ({ ...current, [player]: name.slice(0, MAX_NAME_LENGTH) }));
  }

  // Press "N" for a new game (ignored while typing).
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key.toLowerCase() === "n") newGame();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return {
    board,
    moves,
    starter,
    round,
    outcome,
    scores,
    names,
    theme,
    celebration,
    nameOf,
    play,
    newGame,
    resetAll,
    rename,
    setThemeId,
    dismissCelebration: () => setCelebration(null),
  };
}

export type Game = ReturnType<typeof useGame>;
