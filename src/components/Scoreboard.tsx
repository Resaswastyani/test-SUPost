import { cn } from "@/lib/cn";
import type { Player, Scores } from "@/lib/game";
import type { Theme } from "@/lib/themes";
import { Mark } from "./Mark";

type Props = {
  scores: Scores;
  names: Record<Player, string>;
  theme: Theme;
  /** Whose turn it is, if a game is in progress. */
  active: Player | null;
  onRename: (player: Player, name: string) => void;
};

export const MAX_NAME_LENGTH = 16;

export function Scoreboard({ scores, names, theme, active, onRename }: Props) {
  const totalGames = scores.X + scores.O + scores.draws;

  return (
    <section aria-labelledby="scoreboard-title" className="card p-5">
      <div className="flex items-baseline justify-between">
        <h2 id="scoreboard-title" className="font-display text-xl font-semibold">
          Scoreboard
        </h2>
        <span className="text-xs text-white/50">
          {totalGames} {totalGames === 1 ? "game" : "games"} played
        </span>
      </div>

      <ul className="mt-4 space-y-2.5">
        <PlayerRow
          player="X"
          wins={scores.X}
          name={names.X}
          theme={theme}
          active={active === "X"}
          onRename={onRename}
        />
        <li className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300/10 text-xl">
            🤝
          </span>
          <span className="flex-1 text-sm font-medium text-white/80">Draws</span>
          <Score value={scores.draws} className="text-amber-300" />
        </li>
        <PlayerRow
          player="O"
          wins={scores.O}
          name={names.O}
          theme={theme}
          active={active === "O"}
          onRename={onRename}
        />
      </ul>

      <p className="mt-3 text-xs text-white/40">Tip: click a name to rename a player.</p>
    </section>
  );
}

function PlayerRow({
  player,
  wins,
  name,
  theme,
  active,
  onRename,
}: {
  player: Player;
  wins: number;
  name: string;
  theme: Theme;
  active: boolean;
  onRename: (player: Player, name: string) => void;
}) {
  const accent = player === "X" ? "px" : "po";

  return (
    <li
      className={cn(
        "relative flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition-colors duration-300",
        active
          ? accent === "px"
            ? "border-px/50 bg-px/10"
            : "border-po/50 bg-po/10"
          : "border-white/[0.06] bg-white/[0.03]",
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
          accent === "px" ? "bg-px/10" : "bg-po/10",
        )}
      >
        <Mark player={player} theme={theme} size="md" animate={false} />
      </span>

      <div className="min-w-0 flex-1">
        <input
          value={name}
          placeholder={theme.pieces[player].name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => onRename(player, event.target.value)}
          aria-label={`Name for player ${player}`}
          spellCheck={false}
          className="w-full truncate rounded-md bg-transparent text-sm font-semibold text-white placeholder:text-white/80 outline-none transition hover:bg-white/5 focus:bg-white/10 focus:px-1.5"
        />
        <span
          className={cn(
            "text-[11px] font-medium uppercase tracking-wider",
            active ? (accent === "px" ? "text-px" : "text-po") : "text-white/40",
          )}
        >
          {active ? "● Your turn" : `${wins === 1 ? "win" : "wins"}`}
        </span>
      </div>

      <Score value={wins} className={accent === "px" ? "text-px" : "text-po"} />
    </li>
  );
}

function Score({ value, className }: { value: number; className: string }) {
  return (
    // Keyed on the value so the pop animation replays whenever it changes.
    <span
      key={value}
      className={cn("animate-pop font-display text-3xl font-semibold tabular-nums", className)}
    >
      {value}
    </span>
  );
}
