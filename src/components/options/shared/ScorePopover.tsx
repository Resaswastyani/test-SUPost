"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { Player } from "@/lib/game";
import { MAX_NAME_LENGTH, type Game } from "@/lib/useGame";
import { Mark } from "../../Mark";

type Props = {
  game: Game;
  /** Classes for the pill button in the header. */
  buttonClassName: string;
  /** Classes for the count badge inside the pill. */
  badgeClassName: string;
  /** Classes for the dropdown panel. */
  panelClassName: string;
  /** Classes for rows and inputs inside the panel. */
  rowClassName?: string;
  label?: string;
};

/** Header pill ("Score 3") that opens the scoreboard, player names and reset. */
export function ScorePopover({
  game,
  buttonClassName,
  badgeClassName,
  panelClassName,
  rowClassName = "bg-black/5",
  label = "Score",
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const { scores, theme, names } = game;
  const total = scores.X + scores.O + scores.draws;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const row = (player: Player) => (
    <li className={cn("flex items-center gap-3 rounded-xl px-3 py-2", rowClassName)}>
      <span className="flex h-8 w-8 items-center justify-center text-2xl">
        <Mark player={player} theme={theme} size="md" animate={false} />
      </span>
      <input
        value={names[player]}
        placeholder={theme.pieces[player].name}
        maxLength={MAX_NAME_LENGTH}
        onChange={(event) => game.rename(player, event.target.value)}
        aria-label={`Name for player ${player}`}
        spellCheck={false}
        className="min-w-0 flex-1 rounded-md bg-transparent px-1 py-0.5 text-sm font-semibold placeholder:text-current placeholder:opacity-90 outline-none focus:bg-black/10"
      />
      <span className="text-2xl font-bold tabular-nums">{scores[player]}</span>
    </li>
  );

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn("flex items-center gap-2 outline-none focus-visible:ring-2", buttonClassName)}
      >
        {label}
        <span className={cn("flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs tabular-nums", badgeClassName)}>
          {total}
        </span>
      </button>

      {open && (
        <div
          id={panelId}
          className={cn(
            "animate-drop absolute right-0 top-full z-40 mt-3 w-[min(20rem,calc(100vw-2rem))] p-4 shadow-2xl",
            panelClassName,
          )}
        >
          <p className="text-xs font-semibold uppercase tracking-widest opacity-60">Scoreboard</p>
          <ul className="mt-3 space-y-2">
            {row("X")}
            <li className={cn("flex items-center gap-3 rounded-xl px-3 py-2", rowClassName)}>
              <span className="flex h-8 w-8 items-center justify-center text-xl">🤝</span>
              <span className="flex-1 text-sm font-semibold">Draws</span>
              <span className="text-2xl font-bold tabular-nums">{scores.draws}</span>
            </li>
            {row("O")}
          </ul>
          <div className="mt-3 flex items-center justify-between text-xs opacity-70">
            <span>Click a name to rename it.</span>
            <button
              type="button"
              onClick={game.resetAll}
              className="rounded-full px-2 py-1 font-semibold underline underline-offset-4 hover:opacity-100"
            >
              Reset all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
