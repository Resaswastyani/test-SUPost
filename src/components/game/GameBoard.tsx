import { cn } from "@/lib/cn";
import type { Cell, Line, Player } from "@/lib/game";
import type { Game } from "@/lib/useGame";
import { Mark } from "./Mark";

export type CellView = {
  index: number;
  cell: Cell;
  playable: boolean;
  winning: boolean;
  over: boolean;
};

type Props = {
  game: Game;
  /** Sets the --gap variable, e.g. "[--gap:10px] sm:[--gap:14px]". */
  gapClassName?: string;
  className?: string;
  cellClassName: (view: CellView) => string;
  /** Classes for the winning strike line (its colour comes from `currentColor`). */
  strikeClassName?: string;
  strikeWidth?: number;
};

/**
 * The 3×3 grid, unstyled apart from layout. Each design option passes its own
 * cell classes. The grid's padding is half its gap, so the cell centres sit at
 * exactly 1/6, 1/2 and 5/6 of the box and the strike line lines up with them.
 */
export function GameBoard({
  game,
  gapClassName = "[--gap:12px]",
  className,
  cellClassName,
  strikeClassName,
  strikeWidth = 2.4,
}: Props) {
  const { board, outcome, theme, nameOf, play } = game;
  const over = outcome.status !== "playing";
  const winLine = outcome.status === "won" ? outcome.line : null;
  const next = outcome.status === "playing" ? outcome.next : null;

  return (
    <div
      role="group"
      aria-label="Tic-tac-toe board"
      className={cn(
        // Fixed equal rows: without grid-rows-3 a row holding a piece grows and the others shrink.
        "relative grid aspect-square grid-cols-3 grid-rows-3 gap-(--gap) p-[calc(var(--gap)/2)]",
        gapClassName,
        className,
      )}
    >
      {board.map((cell, index) => {
        const winning = winLine?.includes(index) ?? false;
        const playable = cell === null && !over;
        return (
          <button
            key={index}
            type="button"
            onClick={() => play(index)}
            disabled={!playable}
            aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}: ${
              cell ? nameOf(cell) : "empty"
            }`}
            className={cn(
              // @container lets an emoji piece size itself from the cell width (cqw).
              "@container group relative flex items-center justify-center overflow-hidden outline-none",
              playable ? "cursor-pointer" : "cursor-default",
              cellClassName({ index, cell, playable, winning, over }),
            )}
          >
            {cell ? (
              <Mark player={cell} theme={theme} />
            ) : (
              next && (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover:opacity-30 group-focus-visible:opacity-30">
                  <Mark player={next} theme={theme} animate={false} />
                </span>
              )
            )}
          </button>
        );
      })}

      {winLine && outcome.status === "won" && (
        <StrikeLine
          line={winLine}
          winner={outcome.winner}
          className={strikeClassName}
          width={strikeWidth}
        />
      )}
    </div>
  );
}

function StrikeLine({
  line,
  winner,
  className,
  width,
}: {
  line: Line;
  winner: Player;
  className?: string;
  width: number;
}) {
  const centre = (index: number) => ({
    x: (index % 3) * (100 / 3) + 100 / 6,
    y: Math.floor(index / 3) * (100 / 3) + 100 / 6,
  });
  const start = centre(line[0]);
  const end = centre(line[2]);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.hypot(dx, dy);
  const ox = (dx / length) * 9;
  const oy = (dy / length) * 9;

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
        winner === "X" ? "text-(--mark-x)" : "text-(--mark-o)",
        className,
      )}
    >
      <line
        x1={start.x - ox}
        y1={start.y - oy}
        x2={end.x + ox}
        y2={end.y + oy}
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        pathLength={1}
        className="draw draw-strike"
      />
    </svg>
  );
}
