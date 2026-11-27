import { cn } from "@/lib/cn";
import type { Player } from "@/lib/game";
import type { Theme } from "@/lib/themes";

type Size = "cell" | "md" | "sm";

const SVG_SIZE: Record<Size, string> = {
  cell: "h-[58%] w-[58%]",
  md: "h-7 w-7",
  sm: "h-5 w-5",
};

const EMOJI_SIZE: Record<Size, string> = {
  cell: "text-[clamp(2.5rem,15vw,4.5rem)]",
  md: "text-[1.75rem]",
  sm: "text-xl",
};

type Props = {
  player: Player;
  theme: Theme;
  size?: Size;
  /** Play the draw-in / pop animation when the mark appears. */
  animate?: boolean;
};

/** A player's piece: a hand-drawn style X / O, or the theme's emoji. */
export function Mark({ player, theme, size = "cell", animate = true }: Props) {
  const piece = theme.pieces[player];

  if (piece.emoji) {
    return (
      <span
        aria-hidden
        className={cn(
          "inline-block select-none leading-none",
          EMOJI_SIZE[size],
          animate && "animate-pop",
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
      strokeWidth={size === "cell" ? 11 : 14}
      className={cn(
        "glow overflow-visible",
        SVG_SIZE[size],
        player === "X" ? "text-px" : "text-po",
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
