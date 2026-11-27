"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { THEMES, type Theme } from "@/lib/themes";
import { useGame } from "@/lib/useGame";
import { Mark } from "../../Mark";
import { HotlineHero } from "../hotline/HotlineHero";
import { PacketFace, PacketModal } from "../shared/Packet";
import { Shelf } from "../shared/Shelf";
import { Toast } from "../shared/Toast";

const DISPLAY = "font-(family-name:--font-anton) font-normal uppercase";
const PACKET_FONT = "font-(family-name:--font-lilita) font-normal";
const INK = "#1f4a33";
const CREAM = "#fff4d6";

/**
 * Option D: the Hotline hero (colour, giant word, dial), with the record
 * shelf from Lockgroove as match history and Pocket Garden packets for themes.
 */
export default function MixGame() {
  const game = useGame();
  const [openTheme, setOpenTheme] = useState<Theme | null>(null);
  const { theme, celebration } = game;
  const { palette } = theme;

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
      <HotlineHero
        game={game}
        links={[
          { href: "#packs", label: "Packs" },
          { href: "#history", label: "History" },
        ]}
        footer={
          <div id="history" className="text-[#f6eedf]">
            <Shelf
              history={game.history}
              fontClassName="font-(family-name:--font-archivo) font-bold uppercase"
              footLeft="Every finished game lands on the shelf"
              footRight="Hover a record to see who won"
            />
          </div>
        }
      />

      <section id="packs" style={{ background: CREAM, color: INK }}>
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <h2 className={cn(DISPLAY, "text-center text-[clamp(3rem,10vw,7rem)] leading-[0.9]")}>Pick a pack</h2>
          <p className="mx-auto mt-4 max-w-md text-center text-[15px] opacity-75">
            Open a packet to see your record with it, then turn it over to play with those pieces.
          </p>

          <div className="mt-14 grid grid-cols-2 justify-items-center gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {THEMES.map((option, i) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setOpenTheme(option)}
                aria-label={`Open the ${option.name} pack`}
                className="animate-float group w-[min(10rem,40vw)] outline-none [animation-duration:9s]"
                style={{ ["--r" as string]: `${i % 2 ? 5 : -5}deg`, animationDelay: `${i * 0.6}s`, fontSize: "min(2.2rem, 8.8vw)" }}
              >
                <PacketFace
                  theme={option}
                  fontClassName={PACKET_FONT}
                  className={cn(
                    "shadow-[0_22px_30px_-14px_rgba(31,74,51,0.55)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-[1.05] group-focus-visible:ring-4 group-focus-visible:ring-[#1f4a33]/40",
                    option.id === theme.id && "ring-4 ring-[#1f4a33]",
                  )}
                />
                <span className="mt-3 block text-center text-xs font-semibold uppercase tracking-wider opacity-70">
                  {option.id === theme.id ? "Playing now" : option.tagline}
                </span>
              </button>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#1f4a33]/15">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm sm:flex-row sm:px-8">
            <span className={cn(DISPLAY, "text-xl")}>Tic·Tac·Toe</span>
            <span className="opacity-70">Two players · One screen · Press N for a new game</span>
          </div>
        </footer>
      </section>

      {openTheme && (
        <PacketModal theme={openTheme} game={game} onClose={() => setOpenTheme(null)} fontClassName={PACKET_FONT} ink={INK} />
      )}

      {celebration && (
        <Toast toastKey={celebration.key} onDone={game.dismissCelebration} className="bg-[#fbf3e4] text-[#121212]">
          <span className="text-xl" style={{ ["--mark-x" as string]: "#121212", ["--mark-o" as string]: "#e5322d" }}>
            {celebration.result === "draw" ? "🤝" : <Mark player={celebration.result} theme={theme} size="em" animate={false} />}
          </span>
          {celebration.result === "draw"
            ? `Round ${celebration.round} ends in a draw`
            : `${game.nameOf(celebration.result)} wins round ${celebration.round} · added to the shelf`}
        </Toast>
      )}
    </div>
  );
}
