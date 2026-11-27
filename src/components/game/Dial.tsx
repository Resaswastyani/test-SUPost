"use client";

import type { KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { THEMES } from "@/lib/themes";

type Props = {
  value: string;
  onChange: (id: string) => void;
  /** Knob diameter in px. */
  size?: number;
  className?: string;
  labelClassName?: string;
};

const STEP = 180 / (THEMES.length - 1);

/**
 * A rotary knob for choosing the theme. Labels sit on an arc from left to
 * right; click a label, click the knob to step, or use the arrow keys.
 */
export function Dial({ value, onChange, size = 92, className, labelClassName }: Props) {
  const index = Math.max(
    0,
    THEMES.findIndex((theme) => theme.id === value),
  );
  const radius = size / 2 + 26;
  const select = (next: number) =>
    onChange(THEMES[(next + THEMES.length) % THEMES.length].id);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      select(Math.min(index + 1, THEMES.length - 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      select(Math.max(index - 1, 0));
    }
  };

  return (
    <div
      className={cn("relative", className)}
      style={{ width: radius * 2, height: radius + size / 2 + 6 }}
    >
      {THEMES.map((theme, i) => {
        const angle = ((180 - i * STEP) * Math.PI) / 180;
        const x = radius + radius * Math.cos(angle);
        const y = radius - radius * Math.sin(angle);
        const tx = -50 + 50 * Math.cos(angle);
        const ty = -50 - 50 * Math.sin(angle);
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => select(i)}
            aria-pressed={i === index}
            className={cn(
              "absolute whitespace-nowrap px-1 text-[11px] uppercase leading-none tracking-wide outline-none transition-opacity focus-visible:underline",
              i === index ? "opacity-100" : "opacity-55 hover:opacity-90",
              labelClassName,
            )}
            style={{ left: x, top: y, transform: `translate(${tx}%, ${ty}%)` }}
          >
            {theme.name}
          </button>
        );
      })}

      <div
        className="absolute rounded-full border-2 border-dashed border-current opacity-35"
        style={{ width: size + 16, height: size + 16, left: radius - size / 2 - 8, top: radius - size / 2 - 8 }}
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Theme"
        aria-valuemin={0}
        aria-valuemax={THEMES.length - 1}
        aria-valuenow={index}
        aria-valuetext={THEMES[index].name}
        onKeyDown={onKeyDown}
        onClick={() => select(index + 1)}
        className="absolute cursor-pointer rounded-full outline-none transition-transform duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] focus-visible:ring-4 focus-visible:ring-white/60 active:scale-95"
        style={{
          width: size,
          height: size,
          left: radius - size / 2,
          top: radius - size / 2,
          transform: `rotate(${index * STEP}deg)`,
          background: "radial-gradient(circle at 38% 30%, #ffffff 0%, #f1f1f1 40%, #c9c9c9 100%)",
          boxShadow:
            "0 14px 28px -10px rgba(0,0,0,0.45), inset 0 -6px 10px rgba(0,0,0,0.12), inset 0 2px 2px rgba(255,255,255,0.9)",
        }}
      >
        <span
          className="absolute top-1/2 h-[9%] w-[26%] -translate-y-1/2 rounded-full bg-[#e5322d] shadow-[inset_0_0_0_2px_rgba(0,0,0,0.55)]"
          style={{ left: "12%" }}
        />
      </div>
    </div>
  );
}
