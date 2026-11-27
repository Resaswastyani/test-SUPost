"use client";

import { useEffect, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { THEMES, type Theme } from "@/lib/themes";
import { useGame, type Game } from "@/lib/useGame";
import { Mark } from "./Mark";
import { Toast } from "./Toast";
import { DISPLAY, Hero } from "./Hero";

export default function TicTacToe() {
  const game = useGame();
  const { theme, outcome, celebration } = game;
  const { palette } = theme;

  // Match the browser / installed-app status bar to the current theme colour.
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", palette.bg);
  }, [palette.bg]);

  const vars = {
    background: palette.bg,
    color: palette.ink,
    "--mark-x": palette.x,
    "--mark-o": palette.o,
    "--mark-glow": "none",
    "--ink": palette.ink,
    "--bg": palette.bg,
  } as CSSProperties;

  return (
    <div
      id="top"
      className="min-h-dvh font-(family-name:--font-archivo) transition-[background-color,color] duration-700"
      style={vars}
    >
      <Hero game={game} />
      <ThemeCards game={game} />

      {celebration && (
        <Toast
          toastKey={celebration.key}
          onDone={game.dismissCelebration}
          className="bg-[#fbf3e4] text-[#121212]"
        >
          <span className="text-xl" style={{ ["--mark-x" as string]: "#121212", ["--mark-o" as string]: "#e5322d" }}>
            {celebration.result === "draw" ? "🤝" : <Mark player={celebration.result} theme={theme} size="em" animate={false} />}
          </span>
          {celebration.result === "draw"
            ? `Round ${celebration.round} ends in a draw`
            : `${game.nameOf(celebration.result)} wins round ${celebration.round}`}
        </Toast>
      )}

      {outcome.status !== "playing" && <span className="sr-only">Game over</span>}
    </div>
  );
}

function ThemeCards({ game }: { game: Game }) {
  return (
    <section id="themes" className="bg-[#120c0b] text-[#fbf3e4]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className={cn(DISPLAY, "text-center text-[clamp(3rem,10vw,7rem)] leading-[0.9]")}>
          Pick your theme
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-[15px] text-[#fbf3e4]/70">
          Five sets of pieces. Your pick is saved for next time.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {THEMES.map((theme) => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              selected={theme.id === game.theme.id}
              onSelect={() => {
                game.setThemeId(theme.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          ))}
        </div>

        <div id="how" className="mt-24 grid gap-8 border-t border-white/10 pt-12 sm:grid-cols-3">
          {[
            { n: "01", title: "Take turns", body: "Two players share one screen and tap a square to place a piece." },
            { n: "02", title: "Three in a row", body: "Line up three across, down or diagonally to take the round." },
            { n: "03", title: "Keep score", body: "Wins and draws are counted and saved on this device. Press N for a new game." },
          ].map((step) => (
            <div key={step.n}>
              <span className={cn(DISPLAY, "text-sm text-[#fbf3e4]/50")}>{step.n}</span>
              <h3 className={cn(DISPLAY, "mt-1 text-3xl")}>{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#fbf3e4]/70">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm sm:flex-row sm:px-8">
          <span className={cn(DISPLAY, "text-xl")}>Tic·Tac·Toe</span>
          <span className="text-[#fbf3e4]/60">Two players · One screen · Built with Next.js</span>
        </div>
      </footer>
    </section>
  );
}

function ThemeCard({ theme, selected, onSelect }: { theme: Theme; selected: boolean; onSelect: () => void }) {
  const { palette } = theme;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "group relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl p-4 text-left outline-none transition duration-300 hover:-translate-y-1.5 focus-visible:ring-4 focus-visible:ring-[#fbf3e4]/70",
        selected && "ring-4 ring-[#fbf3e4]",
      )}
      style={
        {
          background: `radial-gradient(ellipse at 50% 70%, rgba(255,255,255,0.18), transparent 65%), ${palette.bg}`,
          color: palette.ink,
          "--mark-x": palette.x,
          "--mark-o": palette.o,
          "--mark-glow": "none",
        } as CSSProperties
      }
    >
      <span className={cn(DISPLAY, "text-[clamp(1.6rem,3vw,2.2rem)] leading-none")}>{theme.name}</span>
      <span className="mt-2 max-w-[12rem] text-xs leading-snug opacity-80">{theme.tagline}</span>
      <span className="relative mt-auto flex h-1/2 items-center justify-center text-[clamp(3.5rem,8vw,5rem)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
        <span className="-mr-3 -mt-8 -rotate-12 drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
          <Mark player="X" theme={theme} size="em" animate={false} />
        </span>
        <span className="mt-8 rotate-12 drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
          <Mark player="O" theme={theme} size="em" animate={false} />
        </span>
      </span>
      {selected && (
        <span className="absolute bottom-3 left-3 rounded-full bg-black/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          Playing
        </span>
      )}
    </button>
  );
}
