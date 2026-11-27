import type { Player } from "./game";

export type Piece = {
  /** Default display name for the player using this piece. */
  name: string;
  /** Emoji to draw on the board. Without one, the classic X / O is drawn. */
  emoji?: string;
};

/** Colours used by the full-bleed design options (Hotline, Garden, Mix). */
export type Palette = {
  /** Page background. */
  bg: string;
  /** A deeper shade of the background for gradients and shadows. */
  deep: string;
  /** Text and controls drawn on the background. */
  ink: string;
  /** Giant background word. */
  word: string;
  /** X and O colours for the classic pieces on this background. */
  x: string;
  o: string;
};

export type Theme = {
  id: string;
  name: string;
  /** One line shown on theme cards. */
  tagline: string;
  pieces: Record<Player, Piece>;
  palette: Palette;
};

export const THEMES: readonly Theme[] = [
  {
    id: "classic",
    name: "Classic",
    tagline: "Pen, paper, no excuses.",
    pieces: { X: { name: "Player X" }, O: { name: "Player O" } },
    palette: { bg: "#74b843", deep: "#4f8f26", ink: "#121212", word: "#fbf3e4", x: "#121212", o: "#e5322d" },
  },
  {
    id: "space",
    name: "Space",
    tagline: "Rockets versus saucers.",
    pieces: { X: { name: "Rocket", emoji: "🚀" }, O: { name: "UFO", emoji: "🛸" } },
    palette: { bg: "#5b45e0", deep: "#3a2a9e", ink: "#ffffff", word: "#f3efff", x: "#ffffff", o: "#ffd84d" },
  },
  {
    id: "pets",
    name: "Pets",
    tagline: "The oldest rivalry in the house.",
    pieces: { X: { name: "Cat", emoji: "🐱" }, O: { name: "Dog", emoji: "🐶" } },
    palette: { bg: "#ff8a1e", deep: "#d9620a", ink: "#121212", word: "#fff3e3", x: "#121212", o: "#fff3e3" },
  },
  {
    id: "snacks",
    name: "Snacks",
    tagline: "Settle it before the food gets cold.",
    pieces: { X: { name: "Pizza", emoji: "🍕" }, O: { name: "Donut", emoji: "🍩" } },
    palette: { bg: "#e9392f", deep: "#b51d16", ink: "#ffffff", word: "#fff1ea", x: "#ffffff", o: "#ffd84d" },
  },
  {
    id: "elements",
    name: "Fire & Ice",
    tagline: "Only one of you survives.",
    pieces: { X: { name: "Fire", emoji: "🔥" }, O: { name: "Ice", emoji: "🧊" } },
    palette: { bg: "#1c0d0c", deep: "#0c0505", ink: "#ffffff", word: "#f6ece4", x: "#ff5a3c", o: "#7fd8ff" },
  },
];

export const DEFAULT_THEME_ID = THEMES[0].id;

export const getTheme = (id: string): Theme =>
  THEMES.find((theme) => theme.id === id) ?? THEMES[0];
