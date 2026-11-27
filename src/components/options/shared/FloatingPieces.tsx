import { cn } from "@/lib/cn";
import type { Player } from "@/lib/game";
import type { Theme } from "@/lib/themes";
import { Mark } from "../../Mark";

export type Spot = {
  top: string;
  left: string;
  /** Font size in rem; pieces scale with it. */
  size: number;
  rotate: number;
  /** Depth-of-field blur in px. */
  blur?: number;
  delay?: number;
  player: Player;
  /** Only show from the md breakpoint up. */
  desktopOnly?: boolean;
};

/** Theme pieces scattered around the hero, drifting slowly like props in a product shot. */
export function FloatingPieces({ theme, spots, className }: { theme: Theme; spots: Spot[]; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {spots.map((spot, i) => (
        <span
          key={`${theme.id}-${i}`}
          className={cn("absolute", spot.desktopOnly && "hidden md:block")}
          style={{
            top: spot.top,
            left: spot.left,
            fontSize: `${spot.size}rem`,
            filter: spot.blur ? `blur(${spot.blur}px)` : undefined,
          }}
        >
          <span
            className="animate-float block"
            style={{ animationDelay: `${spot.delay ?? 0}s`, ["--r" as string]: `${spot.rotate}deg` }}
          >
            <span className="animate-pop block drop-shadow-[0_18px_22px_rgba(0,0,0,0.28)]">
              <Mark player={spot.player} theme={theme} size="em" animate={false} />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
