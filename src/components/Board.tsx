import { cn } from "@/lib/cn";
import type { Board as BoardState, Line, Outcome, Player } from "@/lib/game";
import type { Theme } from "@/lib/themes";
import { Mark } from "./Mark";

type Props = {
  board: BoardState;
  outcome: Outcome;
  theme: Theme;
  nameOf: (player: Player) => string;
  onPlay: (index: number) => void;
};

export function Board({ board, outcome, theme, nameOf, onPlay }: Props) {
  const over = outcome.status !== "playing";
  const winLine = outcome.status === "won" ? outcome.line : null;
  const winner = outcome.status === "won" ? outcome.winner : null;
  const next = outcome.status === "playing" ? outcome.next : null;

  return (
    // Padding is half the gap, so cell centres sit exactly at 1/6, 1/2 and 5/6
    // of the box and the strike-through overlay lines up with them.
    <div
      role="group"
      aria-label="Tic-tac-toe board"
      className="relative mx-auto grid w-full max-w-[26rem] grid-cols-3 gap-3 p-1.5 sm:gap-4 sm:p-2"
    >
      {board.map((cell, index) => {
        const isWinning = winLine?.includes(index) ?? false;
        const playable = cell === null && !over;
        const row = Math.floor(index / 3) + 1;
        const column = (index % 3) + 1;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onPlay(index)}
            disabled={!playable}
            aria-label={`Row ${row}, column ${column}: ${cell ? nameOf(cell) : "empty"}`}
            className={cn(
              "group relative flex aspect-square items-center justify-center rounded-2xl border outline-none",
              "transition-[background-color,border-color,opacity,transform,box-shadow] duration-200",
              "focus-visible:ring-2 focus-visible:ring-white/70",
              playable
                ? "cursor-pointer border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08] active:scale-95"
                : "cursor-default border-white/10 bg-white/[0.06]",
              isWinning &&
                (winner === "X"
                  ? "border-px/70 bg-px/15 shadow-[0_0_36px_-6px_var(--color-px)]"
                  : "border-po/70 bg-po/15 shadow-[0_0_36px_-6px_var(--color-po)]"),
              isWinning && "animate-win",
              over && !isWinning && "opacity-40",
            )}
          >
            {cell ? (
              <Mark player={cell} theme={theme} />
            ) : (
              next && (
                // Faint preview of the piece that would land here.
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover:opacity-25 group-focus-visible:opacity-25">
                  <Mark player={next} theme={theme} animate={false} />
                </span>
              )
            )}
          </button>
        );
      })}

      {winLine && winner && <StrikeLine line={winLine} winner={winner} />}
    </div>
  );
}

/** Animated line drawn through the three winning cells. */
function StrikeLine({ line, winner }: { line: Line; winner: Player }) {
  const centre = (index: number) => ({
    x: (index % 3) * (100 / 3) + 100 / 6,
    y: Math.floor(index / 3) * (100 / 3) + 100 / 6,
  });
  const start = centre(line[0]);
  const end = centre(line[2]);

  // Extend the line a little past the outer cell centres.
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.hypot(dx, dy);
  const overshoot = 9;
  const ox = (dx / length) * overshoot;
  const oy = (dy / length) * overshoot;

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={cn(
        "glow pointer-events-none absolute inset-0 h-full w-full overflow-visible",
        winner === "X" ? "text-px" : "text-po",
      )}
    >
      <line
        x1={start.x - ox}
        y1={start.y - oy}
        x2={end.x + ox}
        y2={end.y + oy}
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        pathLength={1}
        className="draw draw-strike"
      />
    </svg>
  );
}
