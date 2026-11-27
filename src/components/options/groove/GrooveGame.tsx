"use client";

import { useEffect, useEffectEvent, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { THEMES } from "@/lib/themes";
import { useGame, type Game } from "@/lib/useGame";
import { Mark } from "../../Mark";
import { GameBoard } from "../shared/GameBoard";
import { ScorePopover } from "../shared/ScorePopover";
import { Shelf } from "../shared/Shelf";
import { Toast } from "../shared/Toast";

const PIXEL = "font-(family-name:--font-silkscreen) uppercase";
const TITLE = "font-(family-name:--font-pixelify) font-bold uppercase";

type Look = { bg: string; panel: "dark" | "light" };

// A spotlight per theme, like light falling on a record sleeve.
const LOOKS: Record<string, Look> = {
  classic: {
    bg: "radial-gradient(ellipse 55% 65% at 50% 36%, #dcc196 0%, #a8834f 35%, #4a3520 72%, #1f160d 100%)",
    panel: "dark",
  },
  space: {
    bg: "radial-gradient(ellipse 60% 70% at 55% 38%, #ffe6f2 0%, #f7a8cb 35%, #b07ad6 70%, #4e3291 100%)",
    panel: "light",
  },
  pets: {
    bg: "radial-gradient(ellipse 55% 65% at 50% 36%, #f6ead2 0%, #d2b07c 40%, #75532f 78%, #2e1f10 100%)",
    panel: "dark",
  },
  snacks: {
    bg: "radial-gradient(ellipse 55% 65% at 50% 36%, #ff5a42 0%, #e1170b 40%, #8a0905 78%, #330201 100%)",
    panel: "dark",
  },
  elements: {
    bg: "radial-gradient(ellipse 42% 58% at 50% 36%, #e8e0df 0%, #8d8584 30%, #1f1b1b 65%, #050505 100%)",
    panel: "dark",
  },
};

const COLS = ["A", "B", "C"];
const square = (index: number) => `${COLS[index % 3]}${Math.floor(index / 3) + 1}`;
const pad = (n: number) => String(n).padStart(2, "0");
const YEAR = new Date().getFullYear();

export default function GrooveGame() {
  const game = useGame();
  const { theme, celebration, round } = game;
  const look = LOOKS[theme.id] ?? LOOKS.classic;
  const themeIndex = THEMES.findIndex((t) => t.id === theme.id);
  const stepTheme = (delta: number) =>
    game.setThemeId(THEMES[(themeIndex + delta + THEMES.length) % THEMES.length].id);

  // ← → flip through themes, like flipping records on the shelf.
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, [role='slider']")) return;
    if (event.key === "ArrowLeft") stepTheme(-1);
    if (event.key === "ArrowRight") stepTheme(1);
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const vars = {
    "--mark-x": theme.palette.x,
    "--mark-o": theme.palette.o,
    "--mark-glow": "drop-shadow(0 2px 0 rgba(0,0,0,0.25))",
  } as CSSProperties;

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden font-(family-name:--font-silkscreen) text-[#f6eedf]" style={vars}>
      {/* Cross-fading spotlight backgrounds */}
      {THEMES.map((t) => (
        <div
          key={t.id}
          aria-hidden
          className="absolute inset-0 -z-10 transition-opacity duration-700"
          style={{ background: (LOOKS[t.id] ?? LOOKS.classic).bg, opacity: t.id === theme.id ? 1 : 0 }}
        />
      ))}

      <header className="relative z-30 flex items-center justify-between gap-3 px-4 py-3 text-[13px] [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
        <a href="#" className={cn(PIXEL, "text-base font-bold tracking-tight")}>
          Tic·Tac·Toe°
        </a>
        <div className="flex items-center gap-1.5 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <span className={cn(PIXEL, "hidden rounded-full bg-black/45 px-3 py-1 text-[12px] sm:block")}>Board</span>
          <ScorePopover
            game={game}
            label="Score"
            buttonClassName={cn(PIXEL, "rounded-full bg-black/45 px-3 py-1 text-[12px] [text-shadow:none]")}
            badgeClassName="bg-[#f6eedf] text-[#1a1410] h-4 min-w-4 text-[10px]"
            panelClassName="rounded-xl bg-[#17120f]/95 text-[#f6eedf] backdrop-blur"
            rowClassName="bg-white/[0.06]"
          />
        </div>
        <span className={cn(PIXEL, "hidden items-center gap-2 text-[12px] md:flex")}>
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff3b30]" />
          Round {pad(round)} · 2 players
        </span>
      </header>

      <Stage game={game} look={look} stepTheme={stepTheme} />

      <Shelf
        history={game.history}
        fontClassName={PIXEL}
        className="mt-auto"
        footLeft="Place a mark · ← → to flip themes · N for a new game"
        footRight="This season's matches · Scores are kept on this device"
      />

      {celebration && (
        <Toast toastKey={celebration.key} onDone={game.dismissCelebration} className={cn(PIXEL, "rounded-lg bg-[#f6eedf] text-[12px] text-[#1a1410]")}>
          ▸{" "}
          {celebration.result === "draw"
            ? `Round ${celebration.round} · draw`
            : `${game.nameOf(celebration.result)} wins round ${celebration.round}`}
        </Toast>
      )}
    </div>
  );
}

