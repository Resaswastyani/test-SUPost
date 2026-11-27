import type { CSSProperties } from "react";

export type ConfettiPiece = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  drift: number;
  spin: number;
  size: number;
  color: string;
  round: boolean;
  emoji?: string;
};

/** Builds a burst of confetti. Call from an event handler, not during render. */
export function makeConfetti(colors: string[], emoji?: string, count = 90): ConfettiPiece[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2.6 + Math.random() * 1.8,
    drift: (Math.random() - 0.5) * 260,
    spin: (Math.random() - 0.5) * 1440,
    size: 6 + Math.random() * 8,
    color: colors[id % colors.length],
    round: Math.random() < 0.3,
    emoji: emoji && id % 6 === 0 ? emoji : undefined,
  }));
}

type PieceStyle = CSSProperties & { "--drift": string; "--spin": string };

function pieceStyle(piece: ConfettiPiece): PieceStyle {
  const style: PieceStyle = {
    left: `${piece.left}%`,
    animationDelay: `${piece.delay}s`,
    animationDuration: `${piece.duration}s`,
    "--drift": `${piece.drift}px`,
    "--spin": `${piece.spin}deg`,
  };
  if (piece.emoji) return { ...style, fontSize: piece.size * 2.4 };
  return {
    ...style,
    width: piece.size,
    height: piece.round ? piece.size : piece.size * 0.45,
    background: piece.color,
    borderRadius: piece.round ? 9999 : 2,
  };
}

export function Confetti({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <div aria-hidden className="confetti pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={pieceStyle(piece)}
        >
          {piece.emoji}
        </span>
      ))}
    </div>
  );
}
