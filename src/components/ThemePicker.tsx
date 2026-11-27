import { cn } from "@/lib/cn";
import { THEMES } from "@/lib/themes";
import { Mark } from "./Mark";

type Props = {
  value: string;
  onChange: (id: string) => void;
};

export function ThemePicker({ value, onChange }: Props) {
  return (
    <section aria-labelledby="theme-title" className="card p-5">
      <h2 id="theme-title" className="font-display text-xl font-semibold">
        Pick your pieces
      </h2>
      <p className="mt-1 text-sm text-white/55">Swap X and O for something more fun.</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {THEMES.map((theme) => {
          const selected = theme.id === value;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onChange(theme.id)}
              aria-pressed={selected}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium outline-none transition",
                "focus-visible:ring-2 focus-visible:ring-white/70",
                selected
                  ? "border-white/40 bg-white/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white",
              )}
            >
              <span className="flex items-center gap-0.5">
                <Mark player="X" theme={theme} size="sm" animate={false} />
                <Mark player="O" theme={theme} size="sm" animate={false} />
              </span>
              {theme.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
