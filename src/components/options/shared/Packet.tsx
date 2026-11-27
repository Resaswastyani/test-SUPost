"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Theme } from "@/lib/themes";
import type { Game } from "@/lib/useGame";
import { Mark } from "../../Mark";

type PacketProps = {
  theme: Theme;
  className?: string;
  style?: CSSProperties;
  /** Display font class for the packet name. */
  fontClassName?: string;
};

/** A seed-packet style card for a theme: crimped top, big name, pieces as the illustration. */
export function PacketFace({ theme, className, style, fontClassName }: PacketProps) {
  const { palette } = theme;
  return (
    <div
      className={cn(
        "packet relative flex aspect-[3/4] flex-col items-center overflow-hidden rounded-[6px] px-[8%] pb-[6%] pt-[14%] text-center",
        className,
      )}
      style={{ background: `linear-gradient(170deg, ${palette.bg} 0%, ${palette.deep} 100%)`, ...style }}
    >
      <span className="text-[0.42em] font-bold uppercase tracking-[0.18em] text-white/90">
        ✦ Tic·Tac·Toe ✦
      </span>
      <span
        className={cn("mt-[4%] text-[1.15em] uppercase leading-[0.95] text-[#fff8e6]", fontClassName)}
        style={{ textShadow: `0 0.06em 0 ${palette.deep}, 0 0.12em 0.2em rgba(0,0,0,0.25)` }}
      >
        {theme.name}
      </span>
      <span
        className="relative mt-auto flex w-full items-end justify-center pb-[4%] text-[2.05em]"
        style={{ ["--mark-x" as string]: palette.x, ["--mark-o" as string]: palette.o }}
      >
        <span className="-mr-[0.12em] -rotate-12 drop-shadow-[0_0.06em_0.08em_rgba(0,0,0,0.35)]">
          <Mark player="X" theme={theme} size="em" animate={false} />
        </span>
        <span className="mb-[0.18em] rotate-12 drop-shadow-[0_0.06em_0.08em_rgba(0,0,0,0.35)]">
          <Mark player="O" theme={theme} size="em" animate={false} />
        </span>
      </span>
    </div>
  );
}

type ModalProps = {
  theme: Theme;
  game: Game;
  onClose: () => void;
  fontClassName?: string;
  /** Ink colour for the back of the packet and the buttons. */
  ink?: string;
};

/**
 * The packet blown up in the middle of the screen. "Turn the packet" flips it
 * to show this theme's record, and "Use this pack" switches the board to it.
 */
export function PacketModal({ theme, game, onClose, fontClassName, ink = "#1f4a33" }: ModalProps) {
  const [flipped, setFlipped] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const matches = game.history.filter((match) => match.themeId === theme.id);
  const recent = matches.slice(-12);
  const tally = {
    X: matches.filter((m) => m.result === "X").length,
    O: matches.filter((m) => m.result === "O").length,
    draw: matches.filter((m) => m.result === "draw").length,
  };
  const inUse = game.theme.id === theme.id;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${theme.name} pack`}
      className="animate-fade fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f7b928]/70 p-6 backdrop-blur-[6px]"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-lg text-white outline-none focus-visible:ring-4 focus-visible:ring-white/60"
        style={{ background: ink }}
      >
        ✕
      </button>

      <div
        className="animate-packet-in [perspective:1400px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="relative h-[min(26rem,62vh)] w-[min(19.5rem,46.5vh,80vw)] transition-transform duration-700 ease-[cubic-bezier(.3,1.2,.4,1)] [transform-style:preserve-3d]"
          style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        >
          <PacketFace
            theme={theme}
            fontClassName={fontClassName}
            className="absolute inset-0 h-full w-full text-[min(3.4rem,8vh,12vw)] shadow-[0_40px_60px_-25px_rgba(0,0,0,0.5)] [backface-visibility:hidden]"
          />

          <div
            className="absolute inset-0 flex flex-col rounded-[6px] p-5 text-left shadow-[0_40px_60px_-25px_rgba(0,0,0,0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{ background: "#fff4d6", color: ink }}
          >
            <h3 className={cn("text-3xl leading-none", fontClassName)}>{theme.name}</h3>
            <p className="mt-1 text-sm italic opacity-70">
              {theme.pieces.X.name} vs {theme.pieces.O.name}
            </p>

            <div className="mt-4 text-[11px] font-semibold">
              <div className="mb-1 flex justify-end gap-[3px] pr-[1px] opacity-60">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} className="w-4 text-center">
                    {i + 1}
                  </span>
                ))}
              </div>
              {(["X", "O"] as const).map((player) => (
                <div key={player} className="mb-1 flex items-center justify-between gap-2">
                  <span className="truncate">{theme.pieces[player].name}</span>
                  <span className="flex gap-[3px]">
                    {Array.from({ length: 12 }, (_, i) => {
                      const match = recent[i];
                      const won = match?.result === player;
                      const drew = match?.result === "draw";
                      return (
                        <span
                          key={i}
                          className="h-4 w-4 rounded-[3px]"
                          style={{
                            background: won
                              ? player === "X"
                                ? ink
                                : "#e2412f"
                              : drew
                                ? "#e9c46a"
                                : "rgba(0,0,0,0.08)",
                          }}
                        />
                      );
                    })}
                  </span>
                </div>
              ))}
              <p className="mt-1 text-[10px] font-normal opacity-60">Your last 12 games with this pack.</p>
            </div>

            <p className="mt-3 text-sm leading-snug opacity-85">{theme.tagline} Get three in a row before your rival does.</p>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { value: tally.X, label: `${theme.pieces.X.name} wins` },
                { value: tally.draw, label: "draws" },
                { value: tally.O, label: `${theme.pieces.O.name} wins` },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg bg-black/5 px-1 py-2">
                  <div className={cn("text-xl leading-none", fontClassName)}>{stat.value}</div>
                  <div className="mt-1 truncate text-[10px] opacity-70">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between pt-4">
              <span className="text-3xl" style={{ ["--mark-x" as string]: ink, ["--mark-o" as string]: "#e2412f" }}>
                <Mark player="X" theme={theme} size="em" animate={false} />
                <Mark player="O" theme={theme} size="em" animate={false} />
              </span>
              <button
                type="button"
                onClick={() => {
                  game.setThemeId(theme.id);
                  onClose();
                }}
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#fff4d6] outline-none transition hover:brightness-125 focus-visible:ring-4 focus-visible:ring-black/20"
                style={{ background: ink }}
              >
                {inUse ? "In use" : "Use this pack"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setFlipped((value) => !value);
        }}
        className="mt-6 rounded-full border-2 bg-[#fff4d6] px-5 py-2 text-sm font-semibold outline-none transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-black/20"
        style={{ borderColor: ink, color: ink }}
      >
        {flipped ? "Turn it back" : "Turn the packet"}
      </button>
    </div>
  );
}

