"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { getTheme, THEMES, type Theme } from "@/lib/themes";
import { useGame } from "@/lib/useGame";
import { Mark } from "../../Mark";
import { GameBoard } from "../shared/GameBoard";
import { PacketFace, PacketModal } from "../shared/Packet";
import { ScorePopover } from "../shared/ScorePopover";
import { Toast } from "../shared/Toast";

const INK = "#1f4a33";
const CREAM = "#fff4d6";
const TOMATO = "#e2412f";
const DISPLAY = "font-(family-name:--font-lilita) font-normal";

type Scatter = { theme: string; left: string; top: string; width: number; rotate: number };

// Packets around the edges of the hero on large screens; the centre stays clear.
const SCATTER: Scatter[] = [
  { theme: "classic", left: "1%", top: "6%", width: 8, rotate: -7 },
  { theme: "space", left: "13%", top: "-4%", width: 8.5, rotate: 5 },
  { theme: "pets", left: "-1.5%", top: "34%", width: 9, rotate: 9 },
  { theme: "snacks", left: "11%", top: "46%", width: 8, rotate: -9 },
  { theme: "elements", left: "0%", top: "74%", width: 9, rotate: 6 },
  { theme: "classic", left: "14%", top: "84%", width: 8, rotate: -4 },
  { theme: "snacks", left: "77%", top: "-5%", width: 8.5, rotate: -6 },
  { theme: "elements", left: "89%", top: "6%", width: 8.5, rotate: 8 },
  { theme: "space", left: "79%", top: "29%", width: 9.5, rotate: -5 },
  { theme: "pets", left: "91%", top: "43%", width: 8, rotate: 10 },
  { theme: "classic", left: "78%", top: "64%", width: 9, rotate: 7 },
  { theme: "space", left: "90%", top: "79%", width: 8.5, rotate: -8 },
  { theme: "pets", left: "25%", top: "91%", width: 7.5, rotate: -6 },
  { theme: "elements", left: "67%", top: "92%", width: 7.5, rotate: 5 },
];

