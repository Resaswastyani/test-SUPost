import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import HotlineGame from "@/components/options/hotline/HotlineGame";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = { title: "Tic-Tac-Toe · Option A: Hotline" };

export default function HotlinePage() {
  return (
    <div className={`${anton.variable} ${archivo.variable}`}>
      <HotlineGame />
    </div>
  );
}
