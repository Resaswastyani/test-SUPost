import { cn } from "@/lib/cn";
import type { Player } from "@/lib/game";
import type { Theme } from "@/lib/themes";

/** `em` sizes the piece from the parent's font-size, for custom layouts. */
type Size = "cell" | "md" | "sm" | "em";

const SVG_SIZE: Record<Size, string> = {
  cell: "h-[58%] w-[58%]",
  md: "h-7 w-7",
  sm: "h-5 w-5",
  em: "h-[0.9em] w-[0.9em]",
};

const EMOJI_SIZE: Record<Size, string> = {
  cell: "text-[clamp(2.25rem,13vw,4.5rem)]",
  md: "text-[1.75rem]",
  sm: "text-xl",
  em: "text-[1em]",
};

type Props = {
  player: Player;
  theme: Theme;
  size?: Size;
  /** Play the draw-in / pop animation when the mark appears. */
  animate?: boolean;
  className?: string;
};

/**
 * A player's piece: a pen-stroke X / O, or the theme's emoji. Colours come
 * from the `--mark-x` / `--mark-o` CSS variables so each design can set them.
 */
export function Mark({ player, theme, size = "cell", animate = true, className }: Props) {
  const piece = theme.pieces[player];

  if (piece.emoji) {
    return (
      <span
        aria-hidden
        className={cn(
          "inline-block select-none leading-none",
          EMOJI_SIZE[size],
          animate && "animate-pop",
          className,
        )}
      >
        {piece.emoji}
      </span>
    );
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth={size === "sm" || size === "md" ? 14 : 11}
      className={cn(
        "glow shrink-0 overflow-visible",
        SVG_SIZE[size],
        player === "X" ? "text-(--mark-x)" : "text-(--mark-o)",
        className,
      )}
    >
      {player === "X" ? (
        <>
          <line x1="18" y1="18" x2="82" y2="82" pathLength={1} className={cn(animate && "draw")} />
          <line
            x1="82"
            y1="18"
            x2="18"
            y2="82"
            pathLength={1}
            className={cn(animate && "draw draw-delay")}
          />
        </>
      ) : (
        <circle
          cx="50"
          cy="50"
          r="33"
          pathLength={1}
          transform="rotate(-90 50 50)"
          className={cn(animate && "draw")}
        />
      )}
    </svg>
  );
}
