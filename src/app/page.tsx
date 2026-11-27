import Link from "next/link";
import type { ReactNode } from "react";

type Option = {
  href: string;
  letter: string;
  name: string;
  inspired: string;
  summary: string;
  preview: ReactNode;
};

const MiniGrid = ({ className = "", cell = "bg-white/25" }: { className?: string; cell?: string }) => (
  <div className={`grid grid-cols-3 gap-1 ${className}`}>
    {Array.from({ length: 9 }, (_, i) => (
      <span key={i} className={`aspect-square rounded-[4px] ${cell}`} />
    ))}
  </div>
);

const OPTIONS: Option[] = [
  {
    href: "/hotline",
    letter: "A",
    name: "Hotline",
    inspired: "Inspired by the hot sauce page",
    summary:
      "Full-bleed colour that changes with the theme, a giant word behind the board, a rotary dial for themes and a Pick your theme card section.",
    preview: (
      <div className="relative flex h-full items-center justify-center overflow-hidden bg-[#74b843]">
        <span className="absolute font-black tracking-tighter text-[#fbf3e4] [font-size:5.5rem] [font-stretch:condensed]">
          CLASSIC
        </span>
        <MiniGrid className="relative w-24" cell="bg-white/30 border border-white/50" />
        <span className="absolute bottom-3 right-3 h-8 w-8 rounded-full bg-gradient-to-br from-white to-zinc-300 shadow" />
      </div>
    ),
  },
  {
    href: "/garden",
    letter: "B",
    name: "Pocket Garden",
    inspired: "Inspired by the seed packet page",
    summary:
      "Warm yellow, a chunky headline and seed-packet themes scattered around the board. Open a packet, turn it over and use it.",
    preview: (
      <div className="relative flex h-full items-center justify-center overflow-hidden bg-[#fcc22e]">
        {[
          "left-2 top-2 -rotate-6 bg-[#5b45e0]",
          "left-6 bottom-1 rotate-6 bg-[#e9392f]",
          "right-3 top-3 rotate-6 bg-[#ff8a1e]",
          "right-6 bottom-2 -rotate-3 bg-[#74b843]",
        ].map((c) => (
          <span key={c} className={`absolute h-16 w-12 rounded-[3px] shadow-md ${c}`} />
        ))}
        <MiniGrid className="w-24" cell="bg-[#fff4d6] shadow-sm" />
      </div>
    ),
  },
  {
    href: "/groove",
    letter: "C",
    name: "Lockgroove",
    inspired: "Inspired by the vinyl shop page",
    summary:
      "The board is an album sleeve on a spinning record with a tone arm, moves read like a tracklist, and every game lands on the record shelf.",
    preview: (
      <div className="relative flex h-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#dcc196,#4a3520_75%)]">
        <span className="absolute h-24 w-24 translate-x-8 rounded-full bg-[repeating-radial-gradient(circle,#161616_0_1px,#2a2a2a_2px_3px)]" />
        <div className="relative h-24 w-24 bg-[#74b843] p-2 shadow-xl">
          <MiniGrid className="h-full" cell="border border-black/30 bg-transparent rounded-none" />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-7 items-end gap-px bg-[#2a1608] px-1">
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i} className="flex-1" style={{ height: `${60 + ((i * 37) % 40)}%`, background: ["#7a5c3e", "#d9cbb3", "#3d5a6c", "#8c2f2b", "#e6dccb"][i % 5] }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    href: "/mix",
    letter: "D",
    name: "Mix",
    inspired: "All three combined",
    summary:
      "The Hotline hero and dial, a Lockgroove record shelf as match history along the bottom, and Pocket Garden packets for choosing themes.",
    preview: (
      <div className="relative flex h-full flex-col overflow-hidden bg-[#5b45e0]">
        <div className="relative flex flex-1 items-center justify-center">
          <span className="absolute font-black tracking-tighter text-[#f3efff]/90 [font-size:4.5rem]">SPACE</span>
          <MiniGrid className="relative w-20" cell="bg-white/30 border border-white/50" />
        </div>
        <div className="flex h-6 items-end gap-px bg-[#2a1608] px-1">
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i} className="flex-1" style={{ height: `${60 + ((i * 29) % 40)}%`, background: ["#e9392f", "#fcc22e", "#74b843", "#d9cbb3", "#5b45e0"][i % 5] }} />
          ))}
        </div>
      </div>
    ),
  },
];

export default function DesignOptions() {
  return (
    <main className="min-h-dvh bg-[#0f0e0d] px-5 py-12 text-[#f4efe6] sm:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f4efe6]/50">Tic-Tac-Toe · Design options</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Pick a design</h1>
        <p className="mt-4 max-w-2xl text-[#f4efe6]/65">
          Four takes on the same game. Every option has the same rules, scoreboard, five piece themes and New Game button,
          and works on phone, tablet, laptop and desktop. Open one to play it.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {OPTIONS.map((option) => (
            <Link
              key={option.href}
              href={option.href}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] outline-none transition hover:-translate-y-1 hover:border-white/25 focus-visible:ring-4 focus-visible:ring-white/40"
            >
              <div className="h-52 overflow-hidden">
                <div className="h-full transition-transform duration-500 group-hover:scale-105">{option.preview}</div>
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl font-bold">
                    <span className="mr-2 text-[#f4efe6]/40">{option.letter}</span>
                    {option.name}
                  </h2>
                  <span className="shrink-0 text-sm font-semibold text-[#f4efe6]/60 transition group-hover:text-[#f4efe6]">
                    Open →
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#f4efe6]/45">{option.inspired}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#f4efe6]/70">{option.summary}</p>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-sm text-[#f4efe6]/50">
          The first version is still here for comparison:{" "}
          <Link href="/original" className="underline underline-offset-4 hover:text-[#f4efe6]">
            Original neon design
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
