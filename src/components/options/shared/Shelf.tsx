import { cn } from "@/lib/cn";
import { getTheme } from "@/lib/themes";
import type { Match } from "@/lib/useGame";

type Props = {
  history: Match[];
  className?: string;
  /** Font class for the spine labels. */
  fontClassName?: string;
  /** Text under the shelf, left and right. */
  footLeft?: string;
  footRight?: string;
};

const FILLER_COLOURS = [
  "#2f2a26", "#7a5c3e", "#c9b79c", "#3d5a6c", "#8c2f2b", "#d9cbb3", "#1e1c1a", "#b5793a",
  "#4f6b4a", "#e6dccb", "#6b4a6f", "#a8a29a", "#25384a", "#c44d34", "#ede4d3", "#5d4636",
  "#2d4f5c", "#8f8a7e", "#d4a23c", "#3b3631", "#9c6b4e", "#c7c1b6", "#41546a", "#efe7da",
];
const FILLER_LABELS = ["Side A", "B-Side", "Unplayed", "Vol. 2", "Rematch", "Tic Tac", "Toe", "Free slot"];

/** Cheap deterministic number from an index, so the shelf looks the same every render. */
const hash = (n: number) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const isLight = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return r * 0.299 + g * 0.587 + b * 0.114 > 150;
};

/**
 * A record shelf. Every finished game becomes a spine in its theme's colour,
 * newest on the left; the rest of the shelf is filled with blank spines.
 */
export function Shelf({ history, className, fontClassName, footLeft, footRight }: Props) {
  const matches = [...history].reverse();
  const fillers = Math.max(0, 72 - matches.length);

  return (
    <div className={cn("relative w-full", className)}>
      <div className="no-scrollbar flex h-[clamp(8.5rem,20vh,11rem)] items-end gap-[2px] overflow-x-auto overflow-y-visible px-2 pt-6 lg:overflow-x-hidden">
        {matches.map((match) => {
          const theme = getTheme(match.themeId);
          const label =
            match.result === "draw"
              ? `R${match.round} · Draw`
              : `R${match.round} · ${theme.pieces[match.result].name} wins`;
          const width = 20 + Math.round(hash(match.id % 997) * 10);
          return (
            <div
              key={match.id}
              tabIndex={0}
              aria-label={`Round ${match.round}: ${match.result === "draw" ? "draw" : `${theme.pieces[match.result].name} won`}, ${theme.name} theme`}
              className="group relative flex h-full shrink-0 cursor-default outline-none"
              style={{ width }}
            >
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-[3px] bg-white px-1 text-[9px] font-bold leading-[14px] text-black">
                R{match.round}
              </span>
              <span
                className={cn(
                  "spine flex w-full items-center justify-center overflow-hidden rounded-t-[2px] text-[10px] uppercase tracking-wide transition-transform duration-200 group-hover:-translate-y-3 group-focus-visible:-translate-y-3",
                  fontClassName,
                )}
                style={{
                  height: "100%",
                  background: `linear-gradient(90deg, ${theme.palette.deep}, ${theme.palette.bg} 30%, ${theme.palette.bg} 70%, ${theme.palette.deep})`,
                  color: theme.palette.ink,
                }}
              >
                <span className="vertical-text truncate py-2">{label}</span>
              </span>
              <span className="pointer-events-none absolute left-full top-1 z-10 ml-1 hidden whitespace-nowrap rounded-md bg-black/85 px-2 py-1 text-[11px] text-white group-hover:block group-focus-visible:block">
                {label} · {theme.name}
              </span>
            </div>
          );
        })}

        {Array.from({ length: fillers }, (_, i) => {
          const colour = FILLER_COLOURS[Math.floor(hash(i + 3) * FILLER_COLOURS.length)];
          const width = 14 + Math.round(hash(i + 101) * 16);
          const height = 82 + Math.round(hash(i + 211) * 18);
          const label = FILLER_LABELS[Math.floor(hash(i + 307) * FILLER_LABELS.length)];
          return (
            <div
              key={`filler-${i}`}
              aria-hidden
              className={cn(
                "spine flex shrink-0 items-center justify-center overflow-hidden rounded-t-[2px] text-[9px] uppercase tracking-wide opacity-90",
                fontClassName,
              )}
              style={{
                width,
                height: `${height}%`,
                background: colour,
                color: isLight(colour) ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.6)",
              }}
            >
              {width > 20 && <span className="vertical-text truncate py-2">{label}</span>}
            </div>
          );
        })}
      </div>

      <div className="h-3 bg-gradient-to-b from-[#7a4a22] to-[#4a2a10] shadow-[0_6px_14px_rgba(0,0,0,0.5)]" />
      {(footLeft || footRight) && (
        <div className={cn("flex items-center justify-between gap-4 bg-[#2a1608] px-3 py-1.5 text-[10px] uppercase tracking-wider text-[#e9d9bd]/80", fontClassName)}>
          <span className="truncate">{footLeft}</span>
          <span className="hidden truncate sm:block">{footRight}</span>
        </div>
      )}
    </div>
  );
}
