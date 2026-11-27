import type { Player } from "./game";

export type Piece = {
  /** Default display name for the player using this piece. */
  name: string;
  /** Emoji to draw on the board. Without one, the classic X / O is drawn. */
  emoji?: string;
};

export type Theme = {
  id: string;
  name: string;
  pieces: Record<Player, Piece>;
};

export const THEMES: readonly Theme[] = [
  {
    id: "classic",
    name: "Classic",
    pieces: { X: { name: "Player X" }, O: { name: "Player O" } },
  },
  {
    id: "space",
    name: "Space",
    pieces: { X: { name: "Rocket", emoji: "🚀" }, O: { name: "UFO", emoji: "🛸" } },
  },
  {
    id: "pets",
    name: "Pets",
    pieces: { X: { name: "Cat", emoji: "🐱" }, O: { name: "Dog", emoji: "🐶" } },
  },
  {
    id: "snacks",
    name: "Snacks",
    pieces: { X: { name: "Pizza", emoji: "🍕" }, O: { name: "Donut", emoji: "🍩" } },
  },
  {
    id: "elements",
    name: "Fire & Ice",
    pieces: { X: { name: "Fire", emoji: "🔥" }, O: { name: "Ice", emoji: "🧊" } },
  },
];

export const DEFAULT_THEME_ID = THEMES[0].id;

export const getTheme = (id: string): Theme =>
  THEMES.find((theme) => theme.id === id) ?? THEMES[0];
