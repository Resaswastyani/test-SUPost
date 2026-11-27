import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Game } from "@/lib/useGame";
import { Mark } from "./Mark";
import { Dial } from "./Dial";
import { FloatingPieces, type Spot } from "./FloatingPieces";
import { GameBoard } from "./GameBoard";
import { ScorePopover } from "./ScorePopover";

export const DISPLAY = "font-(family-name:--font-anton) font-normal uppercase";

const SPOTS: Spot[] = [
  { top: "12%", left: "-2%", size: 8, rotate: -24, player: "X", blur: 1 },
  { top: "20%", left: "13%", size: 4, rotate: 16, player: "O", desktopOnly: true },
  { top: "9%", left: "80%", size: 6.5, rotate: 18, player: "O" },
  { top: "58%", left: "29%", size: 4, rotate: -12, player: "X", desktopOnly: true, delay: 1.2 },
  { top: "47%", left: "66%", size: 6, rotate: 10, player: "O", desktopOnly: true, delay: 0.6 },
  { top: "80%", left: "55%", size: 7.5, rotate: -16, player: "X", blur: 3, desktopOnly: true, delay: 2 },
  { top: "36%", left: "90%", size: 4.5, rotate: 28, player: "X", blur: 2, delay: 1.6 },
];

type NavLink = { href: string; label: string };

const DEFAULT_LINKS: NavLink[] = [
  { href: "#themes", label: "Themes" },
  { href: "#how", label: "How to play" },
];

