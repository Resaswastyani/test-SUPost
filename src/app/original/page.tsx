import type { Metadata } from "next";
import TicTacToe from "@/components/TicTacToe";

export const metadata: Metadata = { title: "Tic-Tac-Toe · Original" };

export default function OriginalPage() {
  return (
    <div className="neon-bg min-h-dvh">
      <TicTacToe />
    </div>
  );
}
