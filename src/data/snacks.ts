export type Snack = {
  id: string;
  name: string;
  price: number;
  icon: string; // Emoji for now
};

export const SNACKS: Snack[] = [
  { id: "s1", name: "Large Popcorn", price: 8, icon: "🍿" },
  { id: "s2", name: "Soda", price: 5, icon: "🥤" },
  { id: "s3", name: "Nachos", price: 7, icon: "🧀" },
  { id: "s4", name: "Candy", price: 4, icon: "🍬" },
];