import type { Metadata } from "next";
import { Pixelify_Sans, Silkscreen } from "next/font/google";
import GrooveGame from "@/components/options/groove/GrooveGame";

const silkscreen = Silkscreen({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-silkscreen" });
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify" });

export const metadata: Metadata = { title: "Tic-Tac-Toe · Option C: Lockgroove" };

export default function GroovePage() {
  return (
    <div className={`${silkscreen.variable} ${pixelify.variable}`}>
      <GrooveGame />
    </div>
  );
}
