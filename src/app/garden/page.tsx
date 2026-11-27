import type { Metadata } from "next";
import { Inter, Lilita_One } from "next/font/google";
import GardenGame from "@/components/options/garden/GardenGame";

const lilita = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-lilita" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = { title: "Tic-Tac-Toe · Option B: Pocket Garden" };

export default function GardenPage() {
  return (
    <div className={`${lilita.variable} ${inter.variable}`}>
      <GardenGame />
    </div>
  );
}