function Stage({ game, look, stepTheme }: { game: Game; look: Look; stepTheme: (delta: number) => void }) {
  const { theme, outcome, moves } = game;
  const playing = outcome.status === "playing";
  const spinning = playing && moves.length > 0;

  return (
    <main className="relative flex flex-1 flex-col items-center gap-6 px-4 pb-8 pt-2 lg:block lg:min-h-[34rem] lg:p-0">
      {/* Turntable: sleeve (the board), record and tone arm */}
      <div
        className="relative lg:absolute lg:left-1/2 lg:top-[45%] lg:-translate-x-[46%] lg:-translate-y-1/2"
        style={{ ["--s" as string]: "min(84vw, 23rem)" }}
      >
        <div className="relative h-(--s) w-(--s) lg:h-[min(44vh,26rem)] lg:w-[min(44vh,26rem)]">
          <div
            aria-hidden
            className={cn(
              "vinyl absolute left-[3%] top-[3%] h-[94%] w-[94%] rounded-full transition-transform duration-700 ease-out",
              "translate-x-[18%] sm:translate-x-[36%] lg:translate-x-[44%]",
            )}
            style={{ ["--label" as string]: theme.palette.bg }}
          >
            <div className={cn("absolute inset-0 rounded-full", spinning ? "animate-vinyl" : "animate-vinyl [animation-play-state:paused]")}>
              <span className="absolute left-1/2 top-[38%] h-[3%] w-[3%] -translate-x-1/2 rounded-full bg-black/60" />
            </div>
          </div>

          <ToneArm down={spinning} />

          <Sleeve game={game} />
        </div>
      </div>

      <LeftPanel game={game} light={look.panel === "light"} />
      <PlayerPanel game={game} stepTheme={stepTheme} />

      <div className={cn(PIXEL, "flex items-center gap-3 rounded-full bg-black/55 py-1.5 pl-4 pr-1.5 text-[11px] backdrop-blur lg:absolute lg:bottom-3 lg:left-1/2 lg:-translate-x-1/2")}>
        <span className="opacity-70">Theme</span>
        <span className={cn(TITLE, "min-w-[7.5rem] text-center text-2xl leading-none")}>{theme.name}</span>
        <span className="flex gap-1">
          <button type="button" onClick={() => stepTheme(-1)} aria-label="Previous theme" className="rounded-full bg-white/10 px-2 py-1 hover:bg-white/20">
            ‹
          </button>
          <button type="button" onClick={() => stepTheme(1)} aria-label="Next theme" className="rounded-full bg-white/10 px-2 py-1 hover:bg-white/20">
            ›
          </button>
        </span>
      </div>
    </main>
  );
}

