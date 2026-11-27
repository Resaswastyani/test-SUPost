export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[];
export type Line = readonly [number, number, number];

export type Outcome =
  | { status: "playing"; next: Player }
  | { status: "won"; winner: Player; line: Line }
  | { status: "draw" };

export type Scores = { X: number; O: number; draws: number };

/** Every row, column and diagonal that wins the game. */
export const WIN_LINES: readonly Line[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const emptyBoard = (): Board => Array<Cell>(9).fill(null);

export const other = (player: Player): Player => (player === "X" ? "O" : "X");

/**
 * Works out the state of a board. `starter` is whoever moved first this
 * round, so the next player can be derived from the number of marks placed.
 */
export function getOutcome(board: Board, starter: Player): Outcome {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return { status: "won", winner: mark, line };
    }
  }

  const placed = board.filter(Boolean).length;
  if (placed === board.length) return { status: "draw" };

  return { status: "playing", next: placed % 2 === 0 ? starter : other(starter) };
}
