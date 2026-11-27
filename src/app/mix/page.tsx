import type { Metadata } from "next";
import { Anton, Archivo, Lilita_One } from "next/font/google";
import MixGame from "@/components/options/mix/MixGame";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const lilita = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-lilita" });

export const metadata: Metadata = { title: "Tic-Tac-Toe · Option D: Mix" };

export default function MixPage() {
  return (
    <div className={`${anton.variable} ${archivo.variable} ${lilita.variable}`}>
      <MixGame />
    </div>
  );
}