export default function GardenGame() {
  const game = useGame();
  const [openTheme, setOpenTheme] = useState<Theme | null>(null);
  const { theme, outcome, celebration, round, starter, nameOf } = game;

  const vars = {
    color: INK,
    background: "radial-gradient(ellipse 80% 70% at 50% 45%, #ffd84a 0%, #fcc22e 55%, #f6a823 100%)",
    "--mark-x": INK,
    "--mark-o": TOMATO,
    "--mark-glow": "none",
  } as CSSProperties;

  const status =
    outcome.status === "playing"
      ? `${nameOf(outcome.next)}'s turn`
      : outcome.status === "won"
        ? `${nameOf(outcome.winner)} wins!`
        : "It's a draw!";

  return (
    <div className="relative isolate min-h-dvh overflow-hidden font-(family-name:--font-inter) lg:h-dvh lg:min-h-[760px]" style={vars}>
      {/* Scattered packets (large screens) */}
      <div className="absolute inset-0 -z-10 hidden lg:block">
        {SCATTER.map((spot, i) => (
          <PacketButton
            key={i}
            theme={getTheme(spot.theme)}
            onOpen={setOpenTheme}
            className="absolute"
            style={{
              left: spot.left,
              top: spot.top,
              width: `${spot.width}rem`,
              fontSize: `${spot.width * 0.22}rem`,
              ["--r" as string]: `${spot.rotate}deg`,
              animationDelay: `${(i % 5) * 0.7}s`,
            }}
          />
        ))}
      </div>

      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4 sm:p-5">
        <a
          href="#"
          className={cn(DISPLAY, "rounded-full px-4 py-1.5 text-lg shadow-[0_4px_14px_rgba(120,60,0,0.25)]")}
          style={{ background: CREAM }}
        >
          Tic·Tac·Toe
        </a>
        <ScorePopover
          game={game}
          buttonClassName="rounded-full bg-[#1f4a33] px-4 py-2 text-sm font-semibold text-[#fff4d6] shadow-[0_4px_14px_rgba(31,74,51,0.35)]"
          badgeClassName="bg-[#f7c32e] text-[#1f4a33]"
          panelClassName="rounded-2xl bg-[#fff4d6] text-[#1f4a33]"
          rowClassName="bg-[#1f4a33]/[0.07]"
        />
      </header>

      <main className="relative flex flex-col items-center px-5 pb-10 pt-24 text-center lg:h-full lg:justify-center lg:pb-6 lg:pt-14">
        <h1 className={cn(DISPLAY, "text-[clamp(2.6rem,7vw,4.6rem)] uppercase leading-[0.92]")}>
          Three in a row
          <br />
          <span className="inline-flex items-center gap-[0.18em]">
            takes it
            <button
              type="button"
              key={theme.id}
              onClick={() => setOpenTheme(theme)}
              aria-label={`Open the ${theme.name} pack`}
              className="animate-pop inline-block w-[0.68em] -rotate-6 align-middle outline-none transition hover:rotate-0 focus-visible:ring-4 focus-visible:ring-[#1f4a33]/30"
            >
              <PacketFace theme={theme} fontClassName={DISPLAY} className="text-[0.15em] shadow-md" />
            </button>
          </span>
        </h1>
        <p className="mt-3 max-w-sm text-[15px] leading-snug opacity-80">
          Two players, one board. Pick a packet to change your pieces.
        </p>

        <div className="mt-6 w-[min(88vw,25rem)] lg:w-[min(44vh,25rem)]">
          <GameBoard
            game={game}
            gapClassName="[--gap:10px] sm:[--gap:12px]"
            strikeWidth={2.4}
            strikeClassName="opacity-90"
            cellClassName={({ playable, winning, over }) =>
              cn(
                "rounded-2xl bg-[#fff4d6] transition-[transform,background-color,opacity,box-shadow] duration-200",
                "shadow-[0_6px_0_rgba(31,74,51,0.16),0_16px_24px_-14px_rgba(120,60,0,0.45)]",
                playable && "hover:-translate-y-0.5 hover:shadow-[0_8px_0_rgba(31,74,51,0.18),0_20px_28px_-14px_rgba(120,60,0,0.5)] active:translate-y-0.5",
                winning && "bg-[#1f4a33] [--mark-o:#ffd84a] [--mark-x:#fff4d6]",
                over && !winning && "opacity-55",
                "focus-visible:ring-4 focus-visible:ring-[#1f4a33]/40",
              )
            }
          />
        </div>

        <div aria-live="polite" className="mt-6 min-h-[4.25rem]">
          <p key={status} className={cn(DISPLAY, "animate-rise flex items-center justify-center gap-2 text-[1.9rem] leading-none")}>
            {outcome.status !== "draw" ? (
              <span className="text-[0.9em]">
                <Mark player={outcome.status === "playing" ? outcome.next : outcome.winner} theme={theme} size="em" animate={false} />
              </span>
            ) : (
              <span aria-hidden>🤝</span>
            )}
            {status}
          </p>
          <p className="mt-1.5 text-sm opacity-75">
            {outcome.status === "playing"
              ? `Round ${round} · ${nameOf(starter)} went first`
              : "Hit New game for a rematch"}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={game.newGame}
            className={cn(
              "rounded-full px-6 py-3 text-sm font-semibold text-[#fff4d6] shadow-[0_6px_16px_rgba(31,74,51,0.35)] outline-none transition hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-4 focus-visible:ring-[#1f4a33]/30",
              outcome.status !== "playing" && "animate-nudge",
            )}
            style={{ background: INK }}
          >
            New game
          </button>
          <button
            type="button"
            onClick={game.resetAll}
            className="rounded-full border-2 border-[#1f4a33] bg-[#fff4d6] px-5 py-2.5 text-sm font-semibold outline-none transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#1f4a33]/30"
          >
            Reset all
          </button>
        </div>

        {/* Packet strip (phones and tablets) */}
        <section className="mt-12 w-screen lg:hidden" aria-label="Packets">
          <h2 className={cn(DISPLAY, "text-2xl uppercase")}>Pick a packet</h2>
          <div className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.25rem,calc(50vw-14rem))] pb-8 pt-2">
            {THEMES.map((option, i) => (
              <PacketButton
                key={option.id}
                theme={option}
                onOpen={setOpenTheme}
                selected={option.id === theme.id}
                className="shrink-0 snap-center"
                style={{ width: "7.5rem", fontSize: "1.65rem", ["--r" as string]: `${i % 2 ? 4 : -4}deg` }}
              />
            ))}
          </div>
        </section>

        <p className="mt-2 text-xs opacity-60 lg:absolute lg:bottom-4 lg:mt-0">
          Scores stay on this device · Press N for a new game
        </p>
      </main>

      {openTheme && (
        <PacketModal theme={openTheme} game={game} onClose={() => setOpenTheme(null)} fontClassName={DISPLAY} ink={INK} />
      )}

      {celebration && (
        <Toast toastKey={celebration.key} onDone={game.dismissCelebration} className="bg-[#1f4a33] text-[#fff4d6]">
          <span className="text-lg" style={{ ["--mark-x" as string]: CREAM, ["--mark-o" as string]: "#ffd84a" }}>
            {celebration.result === "draw" ? "🤝" : <Mark player={celebration.result} theme={theme} size="em" animate={false} />}
          </span>
          {celebration.result === "draw"
            ? `Round ${celebration.round} is a draw`
            : `${nameOf(celebration.result)} wins round ${celebration.round}`}
        </Toast>
      )}
    </div>
  );
}

function PacketButton({
  theme,
  onOpen,
  className,
  style,
  selected,
}: {
  theme: Theme;
  onOpen: (theme: Theme) => void;
  className?: string;
  style?: CSSProperties;
  selected?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(theme)}
      aria-label={`Open the ${theme.name} pack`}
      className={cn(
        "animate-float group outline-none [animation-duration:9s]",
        className,
      )}
      style={style}
    >
      <PacketFace
        theme={theme}
        fontClassName={DISPLAY}
        className={cn(
          "shadow-[0_18px_30px_-12px_rgba(120,60,0,0.55)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-[1.06] group-focus-visible:ring-4 group-focus-visible:ring-[#1f4a33]/40",
          selected && "ring-4 ring-[#1f4a33]",
        )}
      />
    </button>
  );
}

