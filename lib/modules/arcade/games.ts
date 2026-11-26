/** Static game registry used by the UI. Database rows hold authoritative caps. */
export interface GameDefinition {
  slug: string;
  title: string;
  category: string;
  description: string;
  dailyXpCap: number;
  available: boolean;
}

export const GAMES: GameDefinition[] = [
  {
    slug: "reaction",
    title: "Reaction Test",
    category: "Logic",
    description: "Wait for the signal, then react as fast as you can.",
    dailyXpCap: 20,
    available: true,
  },
  {
    slug: "memory",
    title: "Memory Grid",
    category: "Logic",
    description: "Match pairs of technology terms in a classic memory grid.",
    dailyXpCap: 20,
    available: false,
  },
  {
    slug: "trivia",
    title: "Technology Trivia",
    category: "Knowledge",
    description: "Rapid-fire questions across every technology domain.",
    dailyXpCap: 30,
    available: false,
  },
  {
    slug: "sudoku",
    title: "Sudoku",
    category: "Puzzle",
    description: "A number puzzle for focused logical reasoning.",
    dailyXpCap: 20,
    available: false,
  },
  {
    slug: "chess",
    title: "Chess",
    category: "Strategy",
    description: "Classic strategic play with progression rewards.",
    dailyXpCap: 20,
    available: false,
  },
  {
    slug: "2048",
    title: "2048",
    category: "Puzzle",
    description: "Combine tiles to reach the highest value.",
    dailyXpCap: 20,
    available: false,
  },
];

export function getGame(slug: string): GameDefinition | undefined {
  return GAMES.find((game) => game.slug === slug && game.available);
}
