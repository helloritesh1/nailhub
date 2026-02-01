export interface Occasion {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export const OCCASIONS: Occasion[] = [
  {
    id: "everyday",
    label: "Everyday",
    emoji: "☀️",
    description: "Casual daily wear",
  },
  {
    id: "office",
    label: "Office",
    emoji: "💼",
    description: "Professional settings",
  },
  {
    id: "party",
    label: "Party",
    emoji: "🎉",
    description: "Nights out & celebrations",
  },
  {
    id: "wedding",
    label: "Wedding",
    emoji: "💒",
    description: "Formal & bridal events",
  },
  {
    id: "date",
    label: "Date Night",
    emoji: "💕",
    description: "Romantic occasions",
  },
  {
    id: "festival",
    label: "Festival",
    emoji: "🎪",
    description: "Bold & creative looks",
  },
];
