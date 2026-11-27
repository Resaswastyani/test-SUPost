"use client";

import { useEffect, useEffectEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  /** Changes for every new toast; the timer restarts when it does. */
  toastKey: number;
  onDone: () => void;
  className?: string;
  children: ReactNode;
  duration?: number;
};

/** A short message that slides up from the bottom and hides itself. */
export function Toast({ toastKey, onDone, className, children, duration = 3600 }: Props) {
  const done = useEffectEvent(onDone);

  useEffect(() => {
    const timer = window.setTimeout(() => done(), duration);
    return () => window.clearTimeout(timer);
  }, [toastKey, duration]);

  return (
    <div
      key={toastKey}
      role="status"
      className={cn(
        "animate-toast pointer-events-none fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-semibold shadow-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
