import type { Metadata, Viewport } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tic-Tac-Toe",
  description:
    "A two-player Tic-Tac-Toe game with five piece themes, a rotary theme dial and a saved scoreboard. Built with Next.js, React 19 and Tailwind CSS.",
  applicationName: "Tic-Tac-Toe",
  // iOS "Add to Home Screen": opens full screen, content runs under the status bar.
  appleWebApp: {
    capable: true,
    title: "Tic-Tac-Toe",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#74b843",
  // Lets the page use env(safe-area-inset-*) around notches and the home bar.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