/** The full-bleed hero: giant word, board in the middle, status bottom-left, dial bottom-right. */
export function Hero({
  game,
  footer,
  links = DEFAULT_LINKS,
}: {
  game: Game;
  /** Optional strip pinned to the bottom of the hero (e.g. the record shelf). */
  footer?: ReactNode;
  links?: NavLink[];
}) {
  const { theme, outcome, scores, round, starter, nameOf } = game;
  const { palette } = theme;
  const word = theme.name.replace(/\s/g, "").toUpperCase();

  const headline =
    outcome.status === "playing"
      ? `${nameOf(outcome.next)}'s turn`
      : outcome.status === "won"
        ? `${nameOf(outcome.winner)} wins`
        : "It's a draw";
  const description =
    outcome.status === "playing"
      ? `Round ${round}. ${nameOf(starter)} went first. Three in a row takes the round.`
      : outcome.status === "won"
        ? "Three in a row. Hit New game for the rematch, the other side goes first."
        : "Nobody blinked. Hit New game and go again.";

  return (
    <section
      className={cn("relative isolate overflow-hidden lg:h-dvh", footer ? "lg:min-h-[760px]" : "lg:min-h-[600px]")}
      style={{ ["--foot" as string]: footer ? "13.5rem" : "0rem" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 42%, rgba(255,255,255,0.16), transparent 70%), radial-gradient(ellipse 120% 80% at 50% 120%, ${palette.deep}, transparent 60%)`,
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[calc(4.4rem+env(safe-area-inset-top))] -z-10 flex justify-center sm:top-[calc(4.8rem+env(safe-area-inset-top))] lg:top-[calc(50%-var(--foot)/2)] lg:-translate-y-[54%]"
      >
        <span
          key={theme.id}
          className={cn(
            DISPLAY,
            "animate-word leading-[0.82] tracking-[-0.01em] text-(length:--w-sm) lg:text-(length:--w-lg)",
          )}
          style={
            {
              color: palette.word,
              "--w-sm": `${150 / word.length}vw`,
              "--w-lg": `min(${108 / word.length}vw, 54vh)`,
            } as CSSProperties
          }
        >
          {word}
        </span>
      </div>

      <FloatingPieces theme={theme} spots={SPOTS} className="-z-10" />

      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 lg:px-10 lg:py-6">
        <a href="#top" className={cn(DISPLAY, "text-[1.6rem] leading-none tracking-tight")}>
          Tic·Tac·Toe
        </a>
        <nav className="flex items-center gap-6 text-sm font-medium">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hidden opacity-90 hover:opacity-100 sm:block">
              {link.label}
            </a>
          ))}
          <ScorePopover
            game={game}
            buttonClassName="rounded-full border-2 border-current px-4 py-1.5 font-semibold"
            badgeClassName="bg-(--ink) text-(--bg)"
            panelClassName="rounded-2xl bg-[#fbf3e4] text-[#121212]"
            rowClassName="bg-black/[0.06]"
          />
        </nav>
      </header>

      <div className="relative flex flex-col items-center px-5 pb-[max(3rem,env(safe-area-inset-bottom))] pt-[calc(8.75rem+env(safe-area-inset-top))] sm:px-8 sm:pt-[calc(11rem+env(safe-area-inset-top))] lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-(--foot) lg:block lg:p-0">
        <div className="w-[min(86vw,26rem)] lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[min(56vh,30rem)] lg:-translate-x-1/2 lg:-translate-y-[50%]">
          <GameBoard
            game={game}
            gapClassName="[--gap:10px] sm:[--gap:14px]"
            strikeWidth={2.2}
            cellClassName={({ playable, winning, over }) =>
              cn(
                "rounded-[18px] border backdrop-blur-md transition-[background-color,border-color,opacity,transform] duration-200",
                "border-white/40 bg-white/[0.2] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_22px_36px_-18px_rgba(0,0,0,0.45)]",
                playable && "hover:bg-white/[0.26] active:scale-95",
                winning && "scale-[1.04] border-white/80 bg-white/[0.38]",
                over && !winning && "opacity-40",
                "focus-visible:ring-4 focus-visible:ring-white/70",
              )
            }
          />
        </div>

        <div className="mt-9 max-w-sm text-center lg:absolute lg:bottom-10 lg:left-10 lg:mt-0 lg:text-left">
          <h1
            key={headline}
            className={cn(DISPLAY, "animate-rise flex items-center justify-center gap-3 text-[2.75rem] leading-[0.9] lg:justify-start lg:text-[clamp(2.6rem,7.5vh,3.75rem)]")}
          >
            {outcome.status !== "draw" && (
              <span className="text-[0.7em]">
                <Mark
                  player={outcome.status === "playing" ? outcome.next : outcome.winner}
                  theme={theme}
                  size="em"
                  animate={false}
                />
              </span>
            )}
            <span className="min-w-0 break-words">{headline}</span>
          </h1>
          <p className="mt-3 text-[15px] leading-snug opacity-85">{description}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">
            <div role="group" aria-label="Scoreboard" className="flex items-stretch">
              <ScoreItem
                value={scores.X}
                label={`${nameOf("X")} wins`}
                icon={<Mark player="X" theme={theme} size="em" animate={false} />}
              />
              <ScoreItem value={scores.draws} label="Draws" icon={<span aria-hidden>🤝</span>} divider />
              <ScoreItem
                value={scores.O}
                label={`${nameOf("O")} wins`}
                icon={<Mark player="O" theme={theme} size="em" animate={false} />}
                divider
              />
            </div>
            <button
              type="button"
              onClick={game.newGame}
              className={cn(
                "rounded-full px-6 py-3.5 text-sm font-semibold outline-none transition hover:scale-[1.03] active:scale-95 focus-visible:ring-4 focus-visible:ring-white/50",
                outcome.status !== "playing" && "animate-nudge",
              )}
              style={{ background: palette.ink, color: palette.bg }}
            >
              New game
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center px-16 lg:absolute lg:bottom-8 lg:right-6 lg:mt-0">
          <Dial
            value={theme.id}
            onChange={game.setThemeId}
            size={84}
            labelClassName={cn(DISPLAY, "text-[13px] tracking-normal")}
          />
          <span className="mt-1 text-[11px] font-semibold uppercase tracking-widest opacity-60 lg:hidden">
            Turn to change pieces
          </span>
        </div>
      </div>

      {footer && <div className="relative lg:absolute lg:inset-x-0 lg:bottom-0">{footer}</div>}
    </section>
  );
}

/** One labelled count in the hero scoreboard: big number, piece and label under it. */
function ScoreItem({
  value,
  label,
  icon,
  divider,
}: {
  value: number;
  label: string;
  icon: ReactNode;
  divider?: boolean;
}) {
  return (
    <div
      aria-label={`${label}: ${value}`}
      className={cn("flex flex-col items-center px-3.5 leading-none first:pl-0 lg:items-start", divider && "border-l border-current/25")}
    >
      <span key={value} className={cn(DISPLAY, "animate-pop text-[2.4rem] tabular-nums")}>
        {value}
      </span>
      <span className="mt-1.5 flex max-w-[6.5rem] items-center gap-1 text-[10px] font-semibold uppercase tracking-wider opacity-80">
        <span className="shrink-0 text-[13px] leading-none">{icon}</span>
        <span className="truncate">{label}</span>
      </span>
    </div>
  );
}