function Sleeve({ game }: { game: Game }) {
  const { theme, round } = game;
  const { palette } = theme;
  return (
    <div
      className="relative z-10 flex h-full w-full flex-col p-[6%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
      style={{
        background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 55%), linear-gradient(150deg, ${palette.bg}, ${palette.deep})`,
        color: palette.word,
      }}
    >
      <div className={cn(PIXEL, "flex justify-between text-[10px] leading-none opacity-80")}>
        <span>Tic·Tac·Toe</span>
        <span>Vol. {pad(round)}</span>
      </div>
      <div className="flex flex-1 items-center justify-center py-[3%]">
        <GameBoard
          game={game}
          gapClassName="[--gap:0px]"
          className="w-[76%]"
          strikeWidth={2}
          cellClassName={({ index, playable, winning, over }) =>
            cn(
              "border-current/40 transition-[background-color,opacity] duration-200",
              index % 3 < 2 && "border-r-2",
              index < 6 && "border-b-2",
              playable && "hover:bg-white/10",
              winning && "bg-white/15",
              over && !winning && "opacity-45",
              "focus-visible:bg-white/15",
            )
          }
        />
      </div>
      <div className={cn(PIXEL, "flex items-end justify-between text-[10px] leading-none opacity-80")}>
        <span>{theme.name} edition</span>
        <span>33⅓ RPM</span>
      </div>
    </div>
  );
}

function ToneArm({ down }: { down: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 340"
      className="absolute -top-[4%] left-[118%] z-20 hidden h-[88%] drop-shadow-[0_14px_14px_rgba(0,0,0,0.45)] lg:block"
    >
      <defs>
        <linearGradient id="chrome" x1="0" x2="1">
          <stop offset="0" stopColor="#8d8d8d" />
          <stop offset="0.45" stopColor="#f4f4f4" />
          <stop offset="1" stopColor="#7a7a7a" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="44" r="30" fill="url(#chrome)" />
      <circle cx="80" cy="44" r="12" fill="#2a2a2a" />
      <g
        style={{
          transformBox: "view-box",
          transformOrigin: "80px 44px",
          transform: `rotate(${down ? 16 : -4}deg)`,
          transition: "transform 900ms cubic-bezier(.4,1.3,.5,1)",
        }}
      >
        <rect x="68" y="0" width="24" height="26" rx="4" fill="#1d1d1d" />
        <path d="M80 44 L80 250 Q80 285 58 300" stroke="url(#chrome)" strokeWidth="9" fill="none" strokeLinecap="round" />
        <rect x="38" y="292" width="26" height="40" rx="4" transform="rotate(28 51 312)" fill="#1d1d1d" />
      </g>
    </svg>
  );
}

function LeftPanel({ game, light }: { game: Game; light: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const { moves, starter, outcome, theme, round, nameOf, scores } = game;
  const playerAt = (turn: number) => (turn % 2 === 0 ? starter : starter === "X" ? "O" : "X");
  const rows = moves.map((index, turn) => ({ turn, index, player: playerAt(turn) }));
  const visible = expanded ? rows : rows.slice(-3);

  const title =
    outcome.status === "playing"
      ? `${nameOf(outcome.next)} to play`
      : outcome.status === "won"
        ? `${nameOf(outcome.winner)} wins`
        : "Draw";

  return (
    <section
      aria-label="Moves and status"
      className={cn(
        "w-full max-w-sm rounded-xl p-3 text-[12px] shadow-2xl backdrop-blur-md lg:absolute lg:left-4 lg:top-1/2 lg:w-[19rem] lg:-translate-y-[58%]",
        light ? "bg-[#fff3ea]/85 text-[#2a1712]" : "bg-[#15100d]/80 text-[#f6eedf]",
      )}
    >
      <ol className="space-y-px">
        {visible.length === 0 && (
          <li className="flex justify-between px-2 py-1 opacity-70">
            <span>00 Waiting for a move</span>
            <span>--</span>
          </li>
        )}
        {visible.map((row) => {
          const current = row.turn === rows.length - 1;
          return (
            <li
              key={row.turn}
              className={cn(
                "flex items-center justify-between gap-2 rounded-[3px] px-2 py-1",
                current && (light ? "bg-[#7a1f2b] text-[#fff3ea]" : "bg-[#fde9cf] text-[#1a1410]"),
              )}
            >
              <span className="truncate">
                {pad(row.turn + 1)} {nameOf(row.player)}
              </span>
              <span className="shrink-0">
                {square(row.index)} {current && "▸"}
              </span>
            </li>
          );
        })}
      </ol>
      {rows.length > 3 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className={cn("mt-1 w-full rounded-[3px] px-2 py-1 text-left", light ? "bg-black/[0.06]" : "bg-white/[0.08]")}
        >
          {expanded ? "▴ Fold the moves" : `▸ All ${rows.length} moves`}
        </button>
      )}

      <p className="mt-3 text-[11px] opacity-70">
        {theme.name} · Round {pad(round)} · {YEAR}
      </p>
      <h1 key={title} className={cn(TITLE, "animate-rise mt-1 break-words text-[2.1rem] leading-[0.95]")}>
        {title}
      </h1>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="opacity-85">
          Move {moves.length} · {scores.X}–{scores.O}
        </span>
        <button
          type="button"
          onClick={game.newGame}
          className={cn(
            "rounded-full px-3 py-1 font-bold outline-none transition hover:scale-[1.04] focus-visible:ring-2",
            light ? "bg-[#2a1712] text-[#fff3ea]" : "bg-[#f6eedf] text-[#1a1410]",
            outcome.status !== "playing" && "animate-nudge",
          )}
        >
          New game
        </button>
      </div>
      <p className="mt-2 text-[10px] opacity-60">Press N for a new game ›</p>
    </section>
  );
}

function PlayerPanel({ game, stepTheme }: { game: Game; stepTheme: (delta: number) => void }) {
  const { outcome, moves, scores, theme, round, nameOf } = game;
  const live = outcome.status === "playing";
  const bars = Array.from({ length: 36 }, (_, i) => Math.round(30 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 4) * 4));
  const progress = moves.length / 9;

  return (
    <section
      aria-label="Scoreboard"
      className="w-full max-w-sm rounded-xl border border-white/10 bg-[#141414]/90 p-3 text-[11px] text-[#e9e9e9] shadow-2xl backdrop-blur lg:absolute lg:right-4 lg:top-[56%] lg:w-[15rem] lg:-translate-y-1/2"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-md border border-white/15 bg-white/[0.06] px-2 py-1">{live ? "▸ Live" : "■ Final"}</span>
        <span className="flex gap-1">
          <button type="button" onClick={() => stepTheme(-1)} aria-label="Previous theme" className="rounded border border-white/15 px-1.5 py-0.5 hover:bg-white/10">
            ⏮
          </button>
          <button type="button" onClick={() => stepTheme(1)} aria-label="Next theme" className="rounded border border-white/15 px-1.5 py-0.5 hover:bg-white/10">
            ⏭
          </button>
        </span>
      </div>
      <p className="mt-2 opacity-60">
        Round {pad(round)} / move {pad(moves.length)}
      </p>
      <p className="truncate text-[13px] font-bold">
        {outcome.status === "playing" ? `${nameOf(outcome.next)} is up` : outcome.status === "won" ? `${nameOf(outcome.winner)} took it` : "Even match"}
      </p>

      <div className="mt-2 flex items-center gap-2 rounded-md bg-black/50 px-2 py-2">
        <div className="flex h-7 flex-1 items-center gap-[2px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-full rounded-full transition-colors duration-300"
              style={{ height: `${h}%`, background: i / bars.length < progress ? "#f6eedf" : "rgba(255,255,255,0.18)" }}
            />
          ))}
        </div>
        <span className="text-[10px] tabular-nums opacity-80">
          {pad(moves.length)}
          <br />
          09
        </span>
      </div>

      <div
        className="mt-2 grid grid-cols-3 gap-1.5 text-center"
        style={{ ["--mark-glow" as string]: "none", ["--mark-x" as string]: "#f6eedf", ["--mark-o" as string]: "#ffd8a8" }}
      >
        {[
          { key: "X", value: scores.X, icon: <Mark player="X" theme={theme} size="sm" animate={false} /> },
          { key: "draw", value: scores.draws, icon: <span className="text-sm">🤝</span> },
          { key: "O", value: scores.O, icon: <Mark player="O" theme={theme} size="sm" animate={false} /> },
        ].map((cell) => (
          <div key={cell.key} className="rounded-md border border-white/10 bg-black/40 px-1 py-1.5">
            <div className="flex h-5 items-center justify-center">{cell.icon}</div>
            <div className="mt-1 text-lg leading-none tabular-nums text-[#ffd8a8]">{cell.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between opacity-70">
        <span>33.3 RPM</span>
        <button type="button" onClick={game.resetAll} className="underline underline-offset-2 hover:opacity-100">
          Reset all
        </button>
      </div>
    </section>
  );
}
